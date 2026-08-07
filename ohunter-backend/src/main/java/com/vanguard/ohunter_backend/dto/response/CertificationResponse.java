package com.vanguard.ohunter_backend.dto.response;

import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CertificationResponse {

    private Long id;

    private Long userId;

    private String name;

    private String issuingOrganization;

    private LocalDate issueDate;

    private LocalDate expirationDate;

    private Boolean doesNotExpire;

    private String credentialId;

    private String credentialUrl;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;

}