package com.vanguard.ohunter_backend.service;

import com.vanguard.ohunter_backend.dto.request.OtpSendRequest;
import com.vanguard.ohunter_backend.dto.request.OtpVerifyRequest;
import com.vanguard.ohunter_backend.dto.response.OtpSendResponse;
import com.vanguard.ohunter_backend.dto.response.OtpVerifyResponse;
import com.vanguard.ohunter_backend.enums.OtpChannel;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.MailException;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.time.LocalDateTime;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;

@Service
@RequiredArgsConstructor
public class OtpVerificationService {
    private static final Logger log = LoggerFactory.getLogger(OtpVerificationService.class);
    private static final int OTP_LENGTH = 6;
    private static final int RESEND_AFTER_SECONDS = 60;
    private static final Duration OTP_TTL = Duration.ofMinutes(5);

    private final JavaMailSender mailSender;
    private final Map<String, OtpEntry> otpStore = new ConcurrentHashMap<>();
    private final Set<String> verifiedContacts = ConcurrentHashMap.newKeySet();

    @Value("${app.mail.from:${spring.mail.username:ohunter@example.com}}")
    private String fromAddress;

    public OtpSendResponse sendOtp(OtpSendRequest request) {
        OtpChannel channel = parseChannel(request.getChannel());
        String normalizedValue = normalizeValue(channel, request.getValue());
        String otp = generateOtp();
        OtpEntry entry = new OtpEntry(otp, maskedValue(channel, request.getValue()), LocalDateTime.now().plus(OTP_TTL));

        otpStore.put(buildKey(channel, normalizedValue), entry);
        // Attempt to send the OTP by email. If sending fails, throw so caller knows.
        try {
            sendOtpEmail(channel, request.getValue(), otp);
        } catch (IllegalStateException ex) {
            // Bubble up as-is so frontend shows the error
            throw ex;
        }

        return new OtpSendResponse(
                "OTP sent successfully.",
                entry.maskedValue,
                RESEND_AFTER_SECONDS
        );
    }

    public OtpVerifyResponse verifyOtp(OtpVerifyRequest request) {
        OtpChannel channel = parseChannel(request.getChannel());
        String normalizedValue = normalizeValue(channel, request.getValue());
        String key = buildKey(channel, normalizedValue);
        OtpEntry entry = otpStore.get(key);

        if (entry == null) {
            throw new IllegalArgumentException("OTP not found. Please request a new code.");
        }

        if (entry.expiresAt.isBefore(LocalDateTime.now())) {
            otpStore.remove(key);
            throw new IllegalArgumentException("OTP expired. Please resend and try again.");
        }

        if (!entry.otp.equals(request.getOtp().trim())) {
            throw new IllegalArgumentException("Invalid OTP. Please try again.");
        }

        otpStore.remove(key);
        verifiedContacts.add(key);

        return new OtpVerifyResponse(true, "OTP verified successfully.", entry.maskedValue);
    }

    public boolean consumeVerifiedEmail(String email) {
        String normalizedValue = normalizeValue(OtpChannel.EMAIL, email);
        return verifiedContacts.remove(buildKey(OtpChannel.EMAIL, normalizedValue));
    }

    private OtpChannel parseChannel(String channel) {
        try {
            return OtpChannel.valueOf(channel.trim().toUpperCase(Locale.ROOT));
        } catch (Exception ex) {
            throw new IllegalArgumentException("Unsupported verification channel.");
        }
    }

    private String buildKey(OtpChannel channel, String value) {
        return channel.name() + ":" + value;
    }

    private String normalizeValue(OtpChannel channel, String value) {
        String trimmed = value == null ? "" : value.trim();
        if (channel == OtpChannel.EMAIL) {
            return trimmed.toLowerCase(Locale.ROOT);
        }
        return trimmed.replaceAll("\\D", "");
    }

    private String maskedValue(OtpChannel channel, String value) {
        String trimmed = value == null ? "" : value.trim();
        if (channel == OtpChannel.EMAIL) {
            int atIndex = trimmed.indexOf('@');
            if (atIndex <= 1) {
                return "***" + (atIndex >= 0 ? trimmed.substring(atIndex) : "");
            }

            String localPart = trimmed.substring(0, atIndex);
            String domain = trimmed.substring(atIndex);
            return localPart.charAt(0) + "***" + domain;
        }

        String digits = trimmed.replaceAll("\\D", "");
        String lastFour = digits.length() <= 4 ? digits : digits.substring(digits.length() - 4);
        return "****" + lastFour;
    }

    private String generateOtp() {
        int max = (int) Math.pow(10, OTP_LENGTH);
        int value = (int) (Math.random() * max);
        return String.format("%0" + OTP_LENGTH + "d", value);
    }

    private void sendOtpEmail(OtpChannel channel, String value, String otp) {
        if (channel != OtpChannel.EMAIL) {
            return;
        }

        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, false, "UTF-8");
            helper.setFrom(fromAddress);
            helper.setTo(value.trim());
            helper.setSubject("OHunter verification code");
            helper.setText(buildEmailBody(otp), false);
            mailSender.send(message);
        } catch (MailException | MessagingException ex) {

            ex.printStackTrace();

            log.error("Failed to send OTP email", ex);

            throw new IllegalStateException(
                    "OTP delivery failed.",
                    ex
            );
        }
    }

    private String buildEmailBody(String otp) {
        return "Your OHunter verification code is: " + otp + "\n\n"
                + "This code expires in 5 minutes.\n"
                + "If you did not request this, you can ignore this email.";
    }

    private static class OtpEntry {
        private final String otp;
        private final String maskedValue;
        private final LocalDateTime expiresAt;

        private OtpEntry(String otp, String maskedValue, LocalDateTime expiresAt) {
            this.otp = otp;
            this.maskedValue = maskedValue;
            this.expiresAt = expiresAt;
        }
    }
}
