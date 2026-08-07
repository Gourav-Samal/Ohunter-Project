package com.vanguard.ohunter_backend.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class OtpVerifyRequest {
    @NotBlank(message = "Channel is required")
    private String channel;

    @NotBlank(message = "Value is required")
    private String value;

    @NotBlank(message = "OTP is required")
    private String otp;
}
