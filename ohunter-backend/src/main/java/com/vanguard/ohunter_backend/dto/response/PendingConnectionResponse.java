package com.vanguard.ohunter_backend.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PendingConnectionResponse {

    /**
     * Connection Request ID
     */
    private Long connectionId;

    /**
     * User who sent the request
     */
    private Long senderId;
    private String senderName;
    private String senderEmail;
    private String senderProfilePhoto;

    /**
     * Request Message
     */
    private String requestMessage;

    /**
     * When the request was sent
     */
    private LocalDateTime requestedAt;

    /**
     * Whether the logged-in user has already viewed this request
     * (Future feature)
     */
    private Boolean viewed;
}