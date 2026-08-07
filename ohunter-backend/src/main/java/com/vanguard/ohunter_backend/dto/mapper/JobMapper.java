package com.vanguard.ohunter_backend.dto.mapper;

import com.vanguard.ohunter_backend.dto.request.JobRequest;
import com.vanguard.ohunter_backend.dto.response.JobResponse;
import com.vanguard.ohunter_backend.model.Job;

public final class JobMapper {

    private JobMapper() {
    }

    public static JobResponse toResponse(Job job) {

        if (job == null) {
            return null;
        }

        return JobResponse.builder()
                .id(job.getId())
                .title(job.getTitle())
                .description(job.getDescription())
                .location(job.getLocation())
                .jobType(job.getJobType())
                .category(job.getCategory())
                .employmentLevel(job.getEmploymentLevel())
                .minSalary(job.getMinSalary())
                .maxSalary(job.getMaxSalary())
                .requiredSkills(job.getRequiredSkills())
                .minExperience(job.getMinExperience())
                .maxExperience(job.getMaxExperience())
                .qualification(job.getQualification())
                .openings(job.getOpenings())
                .deadline(job.getDeadline())
                .active(job.isActive())
                .remote(job.isRemote())
                .featured(job.isFeatured())
                .salaryVisible(job.isSalaryVisible())
                .views(job.getViews())
                .companyId(job.getCompany() != null ? job.getCompany().getId() : null)
                .companyName(job.getCompany() != null ? job.getCompany().getName() : null)
                .employerId(job.getEmployer() != null ? job.getEmployer().getId() : null)
                .employerName(job.getEmployer() != null ? job.getEmployer().getFullName() : null)
                .createdAt(job.getCreatedAt())
                .updatedAt(job.getUpdatedAt())
                .build();
    }

    public static void updateEntity(Job job, JobRequest request) {

        job.setTitle(request.getTitle());
        job.setDescription(request.getDescription());
        job.setLocation(request.getLocation());
        job.setJobType(request.getJobType());
        job.setCategory(request.getCategory());
        job.setEmploymentLevel(request.getEmploymentLevel());
        job.setMinSalary(request.getMinSalary());
        job.setMaxSalary(request.getMaxSalary());
        job.setRequiredSkills(request.getRequiredSkills());
        job.setMinExperience(request.getMinExperience());
        job.setMaxExperience(request.getMaxExperience());
        job.setQualification(request.getQualification());
        job.setOpenings(request.getOpenings());
        job.setDeadline(request.getDeadline());

        if (request.getActive() != null) {
            job.setActive(request.getActive());
        }

        if (request.getRemote() != null) {
            job.setRemote(request.getRemote());
        }

        if (request.getFeatured() != null) {
            job.setFeatured(request.getFeatured());
        }

        if (request.getSalaryVisible() != null) {
            job.setSalaryVisible(request.getSalaryVisible());
        }
    }
}