package com.vanguard.ohunter_backend.repository;

import com.vanguard.ohunter_backend.model.Education;
import com.vanguard.ohunter_backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface EducationRepository extends JpaRepository<Education, Long> {

    /**
     * Get all education records of a user
     */
    List<Education> findByUserId(Long userId);

    /**
     * Get education by id
     */
    Optional<Education> findById(Long id);

    /**
     * Get all education records of a user
     */
    List<Education> findByUser(User user);

    void deleteByUser_Id(Long id);
}