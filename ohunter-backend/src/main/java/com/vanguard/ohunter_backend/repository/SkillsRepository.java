package com.vanguard.ohunter_backend.repository;

import com.vanguard.ohunter_backend.model.Skills;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SkillsRepository extends JpaRepository<Skills, Long> {

    /**
     * Get all skills of a user
     */
    List<Skills> findByUserId(Long userId);

    void deleteByUser_Id(Long id);
}