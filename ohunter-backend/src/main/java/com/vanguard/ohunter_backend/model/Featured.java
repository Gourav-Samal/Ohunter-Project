package com.vanguard.ohunter_backend.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.vanguard.ohunter_backend.enums.FeaturedType;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "featured")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
public class Featured {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /**
     * Owner of this featured item
     */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    @JsonIgnoreProperties({
            "password",
            "applications",
            "postedJobs",
            "company",
            "profile"
    })
    private User user;

    /**
     * Title displayed on profile
     * Example:
     * - OHunter Job Portal
     * - Resume
     * - Java Certificate
     */
    @Column(nullable = false, length = 150)
    private String title;

    /**
     * Short description
     */
    @Column(columnDefinition = "TEXT")
    private String description;

    /**
     * Type of featured item
     */
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private FeaturedType type;

    /**
     * External URL
     *
     * Examples:
     * GitHub
     * Portfolio
     * LinkedIn
     */
    private String url;

    /**
     * Image or thumbnail URL
     */
    private String imageUrl;

    /**
     * Optional uploaded file URL
     *
     * Examples:
     * Resume
     * Certificate
     * PDF
     */
    private String fileUrl;

    /**
     * Controls ordering on profile
     */
    @Builder.Default
    private Integer displayOrder = 0;

    /**
     * Whether visible on profile
     */
    @Builder.Default
    private Boolean active = true;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;

    @PrePersist
    public void prePersist() {

        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();

        if (displayOrder == null) {
            displayOrder = 0;
        }

        if (active == null) {
            active = true;
        }
    }

    @PreUpdate
    public void preUpdate() {
        updatedAt = LocalDateTime.now();
    }
}