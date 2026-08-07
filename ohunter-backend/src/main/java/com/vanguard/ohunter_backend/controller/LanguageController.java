package com.vanguard.ohunter_backend.controller;

import com.vanguard.ohunter_backend.dto.request.LanguageRequest;
import com.vanguard.ohunter_backend.dto.response.LanguageResponse;
import com.vanguard.ohunter_backend.service.LanguageService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/languages")
@RequiredArgsConstructor
public class LanguageController {

    private final LanguageService languageService;

    @PostMapping("/{userId}")
    @ResponseStatus(HttpStatus.CREATED)
    public LanguageResponse createLanguage(
            @PathVariable Long userId,
            @Valid @RequestBody LanguageRequest request) {

        return languageService.createLanguage(userId, request);

    }

    @GetMapping("/{userId}")
    public List<LanguageResponse> getLanguages(
            @PathVariable Long userId) {

        return languageService.getLanguages(userId);

    }

    @PutMapping("/{languageId}")
    public LanguageResponse updateLanguage(
            @PathVariable Long languageId,
            @Valid @RequestBody LanguageRequest request) {

        return languageService.updateLanguage(languageId, request);

    }

    @DeleteMapping("/{languageId}")
    public String deleteLanguage(
            @PathVariable Long languageId) {

        languageService.deleteLanguage(languageId);

        return "Language deleted successfully.";

    }

}