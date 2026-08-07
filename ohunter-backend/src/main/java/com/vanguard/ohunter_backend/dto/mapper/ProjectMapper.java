package com.vanguard.ohunter_backend.dto.mapper;

import com.vanguard.ohunter_backend.dto.response.ProjectResponse;
import com.vanguard.ohunter_backend.model.Project;

public final class ProjectMapper {

    private ProjectMapper() {
    }

    public static ProjectResponse toResponse(Project project) {

        if (project == null) {
            return null;
        }

        return ProjectResponse.builder()
                .id(project.getId())
                .userId(project.getUser().getId())
                .title(project.getTitle())
                .description(project.getDescription())
                .technologies(project.getTechnologies())
                .projectUrl(project.getProjectUrl())
                .githubUrl(project.getGithubUrl())
                .startDate(project.getStartDate())
                .endDate(project.getEndDate())
                .currentlyWorking(project.getCurrentlyWorking())
                .createdAt(project.getCreatedAt())
                .updatedAt(project.getUpdatedAt())
                .build();
    }
}