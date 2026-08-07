package com.vanguard.ohunter_backend.dto.response;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class EmployerStatisticsResponse {

    private Long totalViews;

    private Long totalApplications;

    private Long shortlisted;

    private Long rejected;

    private Long hired;

}