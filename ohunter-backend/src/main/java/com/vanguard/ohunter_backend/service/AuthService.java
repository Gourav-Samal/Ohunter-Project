package com.vanguard.ohunter_backend.service;
import com.vanguard.ohunter_backend.dto.request.LoginRequest;
import org.springframework.stereotype.Repository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.transaction.annotation.Transactional;
import com.vanguard.ohunter_backend.dto.request.RegisterRequest;
import com.vanguard.ohunter_backend.dto.response.AuthResponse;
import com.vanguard.ohunter_backend.dto.response.EmailVerificationResponse;
import com.vanguard.ohunter_backend.exception.EmailVerificationException;
import com.vanguard.ohunter_backend.exception.DuplicateEmailException;
import com.vanguard.ohunter_backend.exception.InvalidCredentialsException;
import com.vanguard.ohunter_backend.exception.ResourceNotFoundException;
import com.vanguard.ohunter_backend.model.EmailVerificationToken;
import com.vanguard.ohunter_backend.model.User;
import com.vanguard.ohunter_backend.repository.EmailVerificationTokenRepository;
import com.vanguard.ohunter_backend.repository.UserRepository;
import com.vanguard.ohunter_backend.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import com.vanguard.ohunter_backend.dto.request.ResetPasswordRequest;
import com.vanguard.ohunter_backend.model.PasswordResetToken;
import com.vanguard.ohunter_backend.repository.PasswordResetTokenRepository;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import java.time.LocalDateTime;
import java.util.UUID;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
@RequiredArgsConstructor

public class AuthService {
    private final UserRepository userRepository;
    private final EmailVerificationTokenRepository emailVerificationTokenRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    private final OtpVerificationService otpVerificationService;
    private final PasswordResetTokenRepository passwordResetTokenRepository;
    private final JavaMailSender mailSender;
    private final ProfileService profileService;

    @Value("${app.verification.base-url:http://localhost:8080/api/auth/verify-email?token=}")
    private String verificationBaseUrl;

    @Value("${app.reset-password.base-url:http://localhost:5173/reset-password?token=}")
    private String resetPasswordBaseUrl;

    // Register new user
    public AuthResponse register(RegisterRequest request) {

        // Check duplicate email
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new DuplicateEmailException("Email already registered!");
        }

        boolean emailVerified = Boolean.TRUE.equals(request.getEmailVerified())
                && otpVerificationService.consumeVerifiedEmail(request.getEmail());

        // Build and save user
        User user = User.builder()
                .fullName(request.getFullName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .phone(request.getPhone())
                .city(request.getCity())
                .skills(request.getSkills())
                .experienceYears(request.getExperienceYears())
                .role(request.getRole())
                .isActive(emailVerified)
                .isVerified(emailVerified)
                .emailVerified(emailVerified)
                .phoneVerified(Boolean.TRUE.equals(request.getPhoneVerified()))
                .build();

        user = userRepository.save(user);
        // Automatically create profile
        profileService.createProfile(user);

        String verificationLink = null;

        if (!emailVerified) {
            emailVerificationTokenRepository.deleteByUser_Id(user.getId());

            String verificationToken = UUID.randomUUID().toString();
            EmailVerificationToken token = EmailVerificationToken.builder()
                    .token(verificationToken)
                    .user(user)
                    .expiresAt(LocalDateTime.now().plusHours(24))
                    .build();
            emailVerificationTokenRepository.save(token);

            verificationLink = verificationBaseUrl + verificationToken;
        }

        return new AuthResponse(
                user.getId(),
                user.getFullName(),
                user.getEmail(),
                null,
                user.getRole().name(),
                emailVerified,
                verificationLink,
                emailVerified
                        ? "Registration successful! Your account is active and ready to login."
                        : "Registration successful! Please verify your email to activate your account."
        );
    }

    public EmailVerificationResponse verifyEmail(String tokenValue) {
        EmailVerificationToken token = emailVerificationTokenRepository.findByToken(tokenValue)
                .orElseThrow(() -> new EmailVerificationException("Invalid verification token."));

        if (token.getExpiresAt().isBefore(LocalDateTime.now())) {
            emailVerificationTokenRepository.delete(token);
            throw new EmailVerificationException("Verification token expired. Please register again.");
        }

        User user = token.getUser();
        if (user.isActive()) {
            emailVerificationTokenRepository.delete(token);
            return new EmailVerificationResponse(true, "Email already verified.");
        }

        user.setActive(true);
        user.setVerified(true);
        user.setEmailVerified(true);
        userRepository.save(user);
        emailVerificationTokenRepository.delete(token);

        return new EmailVerificationResponse(true, "Email verified successfully. You can now login.");
    }

    // Login user
    public AuthResponse login(LoginRequest request) {

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new ResourceNotFoundException("User not found!"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new InvalidCredentialsException("Invalid password!");
        }

        if (user.isBanned()) {
            throw new InvalidCredentialsException("Your account has been banned.");
        }

        if (!user.isActive()) {
            throw new EmailVerificationException("Please verify your email before logging in.");
        }

        String token = jwtUtil.generateToken(user.getEmail());

        return new AuthResponse(
                user.getId(),
                user.getFullName(),
                user.getEmail(),
                token,
                user.getRole().name(),
                true,
                null,
                "Login successful!"
        );
    }
    // Forget password for the user
    public String forgotPassword(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        passwordResetTokenRepository.deleteByUser_Id(user.getId());
        passwordResetTokenRepository.flush();
        String token = UUID.randomUUID().toString();

        PasswordResetToken resetToken = PasswordResetToken.builder()
                .token(token)
                .user(user)
                .expiresAt(LocalDateTime.now().plusMinutes(30))
                .build();

        passwordResetTokenRepository.save(resetToken);

        String resetLink = resetPasswordBaseUrl + token;

        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(user.getEmail());
        message.setSubject("OHunter Password Reset");
        message.setText(
                "Click this link to reset your OHunter password:\n\n"
                        + resetLink
                        + "\n\nThis link expires in 30 minutes."
        );

        mailSender.send(message);

        return "Password reset email sent.";
    }

    public String resetPassword(ResetPasswordRequest request) {
        PasswordResetToken token = passwordResetTokenRepository.findByToken(request.getToken())
                .orElseThrow(() -> new ResourceNotFoundException("Invalid token"));

        if (token.getExpiresAt().isBefore(LocalDateTime.now())) {
            passwordResetTokenRepository.delete(token);
            throw new ResourceNotFoundException("Reset token expired. Please request a new password reset link.");
        }

        User user = token.getUser();
        user.setPassword(passwordEncoder.encode(request.getNewPassword()));

        userRepository.save(user);
        passwordResetTokenRepository.delete(token);

        return "Password reset successful.";
    }
}
