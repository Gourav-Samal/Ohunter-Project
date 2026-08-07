package com.vanguard.ohunter_backend.dto.mapper;

import com.vanguard.ohunter_backend.dto.response.CertificationResponse;
import com.vanguard.ohunter_backend.model.Certification;

public final class CertificationMapper {

    private CertificationMapper() {
    }

    public static CertificationResponse toResponse(Certification certification) {

        if (certification == null) {
            return null;
        }

        return CertificationResponse.builder()
                .id(certification.getId())
                .userId(certification.getUser().getId())
                .name(certification.getName())
                .issuingOrganization(certification.getIssuingOrganization())
                .issueDate(certification.getIssueDate())
                .expirationDate(certification.getExpirationDate())
                .doesNotExpire(certification.getDoesNotExpire())
                .credentialId(certification.getCredentialId())
                .credentialUrl(certification.getCredentialUrl())
                .createdAt(certification.getCreatedAt())
                .updatedAt(certification.getUpdatedAt())
                .build();
    }
}