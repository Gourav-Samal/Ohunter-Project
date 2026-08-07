package com.vanguard.ohunter_backend.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OtpVerifyResponse {
    private boolean verified;
    private String message;
    private String maskedValue;
}
