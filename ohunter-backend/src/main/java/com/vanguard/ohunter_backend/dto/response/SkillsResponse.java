package com.vanguard.ohunter_backend.dto.response;

import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SkillsResponse {

    private Long id;

    private Long userId;

    private String skillName;

    private String proficiency;

    private Integer yearsOfExperience;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;

}