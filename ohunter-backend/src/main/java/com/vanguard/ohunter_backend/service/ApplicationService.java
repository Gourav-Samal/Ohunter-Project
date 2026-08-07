package com.vanguard.ohunter_backend.service;

import com.vanguard.ohunter_backend.enums.ApplicationStatus;
import com.vanguard.ohunter_backend.model.*;
import com.vanguard.ohunter_backend.repository.*;
import com.vanguard.ohunter_backend.dto.request.NotificationRequest;
import com.vanguard.ohunter_backend.enums.NotificationType;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ApplicationService {

    private final ApplicationRepository applicationRepository;
    private final JobRepository jobRepository;
    private final UserRepository userRepository;
    private final NotificationService notificationService;
    private final JavaMailSender mailSender;

    // Student applies for a job
    public Application applyForJob(Long userId, Long jobId, String coverLetter) {

        // Check if already applied
        Application existingApplication = applicationRepository
                .findByUserIdAndJobId(userId, jobId)
                .orElse(null);

        if (existingApplication != null) {

            if (existingApplication.getStatus() == ApplicationStatus.WITHDRAWN) {

                existingApplication.setStatus(ApplicationStatus.APPLIED);
                existingApplication.setCoverLetter(coverLetter);

                User user = userRepository.findById(userId)
                        .orElseThrow(() -> new RuntimeException("User not found!"));

                existingApplication.setResumeUrl(user.getResumeUrl());

                return applicationRepository.save(existingApplication);
            }

            throw new RuntimeException("You have already applied for this job!");
        }

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found!"));

        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new RuntimeException("Job not found!"));

        Application application = Application.builder()
                .user(user)
                .job(job)
                .coverLetter(coverLetter)
                .resumeUrl(user.getResumeUrl())
                .build();

        return applicationRepository.save(application);
    }

    // Get all applications of a student
    public List<Application> getMyApplications(Long userId) {
        return applicationRepository.findByUserId(userId);
    }

    // Get all applicants for a job (Employer view)
    public List<Application> getApplicantsForJob(Long jobId) {
        return applicationRepository.findByJobId(jobId);
    }

    // Update application status (Employer updates)
    public Application updateStatus(Long applicationId, ApplicationStatus status) {

        Application app = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new RuntimeException("Application not found!"));

        app.setStatus(status);

        Application savedApplication = applicationRepository.save(app);

        String title = "";
        String message = "";

        switch (status) {

            case SHORTLISTED:
                title = "Congratulations!";
                message = "Your application for "
                        + app.getJob().getTitle()
                        + " has been shortlisted.";
                break;

            case REJECTED:
                title = "Application Update";
                message = "Your application for "
                        + app.getJob().getTitle()
                        + " was not selected.";
                break;

            case OFFERED:
                title = "Offer Received";
                message = "Congratulations! You have received an offer for "
                        + app.getJob().getTitle() + ".";
                break;

            case INTERVIEW_SCHEDULED:
                title = "Interview Scheduled";
                message = "Your interview has been scheduled for "
                        + app.getJob().getTitle() + ".";
                break;

            default:
                title = "Application Updated";
                message = "Your application status has changed to "
                        + status.name();
        }

        NotificationRequest notification = NotificationRequest.builder()
                .receiverId(app.getUser().getId())
                .senderId(app.getJob().getEmployer().getId())
                .title(title)
                .message(message)
                .type(
                        status == ApplicationStatus.SHORTLISTED
                                ? NotificationType.APPLICATION_SHORTLISTED
                                : status == ApplicationStatus.REJECTED
                                  ? NotificationType.APPLICATION_REJECTED
                                  : status == ApplicationStatus.INTERVIEW_SCHEDULED
                                    ? NotificationType.INTERVIEW_SCHEDULED
                                    : NotificationType.SYSTEM
                )
                .referenceId(app.getId())
                .build();

        notificationService.createNotification(notification);

        SimpleMailMessage email = new SimpleMailMessage();

        email.setTo(app.getUser().getEmail());
        email.setSubject(title);
        email.setText(message);

        mailSender.send(email);

        return savedApplication;
    }

    // Withdraw application (Student cancels)
    public void withdrawApplication(Long userId, Long jobId) {
        Application app = applicationRepository.findByUserIdAndJobId(userId, jobId)
                .orElseThrow(() -> new RuntimeException("Application not found!"));
        app.setStatus(ApplicationStatus.WITHDRAWN);
        applicationRepository.save(app);
    }

}
