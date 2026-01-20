# Dnevnik aktivnosti

Enostavna full-stack aplikacija za beleženje aktivnosti v prostem času.
Uporabnik lahko doda aktivnost (ime, opis, kategorija, datum, trajanje), vidi seznam in izbriše posamezen vnos.
Projekt vsebuje backend (Java Spring Boot) in frontend (React).
Backend je bil razvit v IntelliJ IDEA, frontend pa v Visual Studio Code.

## Tehnologije
- Frontend: React
- Backend: Java Spring Boot
- Baza: H2 (in-memory)

---

## Zagon backend-a (Spring Boot)

### Zahteve
- JDK 17+ 
- Maven (vključen preko IntelliJ / Maven wrapper)

### Zagon
1. Odpri backend projekt v IntelliJ
2. Zaženi razred `DnevnikApplication.java`

Backend bo tekel na:
- http://localhost:8080

API endpointi:
- GET http://localhost:8080/activities
- POST http://localhost:8080/activities
- DELETE http://localhost:8080/activities/{id}

H2 Console:
- http://localhost:8080/h2-console

---

## Zagon frontend-a (React)

### Zahteve
- Node.js + npm

### Zagon
1. Odpri mapo frontend projekta v terminalu (cd (ime mape))
2. Namesti pakete:

npm install

3. Zaženi aplikacijo

npm start

Frontend teče na:
- http://localhost:3000