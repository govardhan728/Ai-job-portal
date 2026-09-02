package com.aijobportal.backend.dto;

import java.util.List;

public class ResumeAnalysisResponse {
    private int overallScore; // 0 - 100
    private int atsScore;     // 0 - 100
    private List<String> detectedSkills;
    private List<String> missingSkills;
    private List<String> suggestions;
    private String summary;

    public ResumeAnalysisResponse() {}

    public ResumeAnalysisResponse(int overallScore, int atsScore, List<String> detectedSkills, List<String> missingSkills, List<String> suggestions, String summary) {
        this.overallScore = overallScore;
        this.atsScore = atsScore;
        this.detectedSkills = detectedSkills;
        this.missingSkills = missingSkills;
        this.suggestions = suggestions;
        this.summary = summary;
    }

    public int getOverallScore() { return overallScore; }
    public void setOverallScore(int overallScore) { this.overallScore = overallScore; }

    public int getAtsScore() { return atsScore; }
    public void setAtsScore(int atsScore) { this.atsScore = atsScore; }

    public List<String> getDetectedSkills() { return detectedSkills; }
    public void setDetectedSkills(List<String> detectedSkills) { this.detectedSkills = detectedSkills; }

    public List<String> getMissingSkills() { return missingSkills; }
    public void setMissingSkills(List<String> missingSkills) { this.missingSkills = missingSkills; }

    public List<String> getSuggestions() { return suggestions; }
    public void setSuggestions(List<String> suggestions) { this.suggestions = suggestions; }

    public String getSummary() { return summary; }
    public void setSummary(String summary) { this.summary = summary; }
}
