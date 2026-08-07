package com.vanguard.ohunter_backend.controller;

import com.vanguard.ohunter_backend.dto.request.ProfileRequest;
import com.vanguard.ohunter_backend.dto.response.ProfileResponse;
import com.vanguard.ohunter_backend.model.Profile;
import com.vanguard.ohunter_backend.service.ProfileService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.vanguard.ohunter_backend.dto.response.ResumeResponse;
import org.springframework.http.MediaType;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import com.vanguard.ohunter_backend.dto.response.ImageUploadResponse;

@RestController
@RequestMapping("/api/profile")
@RequiredArgsConstructor
public class ProfileController {

    private final ProfileService profileService;

    /**
     * GET Profile by User ID
     * Example:
     * GET /api/profile/1
     */
    @GetMapping("/{userId}")
    public ResponseEntity<ProfileResponse> getProfile(
            @PathVariable Long userId) {

        return ResponseEntity.ok(
                profileService.getProfile(userId)
        );
    }

    /**
     * UPDATE Profile
     * Example:
     * PUT /api/profile/1
     */
    @PutMapping("/{userId}")
    public ResponseEntity<ProfileResponse> updateProfile(
            @PathVariable Long userId,
            @RequestBody ProfileRequest request) {

        return ResponseEntity.ok(
                profileService.updateProfile(userId, request)
        );
    }

    /**
     * CREATE Profile
     * (Useful for testing only)
     */
    @PostMapping("/{userId}")
    public ResponseEntity<Profile> createProfile(
            @PathVariable Long userId) {

        throw new UnsupportedOperationException(
                "Profile is automatically created during user registration."
        );
    }
    @PostMapping(
            value = "/{userId}/resume",
            consumes = MediaType.MULTIPART_FORM_DATA_VALUE
    )
    public ResponseEntity<ResumeResponse> uploadResume(
            @PathVariable Long userId,
            @RequestParam("resume") MultipartFile resume) {

        return ResponseEntity.ok(
                profileService.uploadResume(userId, resume)
        );
    }
    @GetMapping("/{userId}/resume")
    public ResponseEntity<ResumeResponse> getResume(
            @PathVariable Long userId) {

        return ResponseEntity.ok(
                profileService.getResume(userId)
        );
    }
    @PutMapping(
            value = "/{userId}/resume",
            consumes = MediaType.MULTIPART_FORM_DATA_VALUE
    )
    public ResponseEntity<ResumeResponse> updateResume(
            @PathVariable Long userId,
            @RequestParam("resume") MultipartFile resume) {

        return ResponseEntity.ok(
                profileService.updateResume(userId, resume)
        );
    }
    @GetMapping("/{userId}/resume/download")
    public ResponseEntity<Resource> downloadResume(
            @PathVariable Long userId) {

        Resource resource = profileService.downloadResume(userId);

        return ResponseEntity.ok()
                .contentType(MediaType.IMAGE_JPEG) // or detect dynamically
                .header(
                        HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=\"" + resource.getFilename() + "\""
                )
                .body(resource);
    }
    @DeleteMapping("/{userId}/resume")
    public ResponseEntity<String> deleteResume(
            @PathVariable Long userId) {

        profileService.deleteResume(userId);

        return ResponseEntity.ok(
                "Resume deleted successfully."
        );
    }
    @PostMapping(
            value = "/{userId}/photo",
            consumes = MediaType.MULTIPART_FORM_DATA_VALUE
    )
    public ResponseEntity<ImageUploadResponse> uploadProfilePhoto(
            @PathVariable Long userId,
            @RequestParam("photo") MultipartFile photo) {

        return ResponseEntity.ok(
                profileService.uploadProfilePhoto(userId, photo)
        );
    }

    @GetMapping("/{userId}/photo")
    public ResponseEntity<ImageUploadResponse> getProfilePhoto(
            @PathVariable Long userId) {

        return ResponseEntity.ok(
                profileService.getProfilePhoto(userId)
        );
    }

    @GetMapping("/{userId}/photo/download")
    public ResponseEntity<Resource> downloadProfilePhoto(
            @PathVariable Long userId) {

        Resource resource =
                profileService.downloadProfilePhoto(userId);

        return ResponseEntity.ok()
                .header(
                        HttpHeaders.CONTENT_DISPOSITION,
                        "inline; filename=\"" + resource.getFilename() + "\""
                )
                .body(resource);
    }

    @DeleteMapping("/{userId}/photo")
    public ResponseEntity<String> deleteProfilePhoto(
            @PathVariable Long userId) {

        profileService.deleteProfilePhoto(userId);

        return ResponseEntity.ok(
                "Profile photo deleted successfully."
        );
    }
    @PutMapping(
            value = "/{userId}/photo",
            consumes = MediaType.MULTIPART_FORM_DATA_VALUE
    )
    public ResponseEntity<ImageUploadResponse> updateProfilePhoto(
            @PathVariable Long userId,
            @RequestParam("photo") MultipartFile photo) {

        return ResponseEntity.ok(
                profileService.updateProfilePhoto(userId, photo)
        );
    }
    @PostMapping(
            value = "/{userId}/banner",
            consumes = MediaType.MULTIPART_FORM_DATA_VALUE
    )
    public ResponseEntity<ImageUploadResponse> uploadBanner(
            @PathVariable Long userId,
            @RequestParam("banner") MultipartFile banner) {

        return ResponseEntity.ok(
                profileService.uploadBanner(userId, banner)
        );
    }

    @GetMapping("/{userId}/banner")
    public ResponseEntity<ImageUploadResponse> getBanner(
            @PathVariable Long userId) {

        return ResponseEntity.ok(
                profileService.getBanner(userId)
        );
    }

    @GetMapping("/{userId}/banner/download")
    public ResponseEntity<Resource> downloadBanner(
            @PathVariable Long userId) {

        Resource resource =
                profileService.downloadBanner(userId);

        return ResponseEntity.ok()
                .header(
                        HttpHeaders.CONTENT_DISPOSITION,
                        "inline; filename=\"" + resource.getFilename() + "\""
                )
                .body(resource);
    }

    @DeleteMapping("/{userId}/banner")
    public ResponseEntity<String> deleteBanner(
            @PathVariable Long userId) {

        profileService.deleteBanner(userId);

        return ResponseEntity.ok(
                "Banner deleted successfully."
        );
    }
    @PutMapping(
            value = "/{userId}/banner",
            consumes = MediaType.MULTIPART_FORM_DATA_VALUE
    )
    public ResponseEntity<ImageUploadResponse> updateBanner(
            @PathVariable Long userId,
            @RequestParam("banner") MultipartFile banner) {

        return ResponseEntity.ok(
                profileService.updateBanner(userId, banner)
        );
    }
}