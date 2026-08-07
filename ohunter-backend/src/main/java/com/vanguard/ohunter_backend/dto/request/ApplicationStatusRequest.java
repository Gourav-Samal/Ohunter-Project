package com.vanguard.ohunter_backend.dto.request;

import com.vanguard.ohunter_backend.enums.ApplicationStatus;
import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ApplicationStatusRequest {

    private ApplicationStatus status;

}