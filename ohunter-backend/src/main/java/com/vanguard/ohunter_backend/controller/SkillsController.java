package com.vanguard.ohunter_backend.controller;

import com.vanguard.ohunter_backend.dto.request.SkillsRequest;
import com.vanguard.ohunter_backend.dto.response.SkillsResponse;
import com.vanguard.ohunter_backend.service.SkillsService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/skills")
@RequiredArgsConstructor
public class SkillsController {

    private final SkillsService skillsService;

    /**
     * Create Skill
     */
    @PostMapping("/{userId}")
    @ResponseStatus(HttpStatus.CREATED)
    public SkillsResponse createSkill(
            @PathVariable Long userId,
            @Valid @RequestBody SkillsRequest request
    ) {

        return skillsService.createSkill(userId, request);

    }

    /**
     * Get All Skills
     */
    @GetMapping("/{userId}")
    public List<SkillsResponse> getSkills(
            @PathVariable Long userId
    ) {

        return skillsService.getSkills(userId);

    }

    /**
     * Update Skill
     */
    @PutMapping("/{skillId}")
    public SkillsResponse updateSkill(
            @PathVariable Long skillId,
            @Valid @RequestBody SkillsRequest request
    ) {

        return skillsService.updateSkill(
                skillId,
                request
        );

    }

    /**
     * Delete Skill
     */
    @DeleteMapping("/{skillId}")
    public String deleteSkill(
            @PathVariable Long skillId
    ) {

        skillsService.deleteSkill(skillId);

        return "Skill deleted successfully.";

    }

}