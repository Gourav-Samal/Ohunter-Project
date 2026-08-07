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
public class ConnectedUserResponse {

    /**
     * Connection ID
     */
    private Long connectionId;

    /**
     * Connected User Details
     */
    private Long userId;

    private String fullName;

    private String email;

    private String profilePhoto;

    private String headline;

    private String city;

    private String role;

    /**
     * Mutual Connections Count
     */
    private Integer mutualConnections;

    /**
     * Common Skills
     */
    private List<String> skills;

    /**
     * Connection Timeline
     */
    private LocalDateTime connectedSince;

    /**
     * Last Activity (Future Feature)
     */
    private LocalDateTime lastInteractionAt;

    /**
     * Online Status (Future Feature)
     */
    private Boolean online;
}