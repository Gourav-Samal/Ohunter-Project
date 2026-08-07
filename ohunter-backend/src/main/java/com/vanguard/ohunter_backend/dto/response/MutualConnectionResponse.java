package com.vanguard.ohunter_backend.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MutualConnectionResponse {

    /**
     * Mutual User ID
     */
    private Long userId;

    /**
     * Mutual User Information
     */
    private String fullName;

    private String email;

    private String profilePhoto;

    private String headline;

    private String city;

    private String role;

    /**
     * Skills
     */
    private List<String> skills;

    /**
     * Number of mutual connections
     */
    private Integer mutualConnectionsCount;

    /**
     * Since when this user has been connected
     */
    private LocalDateTime connectedSince;

    /**
     * Whether the logged-in user is already connected
     */
    private Boolean connected;

    /**
     * Whether a pending request exists
     */
    private Boolean pendingRequest;

    /**
     * Online Status (Future Feature)
     */
    private Boolean online;
}