package com.vanguard.ohunter_backend.repository;

import com.vanguard.ohunter_backend.model.Certification;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CertificationRepository extends JpaRepository<Certification, Long> {

    List<Certification> findByUserId(Long userId);

    void deleteByUser_Id(Long id);
}