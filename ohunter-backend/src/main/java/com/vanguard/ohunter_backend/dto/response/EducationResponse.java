package com.vanguard.ohunter_backend.dto.response;

import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class EducationResponse {

    private Long id;

    private Long userId;

    private String schoolName;

    private String degree;

    private String fieldOfStudy;

    private String grade;

    private String activities;

    private String description;

    private LocalDate startDate;

    private LocalDate endDate;

    private Boolean currentlyStudying;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;

}