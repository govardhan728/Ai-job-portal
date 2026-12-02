package com.aijobportal.backend.service;

import com.aijobportal.backend.entity.Job;
import com.aijobportal.backend.entity.User;
import com.aijobportal.backend.repository.JobRepository;
import com.aijobportal.backend.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import java.util.HashSet;

@Service
public class SavedJobService {

    private final UserRepository userRepository;
    private final JobRepository jobRepository;

    public SavedJobService(UserRepository userRepository, JobRepository jobRepository) {
        this.userRepository = userRepository;
        this.jobRepository = jobRepository;
    }

    public void saveJob(Long userId, Long jobId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new IllegalArgumentException("Job not found"));

        if (user.getSavedJobs() == null) {
            user.setSavedJobs(new ArrayList<>());
        }

        if (user.getSavedJobs().contains(job)) {
            throw new IllegalArgumentException("Job already saved");
        }

        user.getSavedJobs().add(job);
        userRepository.save(user);
    }

    public void unsaveJob(Long userId, Long jobId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        if (user.getSavedJobs() != null) {
            user.getSavedJobs().removeIf(j -> j.getId().equals(jobId));
            userRepository.save(user);
        }
    }

    public List<Job> getSavedJobsForUser(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
        return user.getSavedJobs() == null ? List.of() : user.getSavedJobs();
    }
}
