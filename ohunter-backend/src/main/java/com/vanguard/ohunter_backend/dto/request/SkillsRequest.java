package com.vanguard.ohunter_backend.dto.request;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class SkillsRequest {

    @NotBlank(message = "Skill name is required")
    private String skillName;

    @NotBlank(message = "Proficiency is required")
    private String proficiency;

    @NotNull(message = "Years of experience is required")
    @Min(value = 0, message = "Years of experience cannot be negative")
    private Integer yearsOfExperience;

}