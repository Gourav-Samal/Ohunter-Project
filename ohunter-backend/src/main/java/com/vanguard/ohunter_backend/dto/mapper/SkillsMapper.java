package com.vanguard.ohunter_backend.dto.mapper;

import com.vanguard.ohunter_backend.dto.response.SkillsResponse;
import com.vanguard.ohunter_backend.model.Skills;

public final class SkillsMapper {

    private SkillsMapper() {
    }

    public static SkillsResponse toResponse(Skills skills) {

        if (skills == null) {
            return null;
        }

        return SkillsResponse.builder()
                .id(skills.getId())
                .userId(skills.getUser().getId())
                .skillName(skills.getSkillName())
                .proficiency(skills.getProficiency())
                .yearsOfExperience(skills.getYearsOfExperience())
                .createdAt(skills.getCreatedAt())
                .updatedAt(skills.getUpdatedAt())
                .build();
    }
}