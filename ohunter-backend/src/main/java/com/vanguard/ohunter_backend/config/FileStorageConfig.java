package com.vanguard.ohunter_backend.config;

import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

@Configuration
public class FileStorageConfig {

    @Value("${app.upload.dir:uploads}")
    private String uploadDirectory;

    @Value("${app.upload.resume-dir:resumes}")
    private String resumeDirectory;

    @Value("${app.upload.profile-photo-dir:profile-photos}")
    private String profilePhotoDirectory;

    @Value("${app.upload.banner-dir:banners}")
    private String bannerDirectory;

    private Path resumeUploadPath;
    private Path profilePhotoUploadPath;
    private Path bannerUploadPath;

    @PostConstruct
    public void init() throws IOException {

        resumeUploadPath = Paths.get(uploadDirectory, resumeDirectory);

        profilePhotoUploadPath = Paths.get(
                uploadDirectory,
                profilePhotoDirectory
        );

        bannerUploadPath = Paths.get(
                uploadDirectory,
                bannerDirectory
        );

        Files.createDirectories(resumeUploadPath);
        Files.createDirectories(profilePhotoUploadPath);
        Files.createDirectories(bannerUploadPath);

    }

    public Path getResumeUploadPath() {
        return resumeUploadPath;
    }

    public Path getProfilePhotoUploadPath() {
        return profilePhotoUploadPath;
    }

    public Path getBannerUploadPath() {
        return bannerUploadPath;
    }

    public String getUploadDirectory() {
        return uploadDirectory;
    }

    public String getResumeDirectory() {
        return resumeDirectory;
    }

    public String getProfilePhotoDirectory() {
        return profilePhotoDirectory;
    }

    public String getBannerDirectory() {
        return bannerDirectory;
    }

}