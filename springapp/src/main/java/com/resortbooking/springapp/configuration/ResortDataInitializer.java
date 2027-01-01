package com.resortbooking.springapp.configuration;

import java.util.Arrays;
import java.util.List;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import com.resortbooking.springapp.model.Resort;
import com.resortbooking.springapp.repository.ResortRepo;

@Component
public class ResortDataInitializer implements CommandLineRunner {

    private final ResortRepo resortRepo;

    public ResortDataInitializer(ResortRepo resortRepo) {
        this.resortRepo = resortRepo;
    }

    @Override
    public void run(String... args) {
        if (resortRepo.count() > 0) {
            return;
        }

        List<Resort> resorts = Arrays.asList(
            create("Ocean Pearl Resort", "re1.jpg", "Goa", "available", 6500L, 8,
                "Beachfront resort with ocean views, a pool, and spacious family rooms."),
            create("Palm Breeze Resort", "re2.jpg", "Kerala", "available", 5200L, 6,
                "Quiet tropical resort with palm gardens, poolside dining, and wellness services."),
            create("Mountain Vista Retreat", "re3.jpg", "Manali", "available", 4800L, 10,
                "Mountain retreat with scenic balconies, cozy rooms, and guided local excursions."),
            create("Royal Lagoon Resort", "re4.jpg", "Udaipur", "available", 7200L, 12,
                "Elegant resort with lake views, premium suites, and outdoor dining."),
            create("Sunset Cove Resort", "re5.jpg", "Andaman", "available", 5900L, 8,
                "Island resort with private beach access, sunset views, and water activities."),
            create("Garden Haven Resort", "re6.jpg", "Ooty", "available", 4300L, 6,
                "Garden resort surrounded by greenery, walking trails, and peaceful cottages.")
        );
        resortRepo.saveAll(resorts);
    }

    private Resort create(String name, String image, String location, String status,
            Long price, int capacity, String description) {
        Resort resort = new Resort();
        resort.setResortName(name);
        resort.setResortImageUrl(image);
        resort.setResortLocation(location);
        resort.setResortAvailableStatus(status);
        resort.setPrice(price);
        resort.setCapacity(capacity);
        resort.setDescription(description);
        resort.setIsActive(true);
        return resort;
    }
}
