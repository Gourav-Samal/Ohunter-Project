package com.vanguard.ohunter_backend.model;

import com.vanguard.ohunter_backend.enums.ConnectionStatus;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(
        name = "connections",
        uniqueConstraints = {
                @UniqueConstraint(columnNames = {"sender_id", "receiver_id"})
        }
)
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Connection {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /**
     * User who sent the connection request
     */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "sender_id", nullable = false)
    private User sender;

    /**
     * User who received the connection request
     */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "receiver_id", nullable = false)
    private User receiver;

    /**
     * Current connection status
     */
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    @Builder.Default
    private ConnectionStatus status = ConnectionStatus.PENDING;

    /**
     * Optional message while sending request
     */
    @Column(length = 250)
    private String requestMessage;

    /**
     * Private note (future use)
     */
    @Column(length = 500)
    private String privateNote;

    /**
     * User who accepted the request
     */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "accepted_by")
    private User acceptedBy;

    /**
     * Request creation time
     */
    @Column(nullable = false, updatable = false)
    private LocalDateTime requestedAt;

    /**
     * Accepted time
     */
    private LocalDateTime acceptedAt;

    /**
     * Rejected time
     */
    private LocalDateTime rejectedAt;

    /**
     * Cancelled time
     */
    private LocalDateTime cancelledAt;

    /**
     * Blocked time
     */
    private LocalDateTime blockedAt;

    /**
     * Connection removed time
     */
    private LocalDateTime disconnectedAt;

    /**
     * Last interaction time
     */
    private LocalDateTime lastInteractionAt;

    /**
     * Soft delete flag
     */
    @Builder.Default
    @Column(nullable = false)
    private Boolean active = true;

    @PrePersist
    public void prePersist() {
        requestedAt = LocalDateTime.now();
    }

    @PreUpdate
    public void preUpdate() {
        lastInteractionAt = LocalDateTime.now();
    }
}