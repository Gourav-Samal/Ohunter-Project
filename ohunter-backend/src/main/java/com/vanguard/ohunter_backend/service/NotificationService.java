package com.vanguard.ohunter_backend.service;

import com.vanguard.ohunter_backend.dto.request.NotificationRequest;
import com.vanguard.ohunter_backend.dto.response.NotificationCountResponse;
import com.vanguard.ohunter_backend.dto.response.NotificationResponse;

import java.util.List;

public interface NotificationService {

    // Create a notification
    NotificationResponse createNotification(NotificationRequest request);

    // Get all notifications of the logged-in user
    List<NotificationResponse> getMyNotifications();

    // Get unread notification count
    NotificationCountResponse getUnreadCount();

    // Mark a notification as read
    void markAsRead(Long notificationId);

    // Mark all notifications as read
    void markAllAsRead();

    // Delete a notification
    void deleteNotification(Long notificationId);
}