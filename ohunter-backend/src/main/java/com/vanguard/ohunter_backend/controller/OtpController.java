package com.vanguard.ohunter_backend.controller;

import com.vanguard.ohunter_backend.dto.request.OtpSendRequest;
import com.vanguard.ohunter_backend.dto.request.OtpVerifyRequest;
import com.vanguard.ohunter_backend.dto.response.OtpSendResponse;
import com.vanguard.ohunter_backend.dto.response.OtpVerifyResponse;
import com.vanguard.ohunter_backend.service.OtpVerificationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/otp")
@RequiredArgsConstructor
public class OtpController {
    private final OtpVerificationService otpVerificationService;

    @PostMapping("/send")
    public ResponseEntity<OtpSendResponse> sendOtp(@Valid @RequestBody OtpSendRequest request) {
        return ResponseEntity.ok(otpVerificationService.sendOtp(request));
    }

    @PostMapping("/verify")
    public ResponseEntity<OtpVerifyResponse> verifyOtp(@Valid @RequestBody OtpVerifyRequest request) {
        return ResponseEntity.ok(otpVerificationService.verifyOtp(request));
    }
}
