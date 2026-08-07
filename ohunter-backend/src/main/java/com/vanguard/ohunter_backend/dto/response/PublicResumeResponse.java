package com.vanguard.ohunter_backend.dto.response;

import lombok.*;

/**
 * Public resume information.
 * Used in the public profile page.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PublicResumeResponse {

    /**
     * Resume download URL
     */
    private String resumeUrl;

    /**
     * Original file name
     */
    private String fileName;

    /**
     * Whether the user has uploaded a resume
     */
    private boolean uploaded;
}