package com.vanguard.ohunter_backend.dto.request;

import com.vanguard.ohunter_backend.enums.FeaturedType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class FeaturedRequest {

    /**
     * Display title
     * Example:
     * OHunter Job Portal
     * Resume
     * Java Certificate
     */
    @NotBlank(message = "Title is required.")
    private String title;

    /**
     * Description shown on profile
     */
    private String description;

    /**
     * Featured item type
     */
    @NotNull(message = "Featured type is required.")
    private FeaturedType type;

    /**
     * External URL
     * Examples:
     * GitHub
     * Portfolio
     * LinkedIn
     */
    private String url;

    /**
     * Thumbnail / Preview image
     */
    private String imageUrl;

    /**
     * Uploaded file
     */
    private String fileUrl;

    /**
     * Display order
     */
    private Integer displayOrder;

    /**
     * Visible on profile
     */
    private Boolean active;

}