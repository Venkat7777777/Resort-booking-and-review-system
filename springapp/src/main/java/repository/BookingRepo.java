package com.resortbooking.springapp.repository;
 
import java.util.List;
 
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
 
import com.resortbooking.springapp.model.Booking;
import com.resortbooking.springapp.model.Resort;
 
@Repository
public interface BookingRepo extends JpaRepository<Booking,Long>{
 
   List<Booking> findByUser_UserId(Long userId);
   List<Booking> findByResort(Resort resort);
   
}
