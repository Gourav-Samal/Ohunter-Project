package com.vanguard.ohunter_backend.dto.response;

import lombok.*;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RecentApplicationResponse {

    private Long applicationId;

    private Long applicantId;

    private String fullName;

    private String profilePhotoUrl;

    private String status;

    private LocalDateTime appliedAt;

}