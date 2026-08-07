package com.vanguard.ohunter_backend.controller;

import com.vanguard.ohunter_backend.model.Application;
import com.vanguard.ohunter_backend.model.Company;
import com.vanguard.ohunter_backend.model.Job;
import com.vanguard.ohunter_backend.model.User;
import com.vanguard.ohunter_backend.repository.*;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;
import com.vanguard.ohunter_backend.service.JobService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.vanguard.ohunter_backend.dto.response.JobResponse;

import java.util.HashMap;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {

    private final UserRepository userRepository;
    private final JobService jobService;
    private final ApplicationRepository applicationRepository;
    private final EmailVerificationTokenRepository emailVerificationTokenRepository;
    private final JobRepository jobRepository;
    private final CompanyRepository companyRepository;
    private final ExperienceRepository experienceRepository;
    private final EducationRepository educationRepository;
    private final SkillsRepository skillsRepository;
    private final ProjectRepository projectRepository;
    private final LanguageRepository languageRepository;
    private final CertificationRepository certificationRepository;
    private final ProfileRepository profileRepository;

    @GetMapping("/users")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<User>> listUsers() {
        return ResponseEntity.ok(userRepository.findAll());
    }

    @GetMapping("/jobs")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<JobResponse>> listJobs() {
        return ResponseEntity.ok(jobService.getAllJobs());
    }

    @GetMapping("/applications")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<Application>> listApplications() {
        return ResponseEntity.ok(applicationRepository.findAll());
    }

    @GetMapping("/dashboard")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Map<String, Object>> dashboard() {
        Map<String, Object> m = new HashMap<>();
        m.put("users", userRepository.count());
        m.put("jobs", jobService.getAllJobs().size());
        m.put("applications", applicationRepository.count());
        return ResponseEntity.ok(m);
    }

    @PutMapping("/users/{id}/ban")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<String> banUser(@PathVariable Long id) {

        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));


        if (user.isBanned()) {
            return ResponseEntity.badRequest()
                    .body("User is already banned");
        }
        user.setBanned(true);
        userRepository.save(user);

        return ResponseEntity.ok("User banned successfully");
    }

    @PutMapping("/users/{id}/unban")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<String> unbanUser(@PathVariable Long id) {

        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setBanned(false);

        userRepository.save(user);

        return ResponseEntity.ok("User unbanned successfully");
    }

    @DeleteMapping("/users/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @Transactional
    public ResponseEntity<String> deleteUser(@PathVariable Long id) {

        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Delete child records first
        emailVerificationTokenRepository.deleteByUser_Id(id);
        applicationRepository.deleteByUserId(id);

        experienceRepository.deleteByUser_Id(id);
        educationRepository.deleteByUser_Id(id);
        skillsRepository.deleteByUser_Id(id);
        projectRepository.deleteByUser_Id(id);
        languageRepository.deleteByUser_Id(id);
        certificationRepository.deleteByUser_Id(id);

        profileRepository.deleteByUser_Id(id);

        // Delete employer data
        List<Job> employerJobs = jobRepository.findByEmployerId(id);
        if (!employerJobs.isEmpty()) {
            jobRepository.deleteAll(employerJobs);
        }

        List<Company> employerCompanies = companyRepository.findByEmployerId(id);
        if (!employerCompanies.isEmpty()) {
            companyRepository.deleteAll(employerCompanies);
        }

        // Finally delete user
        userRepository.delete(user);

        return ResponseEntity.ok("User deleted successfully");
    }

}
