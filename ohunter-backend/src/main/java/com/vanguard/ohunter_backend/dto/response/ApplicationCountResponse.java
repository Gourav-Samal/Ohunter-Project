package com.vanguard.ohunter_backend.dto.response;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ApplicationCountResponse {

    private Long jobId;

    private Long totalApplications;

}