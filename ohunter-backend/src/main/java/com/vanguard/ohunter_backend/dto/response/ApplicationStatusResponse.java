package com.vanguard.ohunter_backend.dto.response;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ApplicationStatusResponse {

    private Long applied;

    private Long shortlisted;

    private Long interviewScheduled;

    private Long offered;

    private Long rejected;

    private Long withdrawn;

}