package com.vanguard.ohunter_backend.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class LanguageRequest {

    @NotBlank
    private String languageName;

    @NotBlank
    private String proficiency;

}