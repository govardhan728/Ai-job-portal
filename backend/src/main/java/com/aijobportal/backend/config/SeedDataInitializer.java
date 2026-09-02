package com.aijobportal.backend.config;

import com.aijobportal.backend.entity.Job;
import com.aijobportal.backend.entity.User;
import com.aijobportal.backend.repository.JobRepository;
import com.aijobportal.backend.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class SeedDataInitializer {

    @Bean
    public CommandLineRunner seedDemoData(UserRepository userRepository,
                                          JobRepository jobRepository,
                                          PasswordEncoder passwordEncoder) {
        return args -> {
            if (userRepository.count() > 0) {
                return;
            }

            User student = new User();
            student.setFullName("Ava Chen");
            student.setEmail("student@aijobportal.com");
            student.setPassword(passwordEncoder.encode("student123"));
            student.setRole(User.Role.STUDENT);
            student.setUniversity("University of Technology");
            student.setSkills("Java, Spring Boot, React, SQL");
            student.setBio("Final-year computer science student seeking product and backend roles.");
            userRepository.save(student);

            User recruiter = new User();
            recruiter.setFullName("Noah Patel");
            recruiter.setEmail("recruiter@aijobportal.com");
            recruiter.setPassword(passwordEncoder.encode("recruiter123"));
            recruiter.setRole(User.Role.RECRUITER);
            recruiter.setUniversity(null);
            recruiter.setSkills("Hiring, talent acquisition, product strategy");
            recruiter.setBio("Recruiting lead focused on AI and platform engineering roles.");
            userRepository.save(recruiter);

            createJob(jobRepository, recruiter, "Senior Java Engineer", "Northwind AI", "Remote", "$140k - $180k", "Build scalable backend services for AI-powered hiring workflows.");
            createJob(jobRepository, recruiter, "Frontend Developer", "Vertex Labs", "New York, NY", "$110k - $140k", "Create polished product dashboards and onboarding experiences for job seekers.");
            createJob(jobRepository, recruiter, "Data Platform Analyst", "Mosaic Analytics", "Austin, TX", "$95k - $125k", "Support data pipelines and analytics for recruiting performance and insights.");
        };
    }

    private void createJob(JobRepository jobRepository, User recruiter, String title, String company, String location, String salary, String description) {
        Job job = new Job();
        job.setTitle(title);
        job.setCompany(company);
        job.setLocation(location);
        job.setSalary(salary);
        job.setDescription(description);
        job.setRecruiter(recruiter);
        jobRepository.save(job);
    }
}
