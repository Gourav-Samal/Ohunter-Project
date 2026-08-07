package com.vanguard.ohunter_backend.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "profiles")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
public class Profile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // One User -> One Profile
    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    @JsonIgnoreProperties({
            "password",
            "applications",
            "postedJobs",
            "company",
            "profile"
    })
    private User user;

    @Column(length = 255)
    private String headline;

    @Column(columnDefinition = "TEXT")
    private String about;

    private String profilePhotoUrl;

    private String bannerPhotoUrl;

    @Column(name = "resume_url")
    private String resumeUrl;

    private String website;

    private String githubUrl;

    private String linkedinUrl;

    private String portfolioUrl;

    @Column(unique = true)
    private String customProfileUrl;

    private String phone;

    private String city;

    private String country;

    private String industry;

    private String currentPosition;

    @Builder.Default
    private Integer profileCompletion = 0;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;

    @PrePersist
    public void prePersist() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();

        if (profileCompletion == null) {
            profileCompletion = 0;
        }
    }

    @PreUpdate
    public void preUpdate() {
        updatedAt = LocalDateTime.now();
    }
}