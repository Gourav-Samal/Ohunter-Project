package com.vanguard.ohunter_backend.service.Impl;

import com.vanguard.ohunter_backend.dto.mapper.NotificationMapper;
import com.vanguard.ohunter_backend.dto.request.NotificationRequest;
import com.vanguard.ohunter_backend.dto.response.NotificationCountResponse;
import com.vanguard.ohunter_backend.dto.response.NotificationResponse;
import com.vanguard.ohunter_backend.exception.ResourceNotFoundException;
import com.vanguard.ohunter_backend.model.Notification;
import com.vanguard.ohunter_backend.model.User;
import com.vanguard.ohunter_backend.repository.NotificationRepository;
import com.vanguard.ohunter_backend.repository.UserRepository;
import com.vanguard.ohunter_backend.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class NotificationServiceImpl implements NotificationService {

    private final NotificationRepository notificationRepository;
    private final UserRepository userRepository;
    private final NotificationMapper notificationMapper;

    /**
     * Returns currently logged-in user.
     */
    private User getCurrentUser() {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        String email = authentication.getName();

        return userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));
    }
    @Override
    public NotificationResponse createNotification(NotificationRequest request) {

        User receiver = userRepository.findById(request.getReceiverId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Receiver not found"));

        User sender = null;

        if (request.getSenderId() != null) {
            sender = userRepository.findById(request.getSenderId())
                    .orElseThrow(() ->
                            new ResourceNotFoundException("Sender not found"));
        }

        Notification notification = Notification.builder()
                .receiver(receiver)
                .sender(sender)
                .title(request.getTitle())
                .message(request.getMessage())
                .type(request.getType())
                .referenceId(request.getReferenceId())
                .isRead(false)
                .build();

        notification = notificationRepository.save(notification);

        return notificationMapper.toResponse(notification);
    }
    @Override
    public List<NotificationResponse> getMyNotifications() {

        User user = getCurrentUser();

        return notificationRepository
                .findByReceiverOrderByCreatedAtDesc(user)
                .stream()
                .map(notificationMapper::toResponse)
                .collect(Collectors.toList());
    }
    // getUnreadCount()
    @Override
    public NotificationCountResponse getUnreadCount() {

        User user = getCurrentUser();

        long count = notificationRepository.countByReceiverAndIsReadFalse(user);

        return NotificationCountResponse.builder()
                .unreadCount(count)
                .build();
    }
    // markAsRead()
    @Override
    public void markAsRead(Long notificationId) {

        User currentUser = getCurrentUser();

        Notification notification = notificationRepository.findById(notificationId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Notification not found"));

        // Security Check
        if (!notification.getReceiver().getId().equals(currentUser.getId())) {
            throw new ResourceNotFoundException("Notification not found");
        }

        notification.setIsRead(true);

        notificationRepository.save(notification);
    }
    // markAllAsRead()
    @Override
    public void markAllAsRead() {

        User currentUser = getCurrentUser();

        List<Notification> notifications =
                notificationRepository.findByReceiverAndIsReadFalseOrderByCreatedAtDesc(currentUser);

        for (Notification notification : notifications) {
            notification.setIsRead(true);
        }

        notificationRepository.saveAll(notifications);
    }
    // deleteNotification()
    @Override
    public void deleteNotification(Long notificationId) {

        User currentUser = getCurrentUser();

        Notification notification = notificationRepository.findById(notificationId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Notification not found"));

        // Security Check
        if (!notification.getReceiver().getId().equals(currentUser.getId())) {
            throw new ResourceNotFoundException("Notification not found");
        }

        notificationRepository.delete(notification);
    }
}