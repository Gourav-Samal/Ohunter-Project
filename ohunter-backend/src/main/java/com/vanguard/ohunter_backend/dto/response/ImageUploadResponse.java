package com.vanguard.ohunter_backend.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ImageUploadResponse {

    private Long userId;

    private String imageUrl;

    private String fileName;

    private Long fileSize;

    /**
     * PROFILE_PHOTO or BANNER
     */
    private String imageType;

}