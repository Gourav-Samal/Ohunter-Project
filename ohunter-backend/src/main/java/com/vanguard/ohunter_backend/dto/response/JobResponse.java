package com.vanguard.ohunter_backend.dto.response;

import com.vanguard.ohunter_backend.enums.JobType;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class JobResponse {

    private Long id;

    private String title;

    private String description;

    private String location;

    private JobType jobType;

    private String category;

    private String employmentLevel;

    private Double minSalary;

    private Double maxSalary;

    private String requiredSkills;

    private Integer minExperience;

    private Integer maxExperience;

    private String qualification;

    private Integer openings;

    private LocalDate deadline;

    private Boolean active;

    private Boolean remote;

    private Boolean featured;

    private Boolean salaryVisible;

    private Long views;

    private String companyName;

    private Long companyId;

    private Long employerId;

    private String employerName;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;
}