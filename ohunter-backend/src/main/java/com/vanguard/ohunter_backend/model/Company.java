package com.vanguard.ohunter_backend.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "companies")
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Company {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    private String industry;       // IT, Finance, Healthcare etc.

    private String website;

    private String logoUrl;

    private String description;

    private String city;
    private String bannerUrl;

    private String headquarters;

    private String companySize;

    private Integer foundedYear;

    private String email;

    private String phone;

    private String linkedinUrl;

    private String twitterUrl;

    private String facebookUrl;

    private String instagramUrl;

    private String country;

    private Integer employeeCount;

    private String companyType;

    @Builder.Default
    private boolean isVerified = false;

    @ManyToOne
    @JoinColumn(name = "employer_id")
    @JsonIgnoreProperties({"password", "applications"})
    private User employer;

    @OneToMany(mappedBy = "company", cascade = CascadeType.ALL)
    @JsonIgnore
    private List<Job> jobs;

    private LocalDateTime createdAt;

    @PrePersist
    public void prePersist() {
        createdAt = LocalDateTime.now();
    }
    @Column(length = 3000)
    private String about;

}

