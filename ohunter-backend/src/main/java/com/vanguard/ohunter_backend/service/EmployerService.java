package com.vanguard.ohunter_backend.service;

import com.vanguard.ohunter_backend.dto.request.ApplicationStatusRequest;
import com.vanguard.ohunter_backend.dto.response.ApplicationCountResponse;
import com.vanguard.ohunter_backend.dto.response.ApplicationStatusResponse;
import com.vanguard.ohunter_backend.dto.response.EmployerApplicationResponse;
import com.vanguard.ohunter_backend.dto.response.EmployerDashboardResponse;
import com.vanguard.ohunter_backend.dto.response.EmployerJobResponse;
import com.vanguard.ohunter_backend.dto.response.RecentApplicationResponse;
import com.vanguard.ohunter_backend.enums.ApplicationStatus;
import com.vanguard.ohunter_backend.exception.ResourceNotFoundException;
import com.vanguard.ohunter_backend.model.Application;
import com.vanguard.ohunter_backend.model.Job;
import com.vanguard.ohunter_backend.model.User;
import com.vanguard.ohunter_backend.repository.ApplicationRepository;
import com.vanguard.ohunter_backend.repository.JobRepository;
import com.vanguard.ohunter_backend.repository.ProfileRepository;
import com.vanguard.ohunter_backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class EmployerService {

    private final JobRepository jobRepository;
    private final ApplicationRepository applicationRepository;
    private final UserRepository userRepository;
    private final ProfileRepository profileRepository;

    /**
     * Employer Dashboard
     */
    public EmployerDashboardResponse getDashboard(Long employerId) {

        userRepository.findById(employerId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Employer not found."));

        long totalJobs =
                jobRepository.countByEmployerId(employerId);

        long activeJobs =
                jobRepository.countByEmployerIdAndIsActiveTrue(employerId);

        long closedJobs =
                jobRepository.countByEmployerIdAndIsActiveFalse(employerId);

        long totalApplications =
                applicationRepository.countByJobEmployerId(employerId);

        LocalDateTime today =
                LocalDate.now().atStartOfDay();

        long todayApplications =
                applicationRepository.countByJobEmployerIdAndAppliedAtAfter(
                        employerId,
                        today
                );

        return EmployerDashboardResponse.builder()
                .totalJobs(totalJobs)
                .activeJobs(activeJobs)
                .closedJobs(closedJobs)
                .totalApplications(totalApplications)
                .todayApplications(todayApplications)
                .build();
    }

    /**
     * Get All Jobs Posted By Employer
     */
    public List<EmployerJobResponse> getEmployerJobs(Long employerId) {

        userRepository.findById(employerId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Employer not found."));

        List<Job> jobs =
                jobRepository.findAllByEmployerIdOrderByCreatedAtDesc(
                        employerId
                );

        List<EmployerJobResponse> response =
                new ArrayList<>();

        for (Job job : jobs) {

            long applicationCount =
                    applicationRepository.countByJobId(job.getId());

            response.add(

                    EmployerJobResponse.builder()

                            .jobId(job.getId())

                            .title(job.getTitle())

                            .companyName(
                                    job.getCompany() != null
                                            ? job.getCompany().getName()
                                            : null
                            )

                            .location(job.getLocation())

                            .employmentType(
                                    job.getJobType().name()
                            )

                            .experienceLevel(
                                    job.getMinExperience()
                                            + " - "
                                            + job.getMaxExperience()
                                            + " Years"
                            )

                            .salary(job.getMaxSalary())

                            .active(job.isActive())

                            .postedAt(job.getCreatedAt())

                            .applicationCount(applicationCount)

                            .build()

            );

        }

        return response;
    }
    /**
     * Get Single Job Details
     */
    public EmployerJobResponse getJobById(
            Long employerId,
            Long jobId) {

        Job job = jobRepository.findById(jobId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Job not found."));

        if (!job.getEmployer().getId().equals(employerId)) {
            throw new ResourceNotFoundException(
                    "This job does not belong to the employer."
            );
        }

        long applicationCount =
                applicationRepository.countByJobId(jobId);

        return EmployerJobResponse.builder()

                .jobId(job.getId())

                .title(job.getTitle())

                .companyName(
                        job.getCompany() != null
                                ? job.getCompany().getName()
                                : null
                )

                .location(job.getLocation())

                .employmentType(
                        job.getJobType().name()
                )

                .experienceLevel(
                        job.getMinExperience()
                                + " - "
                                + job.getMaxExperience()
                                + " Years"
                )

                .salary(job.getMaxSalary())

                .active(job.isActive())

                .postedAt(job.getCreatedAt())

                .applicationCount(applicationCount)

                .build();
    }

    /**
     * Get All Applications For a Particular Job
     */
    public List<EmployerApplicationResponse> getApplications(
            Long employerId,
            Long jobId) {

        Job job = jobRepository.findById(jobId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Job not found."));

        if (!job.getEmployer().getId().equals(employerId)) {
            throw new ResourceNotFoundException(
                    "This job does not belong to the employer."
            );
        }

        List<Application> applications =
                applicationRepository.findByJobId(jobId);

        List<EmployerApplicationResponse> response =
                new ArrayList<>();

        for (Application application : applications) {

            User applicant = application.getUser();

            response.add(

                    EmployerApplicationResponse.builder()

                            .applicationId(application.getId())

                            .applicantId(applicant.getId())

                            .fullName(applicant.getFullName())

                            .email(applicant.getEmail())

                            .phone(applicant.getPhone())

                            .city(applicant.getCity())

                            .resumeUrl(application.getResumeUrl())

                            .profilePhotoUrl(
                                    applicant.getProfile() != null
                                            ? applicant.getProfile().getProfilePhotoUrl()
                                            : null
                            )

                            .headline(
                                    applicant.getProfile() != null
                                            ? applicant.getProfile().getHeadline()
                                            : null
                            )

                            .status(
                                    application.getStatus().name()
                            )

                            .appliedAt(
                                    application.getAppliedAt()
                            )

                            .build()

            );

        }

        return response;
    }

    /**
     * Get Total Application Count Of a Job
     */
    public ApplicationCountResponse getApplicationCount(
            Long employerId,
            Long jobId) {

        Job job = jobRepository.findById(jobId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Job not found."));

        if (!job.getEmployer().getId().equals(employerId)) {
            throw new ResourceNotFoundException(
                    "This job does not belong to the employer."
            );
        }

        long totalApplications =
                applicationRepository.countByJobId(jobId);

        return ApplicationCountResponse.builder()

                .jobId(jobId)

                .totalApplications(totalApplications)

                .build();
    }
    /**
     * Get Recent Applications
     */
    public List<RecentApplicationResponse> getRecentApplications(
            Long employerId) {

        userRepository.findById(employerId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Employer not found."));

        List<Application> applications =
                applicationRepository
                        .findTop10ByJobEmployerIdOrderByAppliedAtDesc(
                                employerId
                        );

        List<RecentApplicationResponse> response =
                new ArrayList<>();

        for (Application application : applications) {

            User applicant = application.getUser();

            response.add(

                    RecentApplicationResponse.builder()

                            .applicationId(application.getId())

                            .applicantId(applicant.getId())

                            .fullName(applicant.getFullName())

                            .profilePhotoUrl(
                                    applicant.getProfile() != null
                                            ? applicant.getProfile().getProfilePhotoUrl()
                                            : null
                            )

                            .status(application.getStatus().name())

                            .appliedAt(application.getAppliedAt())

                            .build()

            );

        }

        return response;
    }

    /**
     * Get Application Status Summary
     */
    public ApplicationStatusResponse getApplicationStatus(
            Long employerId,
            Long jobId) {

        Job job = jobRepository.findById(jobId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Job not found."));

        if (!job.getEmployer().getId().equals(employerId)) {

            throw new ResourceNotFoundException(
                    "This job does not belong to the employer."
            );

        }

        return ApplicationStatusResponse.builder()

                .applied(
                        applicationRepository.countByJobIdAndStatus(
                                jobId,
                                ApplicationStatus.APPLIED
                        )
                )

                .shortlisted(
                        applicationRepository.countByJobIdAndStatus(
                                jobId,
                                ApplicationStatus.SHORTLISTED
                        )
                )

                .interviewScheduled(
                        applicationRepository.countByJobIdAndStatus(
                                jobId,
                                ApplicationStatus.INTERVIEW_SCHEDULED
                        )
                )

                .offered(
                        applicationRepository.countByJobIdAndStatus(
                                jobId,
                                ApplicationStatus.OFFERED
                        )
                )

                .rejected(
                        applicationRepository.countByJobIdAndStatus(
                                jobId,
                                ApplicationStatus.REJECTED
                        )
                )

                .withdrawn(
                        applicationRepository.countByJobIdAndStatus(
                                jobId,
                                ApplicationStatus.WITHDRAWN
                        )
                )

                .build();

    }

    /**
     * Update Application Status
     */
    public EmployerApplicationResponse updateApplicationStatus(
            Long employerId,
            Long applicationId,
            ApplicationStatusRequest request) {

        Application application =
                applicationRepository.findById(applicationId)
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "Application not found."
                                ));

        if (!application.getJob()
                .getEmployer()
                .getId()
                .equals(employerId)) {

            throw new ResourceNotFoundException(
                    "This application does not belong to the employer."
            );

        }

        application.setStatus(request.getStatus());

        Application savedApplication =
                applicationRepository.save(application);

        User applicant = savedApplication.getUser();

        return EmployerApplicationResponse.builder()

                .applicationId(savedApplication.getId())

                .applicantId(applicant.getId())

                .fullName(applicant.getFullName())

                .email(applicant.getEmail())

                .phone(applicant.getPhone())

                .city(applicant.getCity())

                .resumeUrl(savedApplication.getResumeUrl())

                .profilePhotoUrl(
                        applicant.getProfile() != null
                                ? applicant.getProfile().getProfilePhotoUrl()
                                : null
                )

                .headline(
                        applicant.getProfile() != null
                                ? applicant.getProfile().getHeadline()
                                : null
                )

                .status(savedApplication.getStatus().name())

                .appliedAt(savedApplication.getAppliedAt())

                .build();

    }

}