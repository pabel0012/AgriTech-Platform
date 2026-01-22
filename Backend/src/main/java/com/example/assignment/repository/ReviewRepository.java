package com.example.assignment.repository;

import com.example.assignment.model.Review;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ReviewRepository extends JpaRepository<Review, Long> {
    Page<Review> findAllByOrderByCreatedAtDesc(Pageable pageable);
    Page<Review> findByReviewerTypeOrderByCreatedAtDesc(String reviewerType, Pageable pageable);
    Page<Review> findByReviewerEmailOrderByCreatedAtDesc(String reviewerEmail, Pageable pageable);
    long countByIsVerified(Boolean isVerified);
}
