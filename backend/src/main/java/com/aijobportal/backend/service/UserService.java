package com.aijobportal.backend.service;

import com.aijobportal.backend.dto.LoginRequest;
import com.aijobportal.backend.dto.ProfileRequest;
import com.aijobportal.backend.dto.RegisterRequest;
import com.aijobportal.backend.entity.User;
import com.aijobportal.backend.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public User register(RegisterRequest request) {
        if (request == null || !request.isValid()) {
            throw new IllegalArgumentException("Please provide a valid full name, email, and password with at least 6 characters");
        }

        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new IllegalArgumentException("An account with this email already exists");
        }

        User user = new User();
        user.setFullName(request.getFullName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(parseRole(request.getRole()));
        return userRepository.save(user);
    }

    public User login(LoginRequest request) {
        if (request == null || !request.isValid()) {
            throw new IllegalArgumentException("Please provide both email and password");
        }

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new IllegalArgumentException("Invalid email or password"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new IllegalArgumentException("Invalid email or password");
        }

        return user;
    }

    public Optional<User> findByEmail(String email) {
        return userRepository.findByEmail(email);
    }

    public User getUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
    }

    public User updateProfile(String email, ProfileRequest request) {
        User user = getUserByEmail(email);
        user.setFullName(request.getFullName());
        user.setPhone(request.getPhone());
        user.setUniversity(request.getUniversity());
        user.setSkills(request.getSkills());
        user.setBio(request.getBio());
        return userRepository.save(user);
    }

    public User uploadResume(String email, String resumeUrl) {
        User user = getUserByEmail(email);
        user.setResumeUrl(resumeUrl);
        return userRepository.save(user);
    }

    public User processGoogleAuth(String email, String fullName, String roleStr) {
        return userRepository.findByEmail(email).orElseGet(() -> {
            User user = new User();
            user.setEmail(email);
            user.setFullName(fullName != null && !fullName.isBlank() ? fullName : email.split("@")[0]);
            user.setPassword(passwordEncoder.encode("GOOGLE_OAUTH_" + System.currentTimeMillis()));
            user.setRole(parseRole(roleStr));
            user.setSkills("Java, React, SQL");
            return userRepository.save(user);
        });
    }

    private User.Role parseRole(String role) {
        if (role == null) {
            return User.Role.STUDENT;
        }
        return switch (role.toLowerCase()) {
            case "recruiter" -> User.Role.RECRUITER;
            default -> User.Role.STUDENT;
        };
    }
}
