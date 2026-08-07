package com.vanguard.ohunter_backend.service;

import com.vanguard.ohunter_backend.dto.response.ProfileResponse;
import com.vanguard.ohunter_backend.dto.response.PublicProfileResponse;
import com.vanguard.ohunter_backend.dto.response.PublicResumeResponse;
import com.vanguard.ohunter_backend.dto.response.PublicUserResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class PublicProfileService {

    private final ProfileService profileService;
    private final ExperienceService experienceService;
    private final EducationService educationService;
    private final SkillsService skillsService;
    private final ProjectService projectService;
    private final LanguageService languageService;
    private final CertificationService certificationService;
    private final FeaturedService featuredService;

    public PublicProfileResponse getPublicProfile(Long userId) {

        PublicUserResponse user =
                profileService.getPublicUser(userId);

        ProfileResponse profile =
                profileService.getProfile(userId);

        PublicResumeResponse resume =
                PublicResumeResponse.builder()
                        .resumeUrl(profile.getResumeUrl())
                        .fileName(profile.getResumeUrl())
                        .uploaded(profile.getResumeUrl() != null)
                        .build();

        return PublicProfileResponse.builder()
                .user(user)
                .profile(profile)
                .resume(resume)
                .featured(featuredService.getAllFeatured(userId))
                .experiences(experienceService.getExperiences(userId))
                .educations(educationService.getEducations(userId))
                .skills(skillsService.getSkills(userId))
                .projects(projectService.getProjects(userId))
                .languages(languageService.getLanguages(userId))
                .certifications(certificationService.getCertifications(userId))
                .build();
    }

}