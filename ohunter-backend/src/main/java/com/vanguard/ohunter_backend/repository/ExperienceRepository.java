package com.vanguard.ohunter_backend.repository;

import com.vanguard.ohunter_backend.model.Experience;
import com.vanguard.ohunter_backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ExperienceRepository extends JpaRepository<Experience, Long> {

    /**
     * Get all experiences of a user
     */
    List<Experience> findByUser(User user);

    /**
     * Get all experiences by user id
     */
    List<Experience> findByUserId(Long userId);

    /**
     * Find one experience by id and user
     */
    Optional<Experience> findByIdAndUser(Long id, User user);

    /**
     * Delete one experience by id and user id
     */
    void deleteByIdAndUserId(Long id, Long userId);

    void deleteByUser_Id(Long id);
}