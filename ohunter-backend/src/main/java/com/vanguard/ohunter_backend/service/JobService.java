package com.vanguard.ohunter_backend.service;

import com.vanguard.ohunter_backend.dto.mapper.JobMapper;
import com.vanguard.ohunter_backend.dto.request.JobRequest;
import com.vanguard.ohunter_backend.dto.response.JobResponse;
import com.vanguard.ohunter_backend.model.Company;
import com.vanguard.ohunter_backend.model.Job;
import com.vanguard.ohunter_backend.model.User;
import com.vanguard.ohunter_backend.repository.CompanyRepository;
import com.vanguard.ohunter_backend.repository.JobRepository;
import com.vanguard.ohunter_backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class JobService {

    private final CompanyRepository companyRepository;
    private final JobRepository jobRepository;
    private final UserRepository userRepository;

    public List<JobResponse> getAllJobs() {
        return jobRepository.findAllByIsActiveTrueOrderByCreatedAtDesc()
                .stream()
                .map(JobMapper::toResponse)
                .toList();
    }

    public List<JobResponse> getJobsByCategory(String category) {
        return jobRepository.findByCategoryAndIsActiveTrue(category)
                .stream()
                .map(JobMapper::toResponse)
                .toList();
    }

    public List<JobResponse> getJobsByEmploymentLevel(String level) {
        return jobRepository.findByEmploymentLevelAndIsActiveTrue(level)
                .stream()
                .map(JobMapper::toResponse)
                .toList();
    }

    public List<JobResponse> getRemoteJobs() {
        return jobRepository.findByRemoteTrueAndIsActiveTrue()
                .stream()
                .map(JobMapper::toResponse)
                .toList();
    }

    public List<JobResponse> getFeaturedJobs() {
        return jobRepository.findByFeaturedTrueAndIsActiveTrue()
                .stream()
                .map(JobMapper::toResponse)
                .toList();
    }

    public List<JobResponse> getPopularJobs() {
        return jobRepository.findTop10ByIsActiveTrueOrderByViewsDesc()
                .stream()
                .map(JobMapper::toResponse)
                .toList();
    }

    public List<JobResponse> searchJobs(String keyword) {
        return jobRepository.searchJobs(keyword)
                .stream()
                .map(JobMapper::toResponse)
                .toList();
    }

    public List<JobResponse> getJobsByLocation(String location) {
        return jobRepository.findByLocationContainingIgnoreCaseAndIsActiveTrue(location)
                .stream()
                .map(JobMapper::toResponse)
                .toList();
    }

    public JobResponse getJobById(Long id) {
        Job job = getJobEntity(id);

        Long currentViews = job.getViews();
        job.setViews((currentViews == null ? 0L : currentViews) + 1);
        jobRepository.save(job);

        return JobMapper.toResponse(job);
    }

    public List<JobResponse> getJobsByEmployer(Long employerId) {
        return jobRepository.findByEmployerIdAndIsActiveTrue(employerId)
                .stream()
                .map(JobMapper::toResponse)
                .toList();
    }

    public JobResponse createJob(JobRequest request, Long employerId) {

        Job job = new Job();

        JobMapper.updateEntity(job, request);

        User employer = null;

        if (employerId != null) {
            employer = userRepository.findById(employerId)
                    .orElseThrow(() -> new RuntimeException("Employer not found"));

            job.setEmployer(employer);
        }

        if (request.getCompanyId() != null) {
            Company company = companyRepository.findById(request.getCompanyId())
                    .orElseThrow(() -> new RuntimeException("Company not found"));

            job.setCompany(company);
        }

        Job savedJob = jobRepository.save(job);

        return JobMapper.toResponse(savedJob);
    }

    public JobResponse updateJob(Long id, JobRequest request) {

        Job job = getJobEntity(id);

        JobMapper.updateEntity(job, request);

        if (request.getCompanyId() != null) {
            Company company = companyRepository.findById(request.getCompanyId())
                    .orElseThrow(() -> new RuntimeException("Company not found"));

            job.setCompany(company);
        }

        Job updated = jobRepository.save(job);

        return JobMapper.toResponse(updated);
    }

    public void deleteJob(Long id) {

        Job job = getJobEntity(id);

        job.setActive(false);

        jobRepository.save(job);
    }

    public List<JobResponse> getFresherJobs() {
        return jobRepository.findByMinExperienceAndIsActiveTrue(0)
                .stream()
                .map(JobMapper::toResponse)
                .toList();
    }

    private Job getJobEntity(Long id) {
        return jobRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Job not found"));
    }
}