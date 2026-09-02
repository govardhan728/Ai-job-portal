package com.aijobportal.backend.dto;

import com.aijobportal.backend.entity.Job;

public class JobRecommendationResponse {
    private Job job;
    private int matchPercentage;
    private String fitReason;

    public JobRecommendationResponse() {}

    public JobRecommendationResponse(Job job, int matchPercentage, String fitReason) {
        this.job = job;
        this.matchPercentage = matchPercentage;
        this.fitReason = fitReason;
    }

    public Job getJob() { return job; }
    public void setJob(Job job) { this.job = job; }

    public int getMatchPercentage() { return matchPercentage; }
    public void setMatchPercentage(int matchPercentage) { this.matchPercentage = matchPercentage; }

    public String getFitReason() { return fitReason; }
    public void setFitReason(String fitReason) { this.fitReason = fitReason; }
}
