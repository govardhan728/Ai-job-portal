package com.aijobportal.backend.dto;

public class RegisterRequest {
    private String fullName;
    private String email;
    private String password;
    private String role;

    public boolean isValid() {
        return fullName != null && !fullName.isBlank()
                && email != null && !email.isBlank()
                && password != null && password.length() >= 6;
    }

    public String getFullName() {
        return fullName;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }
}
