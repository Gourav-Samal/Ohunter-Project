package com.vanguard.ohunter_backend.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;

import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class EducationRequest {

    @NotBlank(message = "School name is required.")
    private String schoolName;

    @NotBlank(message = "Degree is required.")
    private String degree;

    private String fieldOfStudy;

    private String grade;

    private String activities;

    private String description;

    @NotNull(message = "Start date is required.")
    private LocalDate startDate;

    private LocalDate endDate;

    @Builder.Default
    private Boolean currentlyStudying = false;
}