package com.vanguard.ohunter_backend.repository;

import com.vanguard.ohunter_backend.model.Language;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface LanguageRepository extends JpaRepository<Language, Long> {

    List<Language> findByUserId(Long userId);

    void deleteByUser_Id(Long id);
}