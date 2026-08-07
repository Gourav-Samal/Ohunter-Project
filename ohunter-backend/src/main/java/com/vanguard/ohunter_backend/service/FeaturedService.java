package com.vanguard.ohunter_backend.service;

import com.vanguard.ohunter_backend.dto.request.FeaturedRequest;
import com.vanguard.ohunter_backend.dto.response.FeaturedResponse;
import com.vanguard.ohunter_backend.exception.ResourceNotFoundException;
import com.vanguard.ohunter_backend.model.Featured;
import com.vanguard.ohunter_backend.model.User;
import com.vanguard.ohunter_backend.repository.FeaturedRepository;
import com.vanguard.ohunter_backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class FeaturedService {

    private final FeaturedRepository featuredRepository;
    private final UserRepository userRepository;

    /**
     * ==========================================================
     * Get all featured items of a user
     * ==========================================================
     */
    public List<FeaturedResponse> getAllFeatured(Long userId) {

        // Check whether user exists
        userRepository.findById(userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found."));

        return featuredRepository.findByUser_Id(userId)
                .stream()
                .sorted(
                        Comparator.comparing(
                                Featured::getDisplayOrder
                        )
                )
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    /**
     * ==========================================================
     * Get one featured item
     * ==========================================================
     */
    public FeaturedResponse getFeaturedById(
            Long userId,
            Long featuredId
    ) {

        Featured featured = featuredRepository
                .findByIdAndUser_Id(featuredId, userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Featured item not found."
                        ));

        return mapToResponse(featured);
    }
    /**
     * ==========================================================
     * Create Featured
     * ==========================================================
     */
    @Transactional
    public FeaturedResponse createFeatured(
            Long userId,
            FeaturedRequest request
    ) {

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found."));

        Featured featured = Featured.builder()
                .user(user)
                .title(request.getTitle())
                .description(request.getDescription())
                .type(request.getType())
                .url(request.getUrl())
                .imageUrl(request.getImageUrl())
                .fileUrl(request.getFileUrl())
                .displayOrder(
                        request.getDisplayOrder() != null
                                ? request.getDisplayOrder()
                                : 0
                )
                .active(
                        request.getActive() != null
                                ? request.getActive()
                                : true
                )
                .build();

        Featured saved = featuredRepository.save(featured);

        return mapToResponse(saved);
    }

    /**
     * ==========================================================
     * Update Featured
     * ==========================================================
     */
    @Transactional
    public FeaturedResponse updateFeatured(
            Long userId,
            Long featuredId,
            FeaturedRequest request
    ) {

        Featured featured = featuredRepository
                .findByIdAndUser_Id(featuredId, userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Featured item not found."
                        ));

        featured.setTitle(request.getTitle());
        featured.setDescription(request.getDescription());
        featured.setType(request.getType());
        featured.setUrl(request.getUrl());
        featured.setImageUrl(request.getImageUrl());
        featured.setFileUrl(request.getFileUrl());

        if (request.getDisplayOrder() != null) {
            featured.setDisplayOrder(request.getDisplayOrder());
        }

        if (request.getActive() != null) {
            featured.setActive(request.getActive());
        }

        Featured updated = featuredRepository.save(featured);

        return mapToResponse(updated);
    }

    /**
     * ==========================================================
     * Delete Featured
     * ==========================================================
     */
    @Transactional
    public void deleteFeatured(
            Long userId,
            Long featuredId
    ) {

        Featured featured = featuredRepository
                .findByIdAndUser_Id(featuredId, userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Featured item not found."
                        ));

        featuredRepository.delete(featured);
    }
    /**
     * ==========================================================
     * Entity -> Response DTO
     * ==========================================================
     */
    private FeaturedResponse mapToResponse(Featured featured) {

        User user = featured.getUser();

        return FeaturedResponse.builder()
                .id(featured.getId())
                .userId(user.getId())
                .fullName(user.getFullName())
                .title(featured.getTitle())
                .description(featured.getDescription())
                .type(featured.getType())
                .url(featured.getUrl())
                .imageUrl(featured.getImageUrl())
                .fileUrl(featured.getFileUrl())
                .displayOrder(featured.getDisplayOrder())
                .active(featured.getActive())
                .createdAt(featured.getCreatedAt())
                .updatedAt(featured.getUpdatedAt())
                .build();
    }

}