package com.vanguard.ohunter_backend.repository;

import com.vanguard.ohunter_backend.model.Notification;
import com.vanguard.ohunter_backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface NotificationRepository extends JpaRepository<Notification, Long> {

    // Get all notifications of a user (latest first)
    List<Notification> findByReceiverOrderByCreatedAtDesc(User receiver);

    // Count unread notifications
    long countByReceiverAndIsReadFalse(User receiver);

    // Get only unread notifications
    List<Notification> findByReceiverAndIsReadFalseOrderByCreatedAtDesc(User receiver);

    // Delete all notifications of a user (optional)
    void deleteByReceiver(User receiver);
}