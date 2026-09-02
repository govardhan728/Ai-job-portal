package com.aijobportal.backend.dto;

import java.util.List;

public class SkillGapResponse {
    private Long jobId;
    private String jobTitle;
    private int matchPercentage;
    private List<String> matchingSkills;
    private List<String> missingSkills;
    private List<String> recommendedCourses;
    private String roadmapAdvice;

    public SkillGapResponse() {}

    public SkillGapResponse(Long jobId, String jobTitle, int matchPercentage, List<String> matchingSkills, List<String> missingSkills, List<String> recommendedCourses, String roadmapAdvice) {
        this.jobId = jobId;
        this.jobTitle = jobTitle;
        this.matchPercentage = matchPercentage;
        this.matchingSkills = matchingSkills;
        this.missingSkills = missingSkills;
        this.recommendedCourses = recommendedCourses;
        this.roadmapAdvice = roadmapAdvice;
    }

    public Long getJobId() { return jobId; }
    public void setJobId(Long jobId) { this.jobId = jobId; }

    public String getJobTitle() { return jobTitle; }
    public void setJobTitle(String jobTitle) { this.jobTitle = jobTitle; }

    public int getMatchPercentage() { return matchPercentage; }
    public void setMatchPercentage(int matchPercentage) { this.matchPercentage = matchPercentage; }

    public List<String> getMatchingSkills() { return matchingSkills; }
    public void setMatchingSkills(List<String> matchingSkills) { this.matchingSkills = matchingSkills; }

    public List<String> getMissingSkills() { return missingSkills; }
    public void setMissingSkills(List<String> missingSkills) { this.missingSkills = missingSkills; }

    public List<String> getRecommendedCourses() { return recommendedCourses; }
    public void setRecommendedCourses(List<String> recommendedCourses) { this.recommendedCourses = recommendedCourses; }

    public String getRoadmapAdvice() { return roadmapAdvice; }
    public void setRoadmapAdvice(String roadmapAdvice) { this.roadmapAdvice = roadmapAdvice; }
}
