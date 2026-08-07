package com.vanguard.ohunter_backend.dto.response;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProfileResponse {

    private Long id;

    private Long userId;

    private String fullName;

    private String email;

    private String role;

    private String resumeUrl;

    private String headline;

    private String about;

    private String profilePhotoUrl;

    private String bannerPhotoUrl;

    private String website;

    private String githubUrl;

    private String linkedinUrl;

    private String portfolioUrl;

    private String customProfileUrl;

    private String phone;

    private String city;

    private String country;

    private String industry;

    private String currentPosition;

    private Integer profileCompletion;
}