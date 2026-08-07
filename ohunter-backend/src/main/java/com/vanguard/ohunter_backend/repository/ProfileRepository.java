package com.vanguard.ohunter_backend.repository;

import com.vanguard.ohunter_backend.model.Profile;
import com.vanguard.ohunter_backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ProfileRepository extends JpaRepository<Profile, Long> {

    Optional<Profile> findByUser(User user);

    Optional<Profile> findByUser_Id(Long userId);

    Optional<Profile> findByCustomProfileUrl(String customProfileUrl);

    boolean existsByCustomProfileUrl(String customProfileUrl);

    void deleteByUser_Id(Long id);
}