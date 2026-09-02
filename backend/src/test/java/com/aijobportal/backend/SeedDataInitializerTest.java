package com.aijobportal.backend;

import com.aijobportal.backend.entity.User;
import com.aijobportal.backend.repository.JobRepository;
import com.aijobportal.backend.repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import static org.junit.jupiter.api.Assertions.assertTrue;

@SpringBootTest
class SeedDataInitializerTest {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JobRepository jobRepository;

    @Test
    void shouldSeedDemoUsersAndJobs() {
        assertTrue(userRepository.count() >= 2, "Expected at least two demo users to be created");
        assertTrue(jobRepository.count() >= 3, "Expected at least three demo jobs to be created");

        assertTrue(userRepository.findByEmail("student@aijobportal.com").isPresent());
        assertTrue(userRepository.findByEmail("recruiter@aijobportal.com").isPresent());
    }
}
