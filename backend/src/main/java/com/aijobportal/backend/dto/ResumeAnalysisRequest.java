package com.aijobportal.backend.dto;

public class ResumeAnalysisRequest {
    private String resumeText;
    private String targetRole;

    public ResumeAnalysisRequest() {}

    public ResumeAnalysisRequest(String resumeText, String targetRole) {
        this.resumeText = resumeText;
        this.targetRole = targetRole;
    }

    public String getResumeText() {
        return resumeText;
    }

    public void setResumeText(String resumeText) {
        this.resumeText = resumeText;
    }

    public String getTargetRole() {
        return targetRole;
    }

    public void setTargetRole(String targetRole) {
        this.targetRole = targetRole;
    }
}
