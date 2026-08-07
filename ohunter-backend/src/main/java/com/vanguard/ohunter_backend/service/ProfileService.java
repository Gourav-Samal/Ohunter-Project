package com.vanguard.ohunter_backend.service;

import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import java.net.MalformedURLException;
import com.vanguard.ohunter_backend.dto.request.ProfileRequest;
import com.vanguard.ohunter_backend.dto.response.ProfileResponse;
import com.vanguard.ohunter_backend.dto.response.PublicUserResponse;
import com.vanguard.ohunter_backend.dto.response.ResumeResponse;
import com.vanguard.ohunter_backend.dto.response.ImageUploadResponse;
import com.vanguard.ohunter_backend.exception.ResourceNotFoundException;
import com.vanguard.ohunter_backend.model.Profile;
import com.vanguard.ohunter_backend.model.User;
import com.vanguard.ohunter_backend.repository.ProfileRepository;
import com.vanguard.ohunter_backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.vanguard.ohunter_backend.config.FileStorageConfig;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ProfileService {

    private final ProfileRepository profileRepository;
    private final UserRepository userRepository;
    private final FileStorageConfig fileStorageConfig;
    /**
     * Get profile by user id
     */
    public ProfileResponse getProfile(Long userId) {

        Profile profile = profileRepository.findByUser_Id(userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Profile not found"));

        return mapToResponse(profile);
    }

    /**
     * Create profile if it does not already exist
     */
    public Profile createProfile(User user) {

        return profileRepository.findByUser(user)
                .orElseGet(() -> {

                    Profile profile = Profile.builder()
                            .user(user)
                            .phone(user.getPhone())
                            .city(user.getCity())
                            .country("India")
                            .profilePhotoUrl(user.getProfilePhotoUrl())
                            .profileCompletion(10)
                            .build();

                    return profileRepository.save(profile);
                });
    }

    /**
     * Update profile
     */
    @Transactional
    public ProfileResponse updateProfile(Long userId,
                                         ProfileRequest request) {

        Profile profile = profileRepository.findByUser_Id(userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Profile not found"));

        // Check custom profile URL uniqueness
        String customUrl = request.getCustomProfileUrl();

        if (customUrl != null
                && !customUrl.equals(profile.getCustomProfileUrl())
                && profileRepository.existsByCustomProfileUrl(customUrl)) {

            throw new RuntimeException("Custom profile URL already exists.");
        }

        profile.setHeadline(request.getHeadline());
        profile.setAbout(request.getAbout());
        profile.setWebsite(request.getWebsite());
        profile.setGithubUrl(request.getGithubUrl());
        profile.setLinkedinUrl(request.getLinkedinUrl());
        profile.setPortfolioUrl(request.getPortfolioUrl());
        profile.setCustomProfileUrl(customUrl);
        profile.setPhone(request.getPhone());
        profile.setCity(request.getCity());
        profile.setCountry(request.getCountry());
        profile.setIndustry(request.getIndustry());
        profile.setCurrentPosition(request.getCurrentPosition());

        profile.setProfileCompletion(
                calculateProfileCompletion(profile)
        );

        Profile updatedProfile = profileRepository.save(profile);

        return mapToResponse(updatedProfile);
    }

    /**
     * Calculate profile completion percentage
     */
    private Integer calculateProfileCompletion(Profile profile) {

        int completed = 0;

        if (profile.getHeadline() != null && !profile.getHeadline().isBlank())
            completed++;

        if (profile.getAbout() != null && !profile.getAbout().isBlank())
            completed++;

        if (profile.getProfilePhotoUrl() != null && !profile.getProfilePhotoUrl().isBlank())
            completed++;

        if (profile.getBannerPhotoUrl() != null && !profile.getBannerPhotoUrl().isBlank())
            completed++;

        if (profile.getGithubUrl() != null && !profile.getGithubUrl().isBlank())
            completed++;

        if (profile.getLinkedinUrl() != null && !profile.getLinkedinUrl().isBlank())
            completed++;

        if (profile.getPortfolioUrl() != null && !profile.getPortfolioUrl().isBlank())
            completed++;

        if (profile.getWebsite() != null && !profile.getWebsite().isBlank())
            completed++;

        if (profile.getCurrentPosition() != null && !profile.getCurrentPosition().isBlank())
            completed++;

        return completed * 10;
    }

    /**
     * Convert Entity to Response DTO
     */
    private ProfileResponse mapToResponse(Profile profile) {

        User user = profile.getUser();

        return ProfileResponse.builder()
                .id(profile.getId())
                .userId(user.getId())
                .fullName(user.getFullName())
                .email(user.getEmail())
                .role(user.getRole() != null ? user.getRole().name() : null)
                .headline(profile.getHeadline())
                .about(profile.getAbout())
                .profilePhotoUrl(
                        profile.getProfilePhotoUrl() == null
                                ? null
                                : "http://localhost:8080/api/profile/" + user.getId() + "/photo/download"
                )
                .bannerPhotoUrl(
                        profile.getBannerPhotoUrl() == null
                                ? null
                                : "http://localhost:8080/api/profile/" + user.getId() + "/banner/download"
                )
                .resumeUrl(
                        profile.getResumeUrl() == null
                                ? null
                                : "http://localhost:8080/api/profile/" + user.getId() + "/resume/download"
                )
                .website(profile.getWebsite())
                .githubUrl(profile.getGithubUrl())
                .linkedinUrl(profile.getLinkedinUrl())
                .portfolioUrl(profile.getPortfolioUrl())
                .customProfileUrl(profile.getCustomProfileUrl())
                .phone(profile.getPhone())
                .city(profile.getCity())
                .country(profile.getCountry())
                .industry(profile.getIndustry())
                .currentPosition(profile.getCurrentPosition())
                .profileCompletion(profile.getProfileCompletion())
                .build();
    }
    public ResumeResponse uploadResume(Long userId, MultipartFile resume) {

        try {

            Profile profile = profileRepository.findByUser_Id(userId)
                    .orElseThrow(() ->
                            new ResourceNotFoundException("Profile not found"));

            String fileName =
                    UUID.randomUUID() + "_" + resume.getOriginalFilename();

            Path uploadPath = fileStorageConfig
                    .getResumeUploadPath()
                    .resolve(fileName);

            Files.copy(
                    resume.getInputStream(),
                    uploadPath,
                    StandardCopyOption.REPLACE_EXISTING
            );

            profile.setResumeUrl(fileName);

            profileRepository.save(profile);

            return ResumeResponse.builder()
                    .userId(userId)
                    .resumeUrl(profile.getResumeUrl())
                    .fileName(profile.getResumeUrl())
                    .fileSize(null)
                    .build();

        } catch (IOException e) {

            throw new RuntimeException("Failed to upload resume.", e);

        }
    }
    public ResumeResponse getResume(Long userId) {

        Profile profile = profileRepository.findByUser_Id(userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Profile not found"));

        return ResumeResponse.builder()
                .userId(userId)
                .resumeUrl(profile.getResumeUrl())
                .fileName(profile.getResumeUrl())
                .build();
    }
    public void deleteResume(Long userId)  {
        try {

            Profile profile = profileRepository.findByUser_Id(userId)
                    .orElseThrow(() ->
                            new ResourceNotFoundException("Profile not found"));

            if (profile.getResumeUrl() != null) {

                Path path = fileStorageConfig
                        .getResumeUploadPath()
                        .resolve(profile.getResumeUrl());

                Files.deleteIfExists(path);

                profile.setResumeUrl(null);

                profileRepository.save(profile);
            }

        } catch (IOException e) {

            throw new RuntimeException("Failed to delete resume.", e);

        }
    }
    public Resource downloadResume(Long userId) {

        try {

            Profile profile = profileRepository.findByUser_Id(userId)
                    .orElseThrow(() ->
                            new ResourceNotFoundException("Profile not found"));

            if (profile.getResumeUrl() == null) {
                throw new RuntimeException("Resume not found.");
            }

            Path path = fileStorageConfig
                    .getResumeUploadPath()
                    .resolve(profile.getResumeUrl());

            Resource resource = new UrlResource(path.toUri());

            if (!resource.exists()) {
                throw new RuntimeException("Resume file not found.");
            }

            return resource;

        } catch (MalformedURLException e) {

            throw new RuntimeException("Unable to download resume.", e);

        }
    }
    public ResumeResponse updateResume(Long userId, MultipartFile resume) {
        deleteResume(userId);
        return uploadResume(userId, resume);
    }
    public ImageUploadResponse uploadProfilePhoto(
            Long userId,
            MultipartFile photo) {

        try {

            Profile profile = profileRepository.findByUser_Id(userId)
                    .orElseThrow(() ->
                            new ResourceNotFoundException("Profile not found"));

            String fileName =
                    UUID.randomUUID() + "_" + photo.getOriginalFilename();

            Path uploadPath = fileStorageConfig
                    .getProfilePhotoUploadPath()
                    .resolve(fileName);

            Files.copy(
                    photo.getInputStream(),
                    uploadPath,
                    StandardCopyOption.REPLACE_EXISTING
            );

            profile.setProfilePhotoUrl(fileName);

            profileRepository.save(profile);

            return ImageUploadResponse.builder()
                    .userId(userId)
                    .imageUrl("http://localhost:8080/api/profile/" + userId + "/photo/download")
                    .fileName(photo.getOriginalFilename())
                    .fileSize(photo.getSize())
                    .imageType("PROFILE_PHOTO")
                    .build();

        } catch (IOException e) {

            throw new RuntimeException(
                    "Failed to upload profile photo.",
                    e
            );

        }

    }
    public ImageUploadResponse getProfilePhoto(Long userId) {

        Profile profile = profileRepository.findByUser_Id(userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Profile not found"));

        return ImageUploadResponse.builder()
                .userId(userId)
                .imageUrl("http://localhost:8080/api/profile/" + userId + "/photo/download")
                .fileName(profile.getProfilePhotoUrl())
                .imageType("PROFILE_PHOTO")
                .build();

    }
    public Resource downloadProfilePhoto(Long userId) {

        try {

            Profile profile = profileRepository.findByUser_Id(userId)
                    .orElseThrow(() ->
                            new ResourceNotFoundException("Profile not found"));

            if (profile.getProfilePhotoUrl() == null) {
                throw new RuntimeException("Profile photo not found.");
            }

            Path path = fileStorageConfig
                    .getProfilePhotoUploadPath()
                    .resolve(profile.getProfilePhotoUrl());

            Resource resource = new UrlResource(path.toUri());

            if (!resource.exists()) {
                throw new RuntimeException("Profile photo file not found.");
            }

            return resource;

        } catch (MalformedURLException e) {

            throw new RuntimeException(
                    "Unable to download profile photo.",
                    e
            );

        }

    }
    public void deleteProfilePhoto(Long userId) {

        try {

            Profile profile = profileRepository.findByUser_Id(userId)
                    .orElseThrow(() ->
                            new ResourceNotFoundException("Profile not found"));

            if (profile.getProfilePhotoUrl() != null) {

                Path path = fileStorageConfig
                        .getProfilePhotoUploadPath()
                        .resolve(profile.getProfilePhotoUrl());

                Files.deleteIfExists(path);

                profile.setProfilePhotoUrl(null);

                profileRepository.save(profile);

            }

        } catch (IOException e) {

            throw new RuntimeException(
                    "Failed to delete profile photo.",
                    e
            );

        }

    }
    public ImageUploadResponse updateProfilePhoto(
            Long userId,
            MultipartFile photo) {

        deleteProfilePhoto(userId);

        return uploadProfilePhoto(userId, photo);

    }
    public ImageUploadResponse uploadBanner(
            Long userId,
            MultipartFile banner) {

        try {

            Profile profile = profileRepository.findByUser_Id(userId)
                    .orElseThrow(() ->
                            new ResourceNotFoundException("Profile not found"));

            String fileName =
                    UUID.randomUUID() + "_" + banner.getOriginalFilename();

            Path uploadPath = fileStorageConfig
                    .getBannerUploadPath()
                    .resolve(fileName);

            Files.copy(
                    banner.getInputStream(),
                    uploadPath,
                    StandardCopyOption.REPLACE_EXISTING
            );

            profile.setBannerPhotoUrl(fileName);

            profileRepository.save(profile);

            return ImageUploadResponse.builder()
                    .userId(userId)
                    .imageUrl("http://localhost:8080/api/profile/" + userId + "/banner/download")
                    .fileName(banner.getOriginalFilename())
                    .fileSize(banner.getSize())
                    .imageType("BANNER")
                    .build();

        } catch (IOException e) {

            throw new RuntimeException(
                    "Failed to upload banner.",
                    e
            );

        }

    }
    public ImageUploadResponse getBanner(Long userId) {

        Profile profile = profileRepository.findByUser_Id(userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Profile not found"));

        return ImageUploadResponse.builder()
                .userId(userId)
                .imageUrl("http://localhost:8080/api/profile/" + userId + "/banner/download")
                .fileName(profile.getBannerPhotoUrl())
                .imageType("BANNER")
                .build();

    }
    public Resource downloadBanner(Long userId) {

        try {

            Profile profile = profileRepository.findByUser_Id(userId)
                    .orElseThrow(() ->
                            new ResourceNotFoundException("Profile not found"));

            if (profile.getBannerPhotoUrl() == null) {
                throw new RuntimeException("Banner not found.");
            }

            Path path = fileStorageConfig
                    .getBannerUploadPath()
                    .resolve(profile.getBannerPhotoUrl());

            Resource resource = new UrlResource(path.toUri());

            if (!resource.exists()) {
                throw new RuntimeException("Banner file not found.");
            }

            return resource;

        } catch (MalformedURLException e) {

            throw new RuntimeException(
                    "Unable to download banner.",
                    e
            );

        }

    }
    public void deleteBanner(Long userId) {

        try {

            Profile profile = profileRepository.findByUser_Id(userId)
                    .orElseThrow(() ->
                            new ResourceNotFoundException("Profile not found"));

            if (profile.getBannerPhotoUrl() != null) {

                Path path = fileStorageConfig
                        .getBannerUploadPath()
                        .resolve(profile.getBannerPhotoUrl());

                Files.deleteIfExists(path);

                profile.setBannerPhotoUrl(null);

                profileRepository.save(profile);

            }

        } catch (IOException e) {

            throw new RuntimeException(
                    "Failed to delete banner.",
                    e
            );

        }

    }
    public ImageUploadResponse updateBanner(
            Long userId,
            MultipartFile banner) {

        deleteBanner(userId);

        return uploadBanner(userId, banner);

    }
    public PublicUserResponse getPublicUser(Long userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found."));

        Profile profile = profileRepository.findByUser_Id(userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Profile not found."));

        return PublicUserResponse.builder()
                .id(user.getId())
                .fullName(user.getFullName())
                .email(user.getEmail())
                .phone(profile.getPhone())
                .city(profile.getCity())
                .profilePhotoUrl("http://localhost:8080/api/profile/" + userId + "/photo/download")
                .resumeUrl("http://localhost:8080/api/profile/" + userId + "/resume/download")
                .experienceYears(user.getExperienceYears())
                .role(user.getRole())
                .verified(user.isVerified())
                .build();
    }
}