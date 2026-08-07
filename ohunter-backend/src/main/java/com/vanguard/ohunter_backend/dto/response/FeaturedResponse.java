package com.vanguard.ohunter_backend.dto.response;

import com.vanguard.ohunter_backend.enums.FeaturedType;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class FeaturedResponse {

    /**
     * Featured Item ID
     */
    private Long id;

    /**
     * Owner User ID
     */
    private Long userId;

    /**
     * Owner Name
     */
    private String fullName;

    /**
     * Display Title
     */
    private String title;

    /**
     * Description
     */
    private String description;

    /**
     * Featured Type
     */
    private FeaturedType type;

    /**
     * External URL
     */
    private String url;

    /**
     * Thumbnail Image
     */
    private String imageUrl;

    /**
     * Uploaded File
     */
    private String fileUrl;

    /**
     * Display Order
     */
    private Integer displayOrder;

    /**
     * Visible on Profile
     */
    private Boolean active;

    /**
     * Created Time
     */
    private LocalDateTime createdAt;

    /**
     * Updated Time
     */
    private LocalDateTime updatedAt;

}