package com.vanguard.ohunter_backend.dto.mapper;

import com.vanguard.ohunter_backend.dto.response.EducationResponse;
import com.vanguard.ohunter_backend.model.Education;

public final class EducationMapper {

    private EducationMapper() {
    }

    public static EducationResponse toResponse(Education education) {

        if (education == null) {
            return null;
        }

        return EducationResponse.builder()
                .id(education.getId())
                .userId(education.getUser().getId())
                .schoolName(education.getSchoolName())
                .degree(education.getDegree())
                .fieldOfStudy(education.getFieldOfStudy())
                .grade(education.getGrade())
                .activities(education.getActivities())
                .description(education.getDescription())
                .startDate(education.getStartDate())
                .endDate(education.getEndDate())
                .currentlyStudying(education.getCurrentlyStudying())
                .createdAt(education.getCreatedAt())
                .updatedAt(education.getUpdatedAt())
                .build();
    }
}