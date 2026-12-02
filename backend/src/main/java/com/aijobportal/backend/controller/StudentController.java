package com.aijobportal.backend.controller;

import com.aijobportal.backend.dto.ApiResponse;
import com.aijobportal.backend.dto.ProfileRequest;
import com.aijobportal.backend.entity.Application;
import com.aijobportal.backend.entity.Job;
import com.aijobportal.backend.entity.User;
import com.aijobportal.backend.service.ApplicationService;
import com.aijobportal.backend.service.JobService;
import com.aijobportal.backend.service.SavedJobService;
import com.aijobportal.backend.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/student")
public class StudentController {

    private final ApplicationService applicationService;
    private final JobService jobService;
    private final UserService userService;
    private final SavedJobService savedJobService;

    public StudentController(ApplicationService applicationService, JobService jobService, UserService userService, SavedJobService savedJobService) {
        this.applicationService = applicationService;
        this.jobService = jobService;
        this.userService = userService;
        this.savedJobService = savedJobService;
    }

    @GetMapping("/profile")
    public User getProfile() {
        return currentUser();
    }

    @PutMapping("/profile")
    public ResponseEntity<?> updateProfile(@RequestBody ProfileRequest request) {
        try {
            return ResponseEntity.ok(userService.updateProfile(currentUser().getEmail(), request));
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(new ApiResponse(false, ex.getMessage()));
        }
    }

    @PostMapping("/upload-resume")
    public ResponseEntity<?> uploadResume(@RequestBody Map<String, String> payload) {
        try {
            String resumeUrl = payload.get("resumeUrl");
            if (resumeUrl == null || resumeUrl.isBlank()) {
                throw new IllegalArgumentException("Please provide a resume URL");
            }
            return ResponseEntity.ok(userService.uploadResume(currentUser().getEmail(), resumeUrl));
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(new ApiResponse(false, ex.getMessage()));
        }
    }

    @GetMapping("/jobs")
    public List<Job> getJobs() {
        return jobService.getAllJobs();
    }

    @PostMapping("/apply/{jobId}")
    public ResponseEntity<?> apply(@PathVariable Long jobId) {
        try {
            Application application = applicationService.applyToJob(currentUser().getId(), jobId);
            return ResponseEntity.ok(new ApiResponse(true, "Application submitted successfully"));
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(new ApiResponse(false, ex.getMessage()));
        }
    }

    @PostMapping("/save/{jobId}")
    public ResponseEntity<?> saveJob(@PathVariable Long jobId) {
        try {
            savedJobService.saveJob(currentUser().getId(), jobId);
            return ResponseEntity.ok(new ApiResponse(true, "Job saved successfully"));
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(new ApiResponse(false, ex.getMessage()));
        }
    }

    @DeleteMapping("/save/{jobId}")
    public ResponseEntity<?> unsaveJob(@PathVariable Long jobId) {
        try {
            savedJobService.unsaveJob(currentUser().getId(), jobId);
            return ResponseEntity.ok(new ApiResponse(true, "Job removed from saved list"));
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(new ApiResponse(false, ex.getMessage()));
        }
    }

    @GetMapping("/saved-jobs")
    public List<Job> getSavedJobs() {
        return savedJobService.getSavedJobsForUser(currentUser().getId());
    }

    @GetMapping("/applied-jobs")
    public List<Application> getAppliedJobs() {
        return applicationService.getApplicationsForUser(currentUser().getId());
    }

    private User currentUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        return userService.getUserByEmail(authentication.getName());
    }
}
