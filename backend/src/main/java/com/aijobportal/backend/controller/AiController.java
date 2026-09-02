package com.aijobportal.backend.controller;

import com.aijobportal.backend.dto.*;
import com.aijobportal.backend.entity.Job;
import com.aijobportal.backend.service.AiService;
import com.aijobportal.backend.service.JobService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/ai")
public class AiController {

    private final AiService aiService;
    private final JobService jobService;

    public AiController(AiService aiService, JobService jobService) {
        this.aiService = aiService;
        this.jobService = jobService;
    }

    @PostMapping("/analyze-resume")
    public ResponseEntity<ResumeAnalysisResponse> analyzeResume(@RequestBody ResumeAnalysisRequest request) {
        return ResponseEntity.ok(aiService.analyzeResume(request));
    }

    @PostMapping("/job-recommendations")
    public ResponseEntity<List<JobRecommendationResponse>> getJobRecommendations(@RequestBody Map<String, String> payload) {
        String skills = payload.getOrDefault("skills", "Java, React, SQL");
        List<Job> allJobs = jobService.getAllJobs();
        return ResponseEntity.ok(aiService.recommendJobs(skills, allJobs));
    }

    @PostMapping("/skill-gap")
    public ResponseEntity<?> analyzeSkillGap(@RequestBody Map<String, Object> payload) {
        String candidateSkills = (String) payload.getOrDefault("skills", "Java, SQL");
        Object jobIdObj = payload.get("jobId");
        if (jobIdObj == null) {
            return ResponseEntity.badRequest().body(Map.of("message", "jobId is required"));
        }
        Long jobId = Long.valueOf(jobIdObj.toString());
        Job job = jobService.getJobById(jobId);
        if (job == null) {
            return ResponseEntity.badRequest().body(Map.of("message", "Job not found"));
        }
        return ResponseEntity.ok(aiService.analyzeSkillGap(candidateSkills, job));
    }

    @PostMapping("/chatbot")
    public ResponseEntity<Map<String, String>> chat(@RequestBody ChatbotRequest request) {
        String reply = aiService.chat(request);
        return ResponseEntity.ok(Map.of("reply", reply));
    }
}
