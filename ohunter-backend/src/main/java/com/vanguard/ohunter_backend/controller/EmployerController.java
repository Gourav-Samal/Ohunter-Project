package com.vanguard.ohunter_backend.controller;

import com.vanguard.ohunter_backend.dto.request.ApplicationStatusRequest;
import com.vanguard.ohunter_backend.dto.response.ApplicationCountResponse;
import com.vanguard.ohunter_backend.dto.response.ApplicationStatusResponse;
import com.vanguard.ohunter_backend.dto.response.EmployerApplicationResponse;
import com.vanguard.ohunter_backend.dto.response.EmployerDashboardResponse;
import com.vanguard.ohunter_backend.dto.response.EmployerJobResponse;
import com.vanguard.ohunter_backend.dto.response.RecentApplicationResponse;
import com.vanguard.ohunter_backend.service.EmployerService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/employer")
@RequiredArgsConstructor
@PreAuthorize("hasRole('EMPLOYER')")
public class EmployerController {

    private final EmployerService employerService;

    /**
     * Employer Dashboard
     */
    @GetMapping("/{employerId}/dashboard")
    public ResponseEntity<EmployerDashboardResponse> getDashboard(
            @PathVariable Long employerId) {

        return ResponseEntity.ok(
                employerService.getDashboard(employerId)
        );
    }

    /**
     * All Employer Jobs
     */
    @GetMapping("/{employerId}/jobs")
    public ResponseEntity<List<EmployerJobResponse>> getEmployerJobs(
            @PathVariable Long employerId) {

        return ResponseEntity.ok(
                employerService.getEmployerJobs(employerId)
        );
    }

    /**
     * Single Job
     */
    @GetMapping("/{employerId}/jobs/{jobId}")
    public ResponseEntity<EmployerJobResponse> getJobById(
            @PathVariable Long employerId,
            @PathVariable Long jobId) {

        return ResponseEntity.ok(
                employerService.getJobById(employerId, jobId)
        );
    }

    /**
     * All Applicants of Job
     */
    @GetMapping("/{employerId}/jobs/{jobId}/applications")
    public ResponseEntity<List<EmployerApplicationResponse>> getApplications(
            @PathVariable Long employerId,
            @PathVariable Long jobId) {

        return ResponseEntity.ok(
                employerService.getApplications(employerId, jobId)
        );
    }

    /**
     * Application Count
     */
    @GetMapping("/{employerId}/jobs/{jobId}/applications/count")
    public ResponseEntity<ApplicationCountResponse> getApplicationCount(
            @PathVariable Long employerId,
            @PathVariable Long jobId) {

        return ResponseEntity.ok(
                employerService.getApplicationCount(employerId, jobId)
        );
    }

    /**
     * Recent Applications
     */
    @GetMapping("/{employerId}/applications/recent")
    public ResponseEntity<List<RecentApplicationResponse>> getRecentApplications(
            @PathVariable Long employerId) {

        return ResponseEntity.ok(
                employerService.getRecentApplications(employerId)
        );
    }

    /**
     * Application Status Summary
     */
    @GetMapping("/{employerId}/jobs/{jobId}/applications/status")
    public ResponseEntity<ApplicationStatusResponse> getApplicationStatus(
            @PathVariable Long employerId,
            @PathVariable Long jobId) {

        return ResponseEntity.ok(
                employerService.getApplicationStatus(employerId, jobId)
        );
    }

    /**
     * Update Application Status
     */
    @PutMapping("/applications/{applicationId}/status")
    public ResponseEntity<EmployerApplicationResponse> updateApplicationStatus(
            @RequestParam Long employerId,
            @PathVariable Long applicationId,
            @RequestBody ApplicationStatusRequest request) {

        return ResponseEntity.ok(
                employerService.updateApplicationStatus(
                        employerId,
                        applicationId,
                        request
                )
        );
    }

}