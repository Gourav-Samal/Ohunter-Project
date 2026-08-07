package com.vanguard.ohunter_backend.dto.response;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ApplicantResponse {

    private Long userId;

    private String fullName;

    private String email;

    private String phone;

    private String city;

    private String headline;

    private String about;

    private String skills;

    private Integer experienceYears;

    private String resumeUrl;

    private String profilePhotoUrl;

}