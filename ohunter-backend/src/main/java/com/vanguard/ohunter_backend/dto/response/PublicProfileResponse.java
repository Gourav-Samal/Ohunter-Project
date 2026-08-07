package com.vanguard.ohunter_backend.dto.response;

import lombok.*;

import java.util.List;

/**
 * Complete public profile response.
 * This is the single response returned by:
 * GET /api/public/profile/{userId}
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PublicProfileResponse {

    /**
     * Basic user information
     */
    private PublicUserResponse user;

    /**
     * Profile information
     */
    private ProfileResponse profile;

    /**
     * Resume
     */
    private PublicResumeResponse resume;

    /**
     * About / Featured section
     */
    private List<FeaturedResponse> featured;

    /**
     * Experience
     */
    private List<ExperienceResponse> experiences;

    /**
     * Education
     */
    private List<EducationResponse> educations;

    /**
     * Skills
     */
    private List<SkillsResponse> skills;

    /**
     * Projects
     */
    private List<ProjectResponse> projects;

    /**
     * Certifications
     */
    private List<CertificationResponse> certifications;

    /**
     * Languages
     */
    private List<LanguageResponse> languages;
}