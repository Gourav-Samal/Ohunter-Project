package com.vanguard.ohunter_backend.dto.response;

import com.vanguard.ohunter_backend.enums.role;
import lombok.*;

/**
 * Basic public information about a user.
 * Safe to expose on a public profile.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PublicUserResponse {

    private Long id;

    private String fullName;

    private String email;

    private String phone;

    private String city;

    private String profilePhotoUrl;

    private String resumeUrl;

    private Integer experienceYears;

    private role role;

    private boolean verified;
}