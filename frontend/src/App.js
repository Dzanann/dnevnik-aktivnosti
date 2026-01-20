import './App.css';
import { useEffect, useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [duration, setDuration] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");

  const [activities, setActivities] = useState([]);

  const loadActivities = async () => {
    const res = await fetch("http://localhost:8080/activities");
    const data = await res.json();
    setActivities(data);
  };

  useEffect(() => {
    loadActivities();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (name.trim() === "") {
      alert("Neveljavno ime aktivnosti");
      return;
    }

    if (Number(duration) <= 0) {
      alert("Neveljavno trajanje aktivnosti");
      return;
    }

    if (date === ""){
      alert ("izberi veljaven datum");
      return;
    }

    const newActivity = {
      name: name,
      duration: Number(duration),
      description: description,
      category: category,
      date: date
    };

    await fetch("http://localhost:8080/activities", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newActivity),
    });

    loadActivities();



    // počisti inpute
    setName("");
    setDuration("");
    setDescription("");
    setCategory("");
    setDate("");
  };

  const handleDelete = async (id) => {
    await fetch(`http://localhost:8080/activities/${id}`, {
      method: "DELETE",
    });
    
    loadActivities();
  };



  return (
    <div style={{ maxWidth: "700px", margin: "0 auto", padding: "20px", color: "black" }}>
      <h1>Dnevnik aktivnosti</h1>

      <h2>Dodaj aktivnost</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Ime aktivnosti" value={name} onChange={(e) => setName(e.target.value)}/>
        <br /><br />
        <input placeholder="Trajanje (min)" type="number" value={duration} onChange={(e) => setDuration(e.target.value)}/>
        <br /><br />
        <input placeholder="Opis" value={description} onChange={(e) => setDescription(e.target.value)}/>
        <br /><br />
        <input placeholder="Kategorija" value={category} onChange={(e) => setCategory(e.target.value)}/>
        <br /><br />
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)}/>
        <br /><br />
        <button type="submit">Dodaj</button>
      </form>

      <h2>Seznam</h2>
      <ul>
        {activities.map((a) => (
          <li key={a.id}>
            <b>{a.name}</b> - {a.duration} min <br />
            Kategorija: {a.category} <br />
            Opis: {a.description} <br />
            Datum: {a.date}
            <br />
            <button onClick={() => handleDelete(a.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
