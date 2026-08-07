package com.vanguard.ohunter_backend.dto.mapper;

import com.vanguard.ohunter_backend.dto.response.ProfileResponse;
import com.vanguard.ohunter_backend.model.Profile;

public final class ProfileMapper {

    private static final String BASE_URL = "http://localhost:8080/api/profile/";

    private ProfileMapper() {
    }

    public static ProfileResponse toResponse(Profile profile) {

        if (profile == null) {
            return null;
        }

        return ProfileResponse.builder()
                .id(profile.getId())
                .userId(profile.getUser().getId())
                .headline(profile.getHeadline())
                .about(profile.getAbout())
                .profilePhotoUrl(
                        profile.getProfilePhotoUrl() == null
                                ? null
                                : "http://localhost:8080/uploads/profile-photos/" + profile.getProfilePhotoUrl()
                )

                .bannerPhotoUrl(
                        profile.getBannerPhotoUrl() == null
                                ? null
                                : "http://localhost:8080/uploads/banners/" + profile.getBannerPhotoUrl()
                )

                .resumeUrl(
                        profile.getResumeUrl() == null
                                ? null
                                : "http://localhost:8080/uploads/resumes/" + profile.getResumeUrl()
                )
                .website(profile.getWebsite())
                .githubUrl(profile.getGithubUrl())
                .linkedinUrl(profile.getLinkedinUrl())
                .portfolioUrl(profile.getPortfolioUrl())
                .customProfileUrl(profile.getCustomProfileUrl())
                .phone(profile.getPhone())
                .city(profile.getCity())
                .country(profile.getCountry())
                .industry(profile.getIndustry())
                .currentPosition(profile.getCurrentPosition())
                .profileCompletion(profile.getProfileCompletion())
                .build();
    }
}