package com.vanguard.ohunter_backend.repository;

import com.vanguard.ohunter_backend.model.Project;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProjectRepository extends JpaRepository<Project, Long> {

    List<Project> findByUserId(Long userId);

    void deleteByUser_Id(Long id);
}