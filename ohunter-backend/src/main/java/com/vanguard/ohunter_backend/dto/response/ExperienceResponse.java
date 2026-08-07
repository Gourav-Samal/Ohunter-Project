package com.vanguard.ohunter_backend.dto.response;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Builder
public class ExperienceResponse {

    private Long id;

    private Long userId;

    private String companyName;

    private String position;

    private String employmentType;

    private String location;

    private LocalDate startDate;

    private LocalDate endDate;

    private Boolean currentlyWorking;

    private String description;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;

}