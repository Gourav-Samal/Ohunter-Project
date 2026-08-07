package com.vanguard.ohunter_backend.repository;

import com.vanguard.ohunter_backend.enums.ApplicationStatus;
import com.vanguard.ohunter_backend.model.Application;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

public interface ApplicationRepository extends JpaRepository<Application, Long> {

    // All applications by a student
    List<Application> findByUserId(Long userId);

    void deleteByUserId(Long userId);

    // All applications for a job
    List<Application> findByJobId(Long jobId);

    // Check if student already applied
    boolean existsByUserIdAndJobId(Long userId, Long jobId);

    // Get specific application
    Optional<Application> findByUserIdAndJobId(Long userId, Long jobId);

    // Filter applications by status
    List<Application> findByJobIdAndStatus(Long jobId, ApplicationStatus status);
// ==========================================
    // Employer Dashboard
    // ==========================================

    // All applications for all jobs posted by employer
    List<Application> findByJobEmployerId(Long employerId);

    // Total applications received by employer
    long countByJobEmployerId(Long employerId);

    // Total applications for one job
    long countByJobId(Long jobId);

    // Applications by status for one job
    long countByJobIdAndStatus(
            Long jobId,
            ApplicationStatus status
    );

    // Applications by status for all employer jobs
    long countByJobEmployerIdAndStatus(
            Long employerId,
            ApplicationStatus status
    );

    // Recent applications for employer
    List<Application> findTop10ByJobEmployerIdOrderByAppliedAtDesc(
            Long employerId
    );

    // Recent applications for one job
    List<Application> findTop10ByJobIdOrderByAppliedAtDesc(
            Long jobId
    );

    // Today's applications
    long countByJobEmployerIdAndAppliedAtAfter(
            Long employerId,
            LocalDateTime dateTime
    );

}