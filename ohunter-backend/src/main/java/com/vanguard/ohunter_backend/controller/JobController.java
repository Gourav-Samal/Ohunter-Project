package com.vanguard.ohunter_backend.controller;

import com.vanguard.ohunter_backend.dto.request.JobRequest;
import com.vanguard.ohunter_backend.dto.response.JobResponse;
import com.vanguard.ohunter_backend.service.JobService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/jobs")
@RequiredArgsConstructor
public class JobController {

    private final JobService jobService;

    @GetMapping
    public ResponseEntity<List<JobResponse>> getAllJobs() {
        return ResponseEntity.ok(jobService.getAllJobs());
    }

    @GetMapping("/search")
    public ResponseEntity<List<JobResponse>> searchJobs(
            @RequestParam String keyword) {
        return ResponseEntity.ok(jobService.searchJobs(keyword));
    }

    @GetMapping("/location")
    public ResponseEntity<List<JobResponse>> getByLocation(
            @RequestParam String city) {
        return ResponseEntity.ok(jobService.getJobsByLocation(city));
    }

    @GetMapping("/fresher")
    public ResponseEntity<List<JobResponse>> getFresherJobs() {
        return ResponseEntity.ok(jobService.getFresherJobs());
    }

    @GetMapping("/{id}")
    public ResponseEntity<JobResponse> getJob(
            @PathVariable Long id) {
        return ResponseEntity.ok(jobService.getJobById(id));
    }

    @GetMapping("/employer/{employerId}")
    public ResponseEntity<List<JobResponse>> getEmployerJobs(
            @PathVariable Long employerId) {
        return ResponseEntity.ok(jobService.getJobsByEmployer(employerId));
    }

    @PostMapping
    @PreAuthorize("hasRole('EMPLOYER')")
    public ResponseEntity<JobResponse> createJob(
            @RequestBody JobRequest request,
            @RequestParam(required = false) Long employerId) {

        return ResponseEntity.ok(
                jobService.createJob(request, employerId)
        );
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('EMPLOYER')")
    public ResponseEntity<JobResponse> updateJob(
            @PathVariable Long id,
            @RequestBody JobRequest request) {

        return ResponseEntity.ok(
                jobService.updateJob(id, request)
        );
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('EMPLOYER') or hasRole('ADMIN')")
    public ResponseEntity<String> deleteJob(
            @PathVariable Long id) {

        jobService.deleteJob(id);
        return ResponseEntity.ok("Job deleted successfully!");
    }
}