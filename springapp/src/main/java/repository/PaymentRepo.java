package com.resortbooking.springapp.repository;


import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.resortbooking.springapp.model.Payment;

@Repository
public interface PaymentRepo extends JpaRepository<Payment,Long>{
    
}

