package com.vanguard.ohunter_backend.service;

import com.vanguard.ohunter_backend.dto.request.EducationRequest;
import com.vanguard.ohunter_backend.dto.response.EducationResponse;
import com.vanguard.ohunter_backend.exception.ResourceNotFoundException;
import com.vanguard.ohunter_backend.model.Education;
import com.vanguard.ohunter_backend.model.User;
import com.vanguard.ohunter_backend.repository.EducationRepository;
import com.vanguard.ohunter_backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class EducationService {

    private final EducationRepository educationRepository;
    private final UserRepository userRepository;

    /**
     * Create Education
     */
    public EducationResponse createEducation(Long userId,
                                             EducationRequest request) {

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found."));

        Education education = Education.builder()
                .user(user)
                .schoolName(request.getSchoolName())
                .degree(request.getDegree())
                .fieldOfStudy(request.getFieldOfStudy())
                .grade(request.getGrade())
                .activities(request.getActivities())
                .description(request.getDescription())
                .startDate(request.getStartDate())
                .endDate(request.getEndDate())
                .currentlyStudying(request.getCurrentlyStudying())
                .build();

        education = educationRepository.save(education);

        return mapToResponse(education);
    }

    /**
     * Get All Education
     */
    public List<EducationResponse> getEducations(Long userId) {

        return educationRepository.findByUserId(userId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    /**
     * Update Education
     */
    public EducationResponse updateEducation(Long educationId,
                                             EducationRequest request) {

        Education education = educationRepository.findById(educationId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Education not found."));

        education.setSchoolName(request.getSchoolName());
        education.setDegree(request.getDegree());
        education.setFieldOfStudy(request.getFieldOfStudy());
        education.setGrade(request.getGrade());
        education.setActivities(request.getActivities());
        education.setDescription(request.getDescription());
        education.setStartDate(request.getStartDate());
        education.setEndDate(request.getEndDate());
        education.setCurrentlyStudying(request.getCurrentlyStudying());

        education = educationRepository.save(education);

        return mapToResponse(education);
    }

    /**
     * Delete Education
     */
    public void deleteEducation(Long educationId) {

        Education education = educationRepository.findById(educationId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Education not found."));

        educationRepository.delete(education);
    }

    /**
     * Entity -> Response DTO
     */
    private EducationResponse mapToResponse(Education education) {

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