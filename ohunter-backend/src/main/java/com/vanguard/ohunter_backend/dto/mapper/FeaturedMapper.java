package com.vanguard.ohunter_backend.dto.mapper;

import com.vanguard.ohunter_backend.dto.response.FeaturedResponse;
import com.vanguard.ohunter_backend.model.Featured;

public final class FeaturedMapper {

    private FeaturedMapper() {
    }

    public static FeaturedResponse toResponse(Featured featured) {

        if (featured == null) {
            return null;
        }

        return FeaturedResponse.builder()
                .id(featured.getId())
                .userId(featured.getUser().getId())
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