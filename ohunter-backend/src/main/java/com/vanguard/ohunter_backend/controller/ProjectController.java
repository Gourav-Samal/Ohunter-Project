package com.vanguard.ohunter_backend.controller;

import com.vanguard.ohunter_backend.dto.request.ProjectRequest;
import com.vanguard.ohunter_backend.dto.response.ProjectResponse;
import com.vanguard.ohunter_backend.service.ProjectService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/projects")
@RequiredArgsConstructor
public class ProjectController {

    private final ProjectService projectService;

    @PostMapping("/{userId}")
    @ResponseStatus(HttpStatus.CREATED)
    public ProjectResponse createProject(
            @PathVariable Long userId,
            @Valid @RequestBody ProjectRequest request
    ) {

        return projectService.createProject(userId, request);

    }

    @GetMapping("/{userId}")
    public List<ProjectResponse> getProjects(
            @PathVariable Long userId
    ) {

        return projectService.getProjects(userId);

    }

    @PutMapping("/{projectId}")
    public ProjectResponse updateProject(
            @PathVariable Long projectId,
            @Valid @RequestBody ProjectRequest request
    ) {

        return projectService.updateProject(projectId, request);

    }

    @DeleteMapping("/{projectId}")
    public String deleteProject(
            @PathVariable Long projectId
    ) {

        projectService.deleteProject(projectId);

        return "Project deleted successfully.";

    }

}