package com.vanguard.ohunter_backend.dto.response;

import lombok.*;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class EmployerJobResponse {

    private Long jobId;

    private String title;

    private String companyName;

    private String location;

    private String employmentType;

    private String experienceLevel;

    private Double salary;

    private Boolean active;

    private LocalDateTime postedAt;

    private Long applicationCount;

}