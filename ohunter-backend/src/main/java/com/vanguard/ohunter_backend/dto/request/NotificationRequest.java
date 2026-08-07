package com.vanguard.ohunter_backend.dto.request;

import com.vanguard.ohunter_backend.enums.NotificationType;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class NotificationRequest {

    private Long receiverId;

    private Long senderId;

    private String title;

    private String message;

    private NotificationType type;

    private Long referenceId;
}