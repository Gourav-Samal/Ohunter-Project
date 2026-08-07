package com.vanguard.ohunter_backend.dto.request;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProfileRequest {

    private String headline;

    private String about;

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
}