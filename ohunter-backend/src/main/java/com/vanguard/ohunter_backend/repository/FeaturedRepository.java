package com.vanguard.ohunter_backend.repository;

import com.vanguard.ohunter_backend.model.Featured;
import com.vanguard.ohunter_backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface FeaturedRepository extends JpaRepository<Featured, Long> {

    /**
     * Get all featured items of a user
     */
    List<Featured> findByUser(User user);

    /**
     * Get all featured items by user id
     */
    List<Featured> findByUser_Id(Long userId);

    /**
     * Get only active featured items
     */
    List<Featured> findByUser_IdAndActiveTrue(Long userId);

    /**
     * Find featured item by id and user
     */
    Optional<Featured> findByIdAndUser_Id(Long featuredId, Long userId);

    /**
     * Check ownership
     */
    boolean existsByIdAndUser_Id(Long featuredId, Long userId);

}