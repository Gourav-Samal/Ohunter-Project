package com.vanguard.ohunter_backend.service;

import com.vanguard.ohunter_backend.dto.request.LanguageRequest;
import com.vanguard.ohunter_backend.dto.response.LanguageResponse;
import com.vanguard.ohunter_backend.exception.ResourceNotFoundException;
import com.vanguard.ohunter_backend.model.Language;
import com.vanguard.ohunter_backend.model.User;
import com.vanguard.ohunter_backend.repository.LanguageRepository;
import com.vanguard.ohunter_backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class LanguageService {

    private final LanguageRepository languageRepository;

    private final UserRepository userRepository;

    public LanguageResponse createLanguage(Long userId,
                                           LanguageRequest request) {

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found."));

        Language language = Language.builder()
                .user(user)
                .languageName(request.getLanguageName())
                .proficiency(request.getProficiency())
                .build();

        return map(languageRepository.save(language));
    }

    public List<LanguageResponse> getLanguages(Long userId) {

        return languageRepository.findByUserId(userId)
                .stream()
                .map(this::map)
                .toList();

    }

    public LanguageResponse updateLanguage(Long languageId,
                                           LanguageRequest request) {

        Language language = languageRepository.findById(languageId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Language not found."));

        language.setLanguageName(request.getLanguageName());
        language.setProficiency(request.getProficiency());

        return map(languageRepository.save(language));
    }

    public void deleteLanguage(Long languageId) {

        Language language = languageRepository.findById(languageId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Language not found."));

        languageRepository.delete(language);

    }

    private LanguageResponse map(Language language) {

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