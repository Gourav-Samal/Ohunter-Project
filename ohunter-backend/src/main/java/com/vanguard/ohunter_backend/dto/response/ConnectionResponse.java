package com.vanguard.ohunter_backend.dto.response;

import com.vanguard.ohunter_backend.enums.ConnectionStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ConnectionResponse {

    private Long id;

    // Sender Information
    private Long senderId;
    private String senderName;
    private String senderEmail;
    private String senderProfilePhoto;

    // Receiver Information
    private Long receiverId;
    private String receiverName;
    private String receiverEmail;
    private String receiverProfilePhoto;

    // Connection Details
    private ConnectionStatus status;

    private String requestMessage;

    private Boolean active;

    // Timeline
    private LocalDateTime requestedAt;

    private LocalDateTime acceptedAt;

    private LocalDateTime rejectedAt;

    private LocalDateTime cancelledAt;

    private LocalDateTime blockedAt;

    private LocalDateTime disconnectedAt;

    private LocalDateTime lastInteractionAt;
}