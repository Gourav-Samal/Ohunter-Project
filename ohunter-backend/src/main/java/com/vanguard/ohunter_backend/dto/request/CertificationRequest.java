package com.vanguard.ohunter_backend.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@Getter
@Setter
public class CertificationRequest {

    @NotBlank
    private String name;

    @NotBlank
    private String issuingOrganization;

    private LocalDate issueDate;

    private LocalDate expirationDate;

    private Boolean doesNotExpire;

    private String credentialId;

    private String credentialUrl;

}