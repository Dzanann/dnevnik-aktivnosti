package com.dnevnik.Dnevnik.repository;

import com.dnevnik.Dnevnik.entity.Activity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ActivityRepository extends JpaRepository<Activity, Long> {       //povezava do baze


}
