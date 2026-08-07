package com.vanguard.ohunter_backend.controller;

import com.vanguard.ohunter_backend.dto.response.PublicProfileResponse;
import com.vanguard.ohunter_backend.service.PublicProfileService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/public/profile")
@RequiredArgsConstructor
public class PublicProfileController {

    private final PublicProfileService publicProfileService;

    /**
     * Public Profile
     * Accessible by everyone.
     */
    @GetMapping("/{userId}")
    public ResponseEntity<PublicProfileResponse> getPublicProfile(
            @PathVariable Long userId
    ) {
        return ResponseEntity.ok(
                publicProfileService.getPublicProfile(userId)
        );
    }
}