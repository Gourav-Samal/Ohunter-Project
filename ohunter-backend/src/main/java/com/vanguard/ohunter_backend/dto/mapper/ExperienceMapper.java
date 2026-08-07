package com.vanguard.ohunter_backend.dto.mapper;

import com.vanguard.ohunter_backend.dto.response.ExperienceResponse;
import com.vanguard.ohunter_backend.model.Experience;

public final class ExperienceMapper {

    private ExperienceMapper() {
    }

    public static ExperienceResponse toResponse(Experience experience) {

        if (experience == null) {
            return null;
        }

        return ExperienceResponse.builder()
                .id(experience.getId())
                .userId(experience.getUser().getId())
                .companyName(experience.getCompanyName())
                .position(experience.getPosition())
                .employmentType(experience.getEmploymentType())
                .location(experience.getLocation())
                .startDate(experience.getStartDate())
                .endDate(experience.getEndDate())
                .currentlyWorking(experience.getCurrentlyWorking())
                .description(experience.getDescription())
                .createdAt(experience.getCreatedAt())
                .updatedAt(experience.getUpdatedAt())
                .build();
    }
}