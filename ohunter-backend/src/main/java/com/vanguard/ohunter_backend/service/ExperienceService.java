package com.vanguard.ohunter_backend.service;

import com.vanguard.ohunter_backend.dto.request.ExperienceRequest;
import com.vanguard.ohunter_backend.dto.response.ExperienceResponse;
import com.vanguard.ohunter_backend.exception.ResourceNotFoundException;
import com.vanguard.ohunter_backend.model.Experience;
import com.vanguard.ohunter_backend.model.User;
import com.vanguard.ohunter_backend.repository.ExperienceRepository;
import com.vanguard.ohunter_backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class ExperienceService {

    private final ExperienceRepository experienceRepository;
    private final UserRepository userRepository;

    /**
     * Create Experience
     */
    public ExperienceResponse createExperience(Long userId,
                                               ExperienceRequest request) {

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        Experience experience = Experience.builder()
                .user(user)
                .companyName(request.getCompanyName())
                .position(request.getPosition())
                .employmentType(request.getEmploymentType())
                .location(request.getLocation())
                .startDate(request.getStartDate())
                .endDate(request.getEndDate())
                .currentlyWorking(request.getCurrentlyWorking())
                .description(request.getDescription())
                .build();

        Experience savedExperience = experienceRepository.save(experience);

        return mapToResponse(savedExperience);
    }

    /**
     * Get all experiences of a user
     */
    public List<ExperienceResponse> getExperiences(Long userId) {

        return experienceRepository.findByUserId(userId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    /**
     * Update Experience
     */
    public ExperienceResponse updateExperience(Long experienceId,
                                               ExperienceRequest request) {

        Experience experience = experienceRepository.findById(experienceId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Experience not found"));

        experience.setCompanyName(request.getCompanyName());
        experience.setPosition(request.getPosition());
        experience.setEmploymentType(request.getEmploymentType());
        experience.setLocation(request.getLocation());
        experience.setStartDate(request.getStartDate());
        experience.setEndDate(request.getEndDate());
        experience.setCurrentlyWorking(request.getCurrentlyWorking());
        experience.setDescription(request.getDescription());

        Experience updatedExperience = experienceRepository.save(experience);

        return mapToResponse(updatedExperience);
    }

    /**
     * Delete Experience
     */
    public void deleteExperience(Long experienceId) {

        Experience experience = experienceRepository.findById(experienceId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Experience not found"));

        experienceRepository.delete(experience);
    }

    /**
     * Entity -> DTO
     */
    private ExperienceResponse mapToResponse(Experience experience) {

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