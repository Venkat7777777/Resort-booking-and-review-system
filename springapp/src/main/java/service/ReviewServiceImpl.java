package com.resortbooking.springapp.service;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.resortbooking.springapp.model.Booking;
import com.resortbooking.springapp.model.Resort;
import com.resortbooking.springapp.model.Review;
import com.resortbooking.springapp.repository.ResortRepo;
import com.resortbooking.springapp.repository.ReviewRepo;
import com.resortbooking.springapp.repository.UserRepo;
import com.resortbooking.springapp.model.User;
 
@Service
public class ReviewServiceImpl implements ReviewService{
 
    @Autowired
    private ReviewRepo reviewRepo;

    @Autowired
    private ResortRepo resortRepo;
    @Autowired
    private UserRepo userRepo;
 
    @Override
    public List<Review> getAllReviews() {
        return reviewRepo.findAll();
    }
 
    @Override
    public Review addReview(Review review) {
        if (review.getUser() != null && review.getUser().getUserId() != null) {
            User persistedUser = userRepo.findById(review.getUser().getUserId()).orElse(null);
            if (persistedUser != null) {
                review.setUser(persistedUser);
            }
        }
        return reviewRepo.save(review);
    }
 
    // @Override
    // public List<Review> getReviewsByUserId(Long userId) {
    //     List<Review> reviewList = reviewRepo.getReviewsByUserId(userId);
    //     if(reviewList==null){
    //         return null;
    //         //Exception
    //     }else{
    //         return reviewList;
    //     }
    // }
 
    @Override
    public List<Review> getReviewsByResortId(Long resortId) {
     Resort resort=resortRepo.findById(resortId).orElse(null);
     return reviewRepo.findByResort(resort);
    }
}
 
