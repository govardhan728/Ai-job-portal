package com.aijobportal.backend.dto;

public class ChatbotRequest {
    private String message;
    private String userRole;
    private String currentSkills;

    public ChatbotRequest() {}

    public ChatbotRequest(String message, String userRole, String currentSkills) {
        this.message = message;
        this.userRole = userRole;
        this.currentSkills = currentSkills;
    }

    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }

    public String getUserRole() { return userRole; }
    public void setUserRole(String userRole) { this.userRole = userRole; }

    public String getCurrentSkills() { return currentSkills; }
    public void setCurrentSkills(String currentSkills) { this.currentSkills = currentSkills; }
}
