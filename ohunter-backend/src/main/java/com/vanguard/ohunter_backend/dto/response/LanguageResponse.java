package com.vanguard.ohunter_backend.dto.response;

import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class LanguageResponse {

    private Long id;

    private Long userId;

    private String languageName;

    private String proficiency;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;

}