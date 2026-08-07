package com.vanguard.ohunter_backend.repository;

import com.vanguard.ohunter_backend.enums.ConnectionStatus;
import com.vanguard.ohunter_backend.model.Connection;
import com.vanguard.ohunter_backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ConnectionRepository extends JpaRepository<Connection, Long> {

    // ==========================
    // Basic Find Methods
    // ==========================

    Optional<Connection> findBySenderAndReceiver(User sender, User receiver);

    Optional<Connection> findByReceiverAndSender(User receiver, User sender);

    Optional<Connection> findBySenderAndReceiverOrReceiverAndSender(
            User sender,
            User receiver,
            User receiver2,
            User sender2
    );

    // ==========================
    // Exists
    // ==========================

    boolean existsBySenderAndReceiver(User sender, User receiver);

    boolean existsByReceiverAndSender(User receiver, User sender);

    // ==========================
    // Find by User
    // ==========================

    List<Connection> findBySender(User sender);

    List<Connection> findByReceiver(User receiver);

    // ==========================
    // Find by Status
    // ==========================

    List<Connection> findBySenderAndStatus(User sender, ConnectionStatus status);

    List<Connection> findByReceiverAndStatus(User receiver, ConnectionStatus status);

    List<Connection> findBySenderAndStatusAndActiveTrue(
            User sender,
            ConnectionStatus status
    );

    List<Connection> findByReceiverAndStatusAndActiveTrue(
            User receiver,
            ConnectionStatus status
    );

    List<Connection> findByStatusAndActiveTrue(ConnectionStatus status);

    // ==========================
    // Count
    // ==========================

    long countBySenderAndStatus(
            User sender,
            ConnectionStatus status
    );

    long countByReceiverAndStatus(
            User receiver,
            ConnectionStatus status
    );

    long countBySenderAndStatusOrReceiverAndStatus(
            User sender,
            ConnectionStatus senderStatus,
            User receiver,
            ConnectionStatus receiverStatus
    );

}