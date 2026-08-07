package com.vanguard.ohunter_backend.dto.response;

import lombok.*;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class EmployerApplicationResponse {

    private Long applicationId;

    private Long applicantId;

    private String fullName;

    private String email;

    private String phone;

    private String city;

    private String resumeUrl;

    private String profilePhotoUrl;

    private String headline;

    private String status;

    private LocalDateTime appliedAt;

}