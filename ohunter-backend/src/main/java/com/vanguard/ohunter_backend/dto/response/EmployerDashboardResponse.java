package com.vanguard.ohunter_backend.dto.response;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class EmployerDashboardResponse {

    private Long totalJobs;

    private Long activeJobs;

    private Long closedJobs;

    private Long totalApplications;

    private Long todayApplications;

}