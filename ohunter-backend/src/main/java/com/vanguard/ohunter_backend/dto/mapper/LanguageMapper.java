package com.vanguard.ohunter_backend.dto.mapper;

import com.vanguard.ohunter_backend.dto.response.LanguageResponse;
import com.vanguard.ohunter_backend.model.Language;

public final class LanguageMapper {

    private LanguageMapper() {
    }

    public static LanguageResponse toResponse(Language language) {

        if (language == null) {
            return null;
        }

        return LanguageResponse.builder()
                .id(language.getId())
                .userId(language.getUser().getId())
                .languageName(language.getLanguageName())
                .proficiency(language.getProficiency())
                .createdAt(language.getCreatedAt())
                .updatedAt(language.getUpdatedAt())
                .build();
    }
}