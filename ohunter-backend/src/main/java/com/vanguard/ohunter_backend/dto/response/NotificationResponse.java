package com.vanguard.ohunter_backend.dto.response;

import com.vanguard.ohunter_backend.enums.NotificationType;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class NotificationResponse {

    private Long id;

    private Long receiverId;

    private Long senderId;

    private String senderName;

    private String senderProfilePhoto;

    private String title;

    private String message;

    private NotificationType type;

    private Long referenceId;

    private Boolean isRead;

    private LocalDateTime createdAt;
}