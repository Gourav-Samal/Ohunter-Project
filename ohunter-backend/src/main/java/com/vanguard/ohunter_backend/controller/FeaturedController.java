package com.vanguard.ohunter_backend.controller;

import com.vanguard.ohunter_backend.dto.request.FeaturedRequest;
import com.vanguard.ohunter_backend.dto.response.FeaturedResponse;
import com.vanguard.ohunter_backend.service.FeaturedService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/profile")
@RequiredArgsConstructor
public class FeaturedController {

    private final FeaturedService featuredService;

    /**
     * Get all featured items
     */
    @GetMapping("/{userId}/featured")
    public ResponseEntity<List<FeaturedResponse>> getAllFeatured(
            @PathVariable Long userId) {

        return ResponseEntity.ok(
                featuredService.getAllFeatured(userId)
        );
    }

    /**
     * Get featured item by id
     */
    @GetMapping("/{userId}/featured/{featuredId}")
    public ResponseEntity<FeaturedResponse> getFeaturedById(
            @PathVariable Long userId,
            @PathVariable Long featuredId) {

        return ResponseEntity.ok(
                featuredService.getFeaturedById(userId, featuredId)
        );
    }

    /**
     * Create featured item
     */
    @PostMapping("/{userId}/featured")
    public ResponseEntity<FeaturedResponse> createFeatured(
            @PathVariable Long userId,
            @Valid @RequestBody FeaturedRequest request) {

        return ResponseEntity.ok(
                featuredService.createFeatured(userId, request)
        );
    }

    /**
     * Update featured item
     */
    @PutMapping("/{userId}/featured/{featuredId}")
    public ResponseEntity<FeaturedResponse> updateFeatured(
            @PathVariable Long userId,
            @PathVariable Long featuredId,
            @Valid @RequestBody FeaturedRequest request) {

        return ResponseEntity.ok(
                featuredService.updateFeatured(
                        userId,
                        featuredId,
                        request
                )
        );
    }

    /**
     * Delete featured item
     */
    @DeleteMapping("/{userId}/featured/{featuredId}")
    public ResponseEntity<String> deleteFeatured(
            @PathVariable Long userId,
            @PathVariable Long featuredId) {

        featuredService.deleteFeatured(
                userId,
                featuredId
        );

        return ResponseEntity.ok(
                "Featured item deleted successfully."
        );
    }

}