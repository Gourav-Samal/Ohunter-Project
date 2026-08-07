package com.vanguard.ohunter_backend.service;

import com.vanguard.ohunter_backend.dto.request.CertificationRequest;
import com.vanguard.ohunter_backend.dto.response.CertificationResponse;
import com.vanguard.ohunter_backend.exception.ResourceNotFoundException;
import com.vanguard.ohunter_backend.model.Certification;
import com.vanguard.ohunter_backend.model.User;
import com.vanguard.ohunter_backend.repository.CertificationRepository;
import com.vanguard.ohunter_backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class CertificationService {

    private final CertificationRepository certificationRepository;

    private final UserRepository userRepository;

    public CertificationResponse createCertification(Long userId, CertificationRequest request) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found."));

        Certification certification = Certification.builder()
                .user(user)
                .name(request.getName())
                .issuingOrganization(request.getIssuingOrganization())
                .issueDate(request.getIssueDate())
                .expirationDate(request.getExpirationDate())
                .doesNotExpire(request.getDoesNotExpire())
                .credentialId(request.getCredentialId())
                .credentialUrl(request.getCredentialUrl())
                .build();

        return map(certificationRepository.save(certification));
    }

    public List<CertificationResponse> getCertifications(Long userId) {

        return certificationRepository.findByUserId(userId)
                .stream()
                .map(this::map)
                .toList();

    }

    public CertificationResponse updateCertification(Long certificationId,
                                                     CertificationRequest request) {

        Certification certification = certificationRepository.findById(certificationId)
                .orElseThrow(() -> new ResourceNotFoundException("Certification not found."));

        certification.setName(request.getName());
        certification.setIssuingOrganization(request.getIssuingOrganization());
        certification.setIssueDate(request.getIssueDate());
        certification.setExpirationDate(request.getExpirationDate());
        certification.setDoesNotExpire(request.getDoesNotExpire());
        certification.setCredentialId(request.getCredentialId());
        certification.setCredentialUrl(request.getCredentialUrl());

        return map(certificationRepository.save(certification));

    }

    public void deleteCertification(Long certificationId) {

        Certification certification = certificationRepository.findById(certificationId)
                .orElseThrow(() -> new ResourceNotFoundException("Certification not found."));

        certificationRepository.delete(certification);

    }

    private CertificationResponse map(Certification certification) {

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