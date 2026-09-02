package com.aijobportal.backend.service;

import com.aijobportal.backend.dto.*;
import com.aijobportal.backend.entity.Job;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Service
public class AiService {

    private static final List<String> KNOWN_TECH_SKILLS = Arrays.asList(
            "java", "spring boot", "react", "javascript", "typescript", "python",
            "sql", "mysql", "mongodb", "aws", "docker", "kubernetes", "git",
            "rest api", "html", "css", "tailwind", "node.js", "express",
            "microservices", "hibernate", "jpa", "junit", "c++", "data analysis"
    );

    public ResumeAnalysisResponse analyzeResume(ResumeAnalysisRequest request) {
        String text = request.getResumeText() != null ? request.getResumeText().toLowerCase() : "";
        String role = request.getTargetRole() != null ? request.getTargetRole().toLowerCase() : "software engineer";

        List<String> detected = new ArrayList<>();
        for (String skill : KNOWN_TECH_SKILLS) {
            if (text.contains(skill)) {
                detected.add(capitalize(skill));
            }
        }

        List<String> expectedSkills = getExpectedSkillsForRole(role);
        List<String> missing = new ArrayList<>();
        for (String exp : expectedSkills) {
            if (!text.contains(exp.toLowerCase())) {
                missing.add(exp);
            }
        }

        int skillCoverage = expectedSkills.isEmpty() ? 70 : (int) (((double) (expectedSkills.size() - missing.size()) / expectedSkills.size()) * 100);
        int baseScore = Math.min(98, Math.max(45, skillCoverage + (text.length() > 200 ? 15 : 5)));
        int atsScore = Math.min(95, Math.max(50, baseScore + (text.contains("project") || text.contains("experience") ? 10 : -5)));

        List<String> suggestions = new ArrayList<>();
        if (missing.size() > 0) {
            suggestions.add("Add key missing technical skills to your skills section: " + String.join(", ", missing));
        }
        if (!text.contains("project") && !text.contains("built")) {
            suggestions.add("Quantify your impact using action verbs and measurable results (e.g. 'Built scalable backend service processing 10k requests/min').");
        }
        if (!text.contains("education") && !text.contains("degree") && !text.contains("university")) {
            suggestions.add("Ensure your Education & Degree section is prominently formatted at the top or bottom.");
        }
        suggestions.add("Optimize your ATS readability by using standard bullet points and clear section headers.");

        String summary = "Your resume shows strong potential for " + capitalize(role) + " positions with " + detected.size() + " key technical skills detected. " +
                (missing.isEmpty() ? "You have great skill alignment!" : "Adding missing key skills will increase recruiter call-backs.");

        return new ResumeAnalysisResponse(baseScore, atsScore, detected, missing, suggestions, summary);
    }

    public List<JobRecommendationResponse> recommendJobs(String studentSkills, List<Job> allJobs) {
        if (allJobs == null || allJobs.isEmpty()) return Collections.emptyList();

        Set<String> skillsSet = extractSkillTokens(studentSkills);
        List<JobRecommendationResponse> result = new ArrayList<>();

        for (Job job : allJobs) {
            String fullText = (job.getTitle() + " " + job.getDescription() + " " + job.getLocation()).toLowerCase();
            int matchedCount = 0;
            List<String> matched = new ArrayList<>();

            for (String skill : skillsSet) {
                if (fullText.contains(skill.toLowerCase())) {
                    matchedCount++;
                    matched.add(capitalize(skill));
                }
            }

            int matchPercentage = skillsSet.isEmpty() ? 75 : Math.min(98, Math.max(55, (int) (((double) matchedCount / Math.max(1, skillsSet.size())) * 100) + 30));
            String reason = matched.isEmpty()
                    ? "Matches job role general domain requirements."
                    : "Matches your skills in: " + String.join(", ", matched) + ".";

            result.add(new JobRecommendationResponse(job, matchPercentage, reason));
        }

        result.sort((a, b) -> Integer.compare(b.getMatchPercentage(), a.getMatchPercentage()));
        return result;
    }

    public SkillGapResponse analyzeSkillGap(String candidateSkills, Job job) {
        Set<String> candSet = extractSkillTokens(candidateSkills);
        String jobText = (job.getTitle() + " " + job.getDescription()).toLowerCase();

        List<String> matching = new ArrayList<>();
        List<String> missing = new ArrayList<>();

        for (String skill : KNOWN_TECH_SKILLS) {
            if (jobText.contains(skill)) {
                if (candSet.contains(skill)) {
                    matching.add(capitalize(skill));
                } else {
                    missing.add(capitalize(skill));
                }
            }
        }

        if (matching.isEmpty() && missing.isEmpty()) {
            matching.addAll(candSet.stream().map(this::capitalize).toList());
            missing.addAll(Arrays.asList("System Design", "Cloud Infrastructure", "CI/CD Deployment"));
        }

        int total = matching.size() + missing.size();
        int matchPct = total == 0 ? 70 : (int) (((double) matching.size() / total) * 100);

        List<String> courses = new ArrayList<>();
        for (String m : missing) {
            courses.add("Mastering " + m + " for Production Systems (Coursera / Udemy)");
        }
        if (courses.isEmpty()) {
            courses.add("Advanced System Architecture & Cloud Native Design");
        }

        String advice = "Focus on mastering " + (missing.isEmpty() ? "advanced concepts" : String.join(", ", missing)) +
                " through hands-on portfolio projects to reach 100% readiness for " + job.getTitle() + ".";

        return new SkillGapResponse(job.getId(), job.getTitle(), Math.max(50, matchPct), matching, missing, courses, advice);
    }

    public String chat(ChatbotRequest request) {
        String msg = request.getMessage() != null ? request.getMessage().toLowerCase() : "";
        String skills = request.getCurrentSkills() != null ? request.getCurrentSkills() : "Java, React, SQL";

        if (msg.contains("suitable") || msg.contains("jobs") || msg.contains("recommend")) {
            return "Based on your skills (" + skills + "), suitable roles include Full Stack Java Developer, Backend Engineer, and Frontend React Developer. Focus on building 2 full-stack projects showcasing authentication and cloud deployment.";
        } else if (msg.contains("skill") || msg.contains("learn") || msg.contains("improve")) {
            return "To elevate your resume for top tech roles, consider strengthening: 1) Docker & Containerization 2) Microservices Architecture 3) Spring Security / JWT 4) Tailwind CSS & Clean UI Design.";
        } else if (msg.contains("resume") || msg.contains("cv") || msg.contains("ats")) {
            return "For an ATS-friendly resume: Keep layout single-column, list technologies clearly under a 'Technical Skills' section, and structure experience using bullet points with quantitative results (e.g. 'Improved API response time by 35%').";
        } else if (msg.contains("interview") || msg.contains("prepare") || msg.contains("questions")) {
            return "Key preparation topics for Java/Full-Stack interviews:\n- Core Java & Multithreading\n- Spring Boot Dependency Injection & Transaction Management\n- REST API Design & HTTP Status Codes\n- React Hooks (useState, useEffect, useContext)\n- Database indexing & JOIN optimization.";
        } else {
            return "Hello! I am your AI Career Assistant. I can help you with job recommendations, resume improvement advice, skill gap analysis, and interview preparation. How can I assist your career journey today?";
        }
    }

    private Set<String> extractSkillTokens(String raw) {
        if (raw == null || raw.isBlank()) return Collections.emptySet();
        Set<String> set = new HashSet<>();
        for (String item : raw.toLowerCase().split("[,;|\\s]+")) {
            if (item.length() > 1) {
                set.add(item.trim());
            }
        }
        return set;
    }

    private List<String> getExpectedSkillsForRole(String role) {
        if (role.contains("java") || role.contains("backend")) {
            return Arrays.asList("Java", "Spring Boot", "MySQL", "REST API", "Git", "Microservices");
        } else if (role.contains("frontend") || role.contains("react")) {
            return Arrays.asList("React", "JavaScript", "HTML", "CSS", "Tailwind", "Git");
        } else if (role.contains("data") || role.contains("python")) {
            return Arrays.asList("Python", "SQL", "MySQL", "Pandas", "Data Analysis");
        } else {
            return Arrays.asList("Java", "React", "SQL", "Git", "Spring Boot");
        }
    }

    private String capitalize(String str) {
        if (str == null || str.isEmpty()) return str;
        return Character.toUpperCase(str.charAt(0)) + str.substring(1);
    }
}
