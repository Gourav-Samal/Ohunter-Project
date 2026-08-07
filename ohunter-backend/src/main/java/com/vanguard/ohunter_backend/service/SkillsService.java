package com.vanguard.ohunter_backend.service;

import com.vanguard.ohunter_backend.dto.request.SkillsRequest;
import com.vanguard.ohunter_backend.dto.response.SkillsResponse;
import com.vanguard.ohunter_backend.exception.ResourceNotFoundException;
import com.vanguard.ohunter_backend.model.Skills;
import com.vanguard.ohunter_backend.model.User;
import com.vanguard.ohunter_backend.repository.SkillsRepository;
import com.vanguard.ohunter_backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class SkillsService {

    private final SkillsRepository skillsRepository;
    private final UserRepository userRepository;

    /**
     * Create Skill
     */
    public SkillsResponse createSkill(Long userId,
                                      SkillsRequest request) {

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found."));

        Skills skill = Skills.builder()
                .user(user)
                .skillName(request.getSkillName())
                .proficiency(request.getProficiency())
                .yearsOfExperience(request.getYearsOfExperience())
                .build();

        skill = skillsRepository.save(skill);

        return mapToResponse(skill);
    }

    /**
     * Get All Skills
     */
    public List<SkillsResponse> getSkills(Long userId) {

        return skillsRepository.findByUserId(userId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    /**
     * Update Skill
     */
    public SkillsResponse updateSkill(Long skillId,
                                      SkillsRequest request) {

        Skills skill = skillsRepository.findById(skillId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Skill not found."));

        skill.setSkillName(request.getSkillName());
        skill.setProficiency(request.getProficiency());
        skill.setYearsOfExperience(request.getYearsOfExperience());

        skill = skillsRepository.save(skill);

        return mapToResponse(skill);
    }

    /**
     * Delete Skill
     */
    public void deleteSkill(Long skillId) {

        Skills skill = skillsRepository.findById(skillId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Skill not found."));

        skillsRepository.delete(skill);
    }

    /**
     * Entity -> Response DTO
     */
    private SkillsResponse mapToResponse(Skills skill) {

        return SkillsResponse.builder()
                .id(skill.getId())
                .userId(skill.getUser().getId())
                .skillName(skill.getSkillName())
                .proficiency(skill.getProficiency())
                .yearsOfExperience(skill.getYearsOfExperience())
                .createdAt(skill.getCreatedAt())
                .updatedAt(skill.getUpdatedAt())
                .build();
    }

}