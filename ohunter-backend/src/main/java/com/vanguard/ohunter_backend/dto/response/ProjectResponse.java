package com.vanguard.ohunter_backend.dto.response;

import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProjectResponse {

    private Long id;

    private Long userId;

    private String title;

    private String description;

    private String technologies;

    private String projectUrl;

    private String githubUrl;

    private LocalDate startDate;

    private LocalDate endDate;

    private Boolean currentlyWorking;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;

}