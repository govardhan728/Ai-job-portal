package com.aijobportal.backend.service;

import com.aijobportal.backend.entity.Application;
import com.aijobportal.backend.entity.Job;
import com.aijobportal.backend.entity.User;
import com.aijobportal.backend.repository.ApplicationRepository;
import com.aijobportal.backend.repository.JobRepository;
import com.aijobportal.backend.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ApplicationService {

    private final ApplicationRepository applicationRepository;
    private final UserRepository userRepository;
    private final JobRepository jobRepository;

    public ApplicationService(ApplicationRepository applicationRepository, UserRepository userRepository, JobRepository jobRepository) {
        this.applicationRepository = applicationRepository;
        this.userRepository = userRepository;
        this.jobRepository = jobRepository;
    }

    public Application applyToJob(Long userId, Long jobId) {
        User applicant = userRepository.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new IllegalArgumentException("Job not found"));

        Optional<Application> existing = applicationRepository.findByApplicantIdAndJobId(userId, jobId);
        if (existing.isPresent()) {
            throw new IllegalArgumentException("Already applied to this job");
        }

        Application application = new Application();
        application.setApplicant(applicant);
        application.setJob(job);
        return applicationRepository.save(application);
    }

    public List<Application> getApplicationsForJob(Long jobId) {
        return applicationRepository.findByJobId(jobId);
    }

    public List<Application> getApplicationsForUser(Long userId) {
        return applicationRepository.findByApplicantId(userId);
    }
}
