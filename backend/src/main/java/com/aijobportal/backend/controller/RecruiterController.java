package com.aijobportal.backend.controller;

import com.aijobportal.backend.dto.ApiResponse;
import com.aijobportal.backend.dto.JobRequest;
import com.aijobportal.backend.entity.Application;
import com.aijobportal.backend.entity.Job;
import com.aijobportal.backend.entity.User;
import com.aijobportal.backend.service.ApplicationService;
import com.aijobportal.backend.service.JobService;
import com.aijobportal.backend.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/recruiter")
public class RecruiterController {

    private final JobService jobService;
    private final ApplicationService applicationService;
    private final UserService userService;

    public RecruiterController(JobService jobService, ApplicationService applicationService, UserService userService) {
        this.jobService = jobService;
        this.applicationService = applicationService;
        this.userService = userService;
    }

    @GetMapping("/jobs")
    public List<Job> getMyJobs() {
        return jobService.getAllJobs().stream()
                .filter(job -> job.getRecruiter() != null && job.getRecruiter().getId().equals(currentUser().getId()))
                .toList();
    }

    @PostMapping("/jobs")
    public ResponseEntity<?> createJob(@RequestBody JobRequest request) {
        try {
            Job job = jobService.createJob(request, currentUser().getId());
            return ResponseEntity.ok(job);
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(new ApiResponse(false, ex.getMessage()));
        }
    }

    @PutMapping("/jobs/{id}")
    public ResponseEntity<?> updateJob(@PathVariable Long id, @RequestBody JobRequest request) {
        try {
            return ResponseEntity.ok(jobService.updateJob(id, request));
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(new ApiResponse(false, ex.getMessage()));
        }
    }

    @DeleteMapping("/jobs/{id}")
    public ResponseEntity<?> deleteJob(@PathVariable Long id) {
        jobService.deleteJob(id);
        return ResponseEntity.ok(new ApiResponse(true, "Job deleted successfully"));
    }

    @GetMapping("/applicants/{jobId}")
    public List<Application> getApplicants(@PathVariable Long jobId) {
        return applicationService.getApplicationsForJob(jobId);
    }

    private User currentUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        return userService.getUserByEmail(authentication.getName());
    }
}
