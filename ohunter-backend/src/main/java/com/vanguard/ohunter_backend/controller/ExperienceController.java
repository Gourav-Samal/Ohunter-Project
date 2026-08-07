package com.vanguard.ohunter_backend.controller;

import com.vanguard.ohunter_backend.dto.request.ExperienceRequest;
import com.vanguard.ohunter_backend.dto.response.ExperienceResponse;
import com.vanguard.ohunter_backend.service.ExperienceService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/experience")
@RequiredArgsConstructor
public class ExperienceController {

    private final ExperienceService experienceService;

    /**
     * Create Experience
     */
    @PostMapping("/{userId}")
    @ResponseStatus(HttpStatus.CREATED)
    public ExperienceResponse createExperience(
            @PathVariable Long userId,
            @Valid @RequestBody ExperienceRequest request
    ) {
        return experienceService.createExperience(userId, request);
    }

    /**
     * Get All Experiences
     */
    @GetMapping("/{userId}")
    public List<ExperienceResponse> getExperiences(
            @PathVariable Long userId
    ) {
        return experienceService.getExperiences(userId);
    }

    /**
     * Update Experience
     */
    @PutMapping("/{experienceId}")
    public ExperienceResponse updateExperience(
            @PathVariable Long experienceId,
            @Valid @RequestBody ExperienceRequest request
    ) {
        return experienceService.updateExperience(experienceId, request);
    }

    /**
     * Delete Experience
     */
    @DeleteMapping("/{experienceId}")
    public String deleteExperience(
            @PathVariable Long experienceId
    ) {
        experienceService.deleteExperience(experienceId);
        return "Experience deleted successfully.";
    }
}