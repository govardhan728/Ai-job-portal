package com.aijobportal.backend.repository;

import com.aijobportal.backend.entity.Application;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ApplicationRepository extends JpaRepository<Application, Long> {
    List<Application> findByJobId(Long jobId);

    List<Application> findByApplicantId(Long applicantId);

    Optional<Application> findByApplicantIdAndJobId(Long applicantId, Long jobId);
}
