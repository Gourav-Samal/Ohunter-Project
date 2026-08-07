package com.vanguard.ohunter_backend.repository;

import com.vanguard.ohunter_backend.enums.JobType;
import com.vanguard.ohunter_backend.model.Job;
import com.vanguard.ohunter_backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface JobRepository extends JpaRepository<Job, Long> {

    // ==============================
    // Job Seeker
    // ==============================

    List<Job> findByLocationContainingIgnoreCaseAndIsActiveTrue(String location);

    List<Job> findByJobTypeAndIsActiveTrue(JobType jobType);

    @Query("""
            SELECT j FROM Job j
            WHERE
            (LOWER(j.title) LIKE LOWER(CONCAT('%', :keyword, '%'))
            OR LOWER(j.requiredSkills) LIKE LOWER(CONCAT('%', :keyword, '%')))
            AND j.isActive = true
            """)
    List<Job> searchJobs(@Param("keyword") String keyword);

    List<Job> findByMinExperienceAndIsActiveTrue(Integer minExperience);

    List<Job> findByEmployerIdAndIsActiveTrue(Long employerId);

    List<Job> findByEmployerId(Long employerId);

    List<Job> findByCompanyIdAndIsActiveTrue(Long companyId);

    // ==============================
    // Employer Dashboard
    // ==============================

    long countByEmployerId(Long employerId);

    long countByEmployerIdAndIsActiveTrue(Long employerId);

    long countByEmployerIdAndIsActiveFalse(Long employerId);

    List<Job> findAllByEmployerIdOrderByCreatedAtDesc(Long employerId);

    List<Job> findByCategoryAndIsActiveTrue(String category);

    List<Job> findByEmploymentLevelAndIsActiveTrue(String employmentLevel);

    List<Job> findByRemoteTrueAndIsActiveTrue();

    List<Job> findByFeaturedTrueAndIsActiveTrue();

    List<Job> findByLocationContainingIgnoreCaseAndCategoryAndIsActiveTrue(
            String location,
            String category
    );

    List<Job> findByMinSalaryGreaterThanEqualAndIsActiveTrue(Double salary);

    List<Job> findAllByIsActiveTrueOrderByCreatedAtDesc();

    List<Job> findTop10ByIsActiveTrueOrderByViewsDesc();

}