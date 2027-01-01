package com.resortbooking.springapp.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.resortbooking.springapp.model.Resort;

@Repository
public interface ResortRepo extends JpaRepository<Resort,Long> {
}
