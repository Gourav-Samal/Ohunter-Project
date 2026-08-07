package com.vanguard.ohunter_backend.controller;

import com.vanguard.ohunter_backend.dto.request.CertificationRequest;
import com.vanguard.ohunter_backend.dto.response.CertificationResponse;
import com.vanguard.ohunter_backend.service.CertificationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/certifications")
@RequiredArgsConstructor
public class CertificationController {

    private final CertificationService certificationService;

    @PostMapping("/{userId}")
    @ResponseStatus(HttpStatus.CREATED)
    public CertificationResponse createCertification(
            @PathVariable Long userId,
            @Valid @RequestBody CertificationRequest request) {

        return certificationService.createCertification(userId, request);

    }

    @GetMapping("/{userId}")
    public List<CertificationResponse> getCertifications(
            @PathVariable Long userId) {

        return certificationService.getCertifications(userId);

    }

    @PutMapping("/{certificationId}")
    public CertificationResponse updateCertification(
            @PathVariable Long certificationId,
            @Valid @RequestBody CertificationRequest request) {

        return certificationService.updateCertification(certificationId, request);

    }

    @DeleteMapping("/{certificationId}")
    public String deleteCertification(
            @PathVariable Long certificationId) {

        certificationService.deleteCertification(certificationId);

        return "Certification deleted successfully.";

    }

}