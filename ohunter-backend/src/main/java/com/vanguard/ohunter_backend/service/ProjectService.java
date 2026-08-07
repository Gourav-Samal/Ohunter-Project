package com.vanguard.ohunter_backend.service;

import com.vanguard.ohunter_backend.dto.request.ProjectRequest;
import com.vanguard.ohunter_backend.dto.response.ProjectResponse;
import com.vanguard.ohunter_backend.exception.ResourceNotFoundException;
import com.vanguard.ohunter_backend.model.Project;
import com.vanguard.ohunter_backend.model.User;
import com.vanguard.ohunter_backend.repository.ProjectRepository;
import com.vanguard.ohunter_backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class ProjectService {

    private final ProjectRepository projectRepository;

    private final UserRepository userRepository;

    public ProjectResponse createProject(Long userId,
                                         ProjectRequest request) {

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found."));

        Project project = Project.builder()
                .user(user)
                .title(request.getTitle())
                .description(request.getDescription())
                .technologies(request.getTechnologies())
                .projectUrl(request.getProjectUrl())
                .githubUrl(request.getGithubUrl())
                .startDate(request.getStartDate())
                .endDate(request.getEndDate())
                .currentlyWorking(request.getCurrentlyWorking())
                .build();

        return map(projectRepository.save(project));
    }

    public List<ProjectResponse> getProjects(Long userId) {

        return projectRepository.findByUserId(userId)
                .stream()
                .map(this::map)
                .toList();

    }

    public ProjectResponse updateProject(Long projectId,
                                         ProjectRequest request) {

        Project project = projectRepository.findById(projectId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Project not found."));

        project.setTitle(request.getTitle());
        project.setDescription(request.getDescription());
        project.setTechnologies(request.getTechnologies());
        project.setProjectUrl(request.getProjectUrl());
        project.setGithubUrl(request.getGithubUrl());
        project.setStartDate(request.getStartDate());
        project.setEndDate(request.getEndDate());
        project.setCurrentlyWorking(request.getCurrentlyWorking());

        return map(projectRepository.save(project));

    }

    public void deleteProject(Long projectId) {

        Project project = projectRepository.findById(projectId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Project not found."));

        projectRepository.delete(project);

    }

    private ProjectResponse map(Project project) {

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