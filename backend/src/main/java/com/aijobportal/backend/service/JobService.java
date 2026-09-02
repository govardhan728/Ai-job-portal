package com.aijobportal.backend.service;

import com.aijobportal.backend.dto.JobRequest;
import com.aijobportal.backend.entity.Job;
import com.aijobportal.backend.entity.User;
import com.aijobportal.backend.repository.JobRepository;
import com.aijobportal.backend.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class JobService {

    private final JobRepository jobRepository;
    private final UserRepository userRepository;

    public JobService(JobRepository jobRepository, UserRepository userRepository) {
        this.jobRepository = jobRepository;
        this.userRepository = userRepository;
    }

    public List<Job> getAllJobs() {
        return jobRepository.findAll();
    }

    public List<Job> searchJobs(String keyword) {
        List<Job> jobs = jobRepository.findAll();
        if (keyword == null || keyword.isBlank()) {
            return jobs;
        }

        String q = keyword.toLowerCase();
        return jobs.stream()
                .filter(job ->
                        (job.getTitle() != null && job.getTitle().toLowerCase().contains(q))
                                || (job.getCompany() != null && job.getCompany().toLowerCase().contains(q))
                                || (job.getLocation() != null && job.getLocation().toLowerCase().contains(q)))
                .toList();
    }

    public Job createJob(JobRequest request, Long recruiterId) {
        User recruiter = userRepository.findById(recruiterId)
                .orElseThrow(() -> new IllegalArgumentException("Recruiter not found"));

        Job job = new Job();
        job.setTitle(request.getTitle());
        job.setCompany(request.getCompany());
        job.setLocation(request.getLocation());
        job.setSalary(request.getSalary());
        job.setDescription(request.getDescription());
        job.setRecruiter(recruiter);
        return jobRepository.save(job);
    }

    public Job updateJob(Long id, JobRequest request) {
        Job job = jobRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Job not found"));

        job.setTitle(request.getTitle());
        job.setCompany(request.getCompany());
        job.setLocation(request.getLocation());
        job.setSalary(request.getSalary());
        job.setDescription(request.getDescription());
        return jobRepository.save(job);
    }

    public void deleteJob(Long id) {
        jobRepository.deleteById(id);
    }

    public Job getJobById(Long id) {
        return jobRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Job not found"));
    }
}
