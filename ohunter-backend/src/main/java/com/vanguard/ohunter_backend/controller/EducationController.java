package com.vanguard.ohunter_backend.controller;

import com.vanguard.ohunter_backend.dto.request.EducationRequest;
import com.vanguard.ohunter_backend.dto.response.EducationResponse;
import com.vanguard.ohunter_backend.service.EducationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/education")
@RequiredArgsConstructor
public class EducationController {

    private final EducationService educationService;

    /**
     * Create Education
     */
    @PostMapping("/{userId}")
    @ResponseStatus(HttpStatus.CREATED)
    public EducationResponse createEducation(
            @PathVariable Long userId,
            @Valid @RequestBody EducationRequest request
    ) {

        return educationService.createEducation(userId, request);

    }

    /**
     * Get All Educations
     */
    @GetMapping("/{userId}")
    public List<EducationResponse> getEducations(
            @PathVariable Long userId
    ) {

        return educationService.getEducations(userId);

    }

    /**
     * Update Education
     */
    @PutMapping("/{educationId}")
    public EducationResponse updateEducation(
            @PathVariable Long educationId,
            @Valid @RequestBody EducationRequest request
    ) {

        return educationService.updateEducation(
                educationId,
                request
        );

    }

    /**
     * Delete Education
     */
    @DeleteMapping("/{educationId}")
    public String deleteEducation(
            @PathVariable Long educationId
    ) {

        educationService.deleteEducation(educationId);

        return "Education deleted successfully.";

    }

}