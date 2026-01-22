package com.example.assignment.controller;

import com.example.assignment.model.Review;
import com.example.assignment.model.ReviewReply;
import com.example.assignment.repository.ReviewRepository;
import com.example.assignment.repository.ReviewReplyRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/reviews")
@CrossOrigin(origins = "*")
public class ReviewController {

    @Autowired
    private ReviewRepository reviewRepository;

    @Autowired
    private ReviewReplyRepository reviewReplyRepository;

    // GET all reviews with pagination
    @GetMapping
    public ResponseEntity<Map<String, Object>> getAllReviews(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            Page<Review> reviewsPage = reviewRepository.findAllByOrderByCreatedAtDesc(pageable);
            
            Map<String, Object> response = new HashMap<>();
            response.put("content", reviewsPage.getContent());
            response.put("currentPage", reviewsPage.getNumber());
            response.put("totalItems", reviewsPage.getTotalElements());
            response.put("totalPages", reviewsPage.getTotalPages());
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    // GET review by ID with replies
    @GetMapping("/{id}")
    public ResponseEntity<Review> getReviewById(@PathVariable Long id) {
        try {
            Optional<Review> review = reviewRepository.findById(id);
            if (review.isPresent()) {
                Review r = review.get();
                // Fetch replies
                List<ReviewReply> replies = reviewReplyRepository.findByReviewIdOrderByCreatedAtAsc(id);
                r.setReplies(replies);
                return ResponseEntity.ok(r);
            }
            return ResponseEntity.notFound().build();
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    // GET reviews by type (farmer or expert)
    @GetMapping("/type/{reviewerType}")
    public ResponseEntity<Map<String, Object>> getReviewsByType(
            @PathVariable String reviewerType,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        try {
            Pageable pageable = PageRequest.of(page, size);
            Page<Review> reviewsPage = reviewRepository.findByReviewerTypeOrderByCreatedAtDesc(reviewerType, pageable);
            
            Map<String, Object> response = new HashMap<>();
            response.put("content", reviewsPage.getContent());
            response.put("currentPage", reviewsPage.getNumber());
            response.put("totalItems", reviewsPage.getTotalElements());
            response.put("totalPages", reviewsPage.getTotalPages());
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    // CREATE new review
    @PostMapping
    public ResponseEntity<Review> createReview(@RequestBody Review review) {
        try {
            // Validate input
            if (review.getReviewerName() == null || review.getReviewerName().isEmpty() ||
                review.getContent() == null || review.getContent().isEmpty() ||
                review.getRating() == null || review.getRating() < 1 || review.getRating() > 5) {
                return ResponseEntity.badRequest().build();
            }

            review.setCreatedAt(LocalDateTime.now());
            review.setUpdatedAt(LocalDateTime.now());
            review.setIsVerified(true); // Auto-verify for now

            Review savedReview = reviewRepository.save(review);
            return ResponseEntity.ok(savedReview);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    // UPDATE review
    @PutMapping("/{id}")
    public ResponseEntity<Review> updateReview(@PathVariable Long id, @RequestBody Review reviewDetails) {
        try {
            Optional<Review> review = reviewRepository.findById(id);
            if (review.isPresent()) {
                Review r = review.get();
                if (reviewDetails.getContent() != null) {
                    r.setContent(reviewDetails.getContent());
                }
                if (reviewDetails.getRating() != null) {
                    r.setRating(reviewDetails.getRating());
                }
                r.setUpdatedAt(LocalDateTime.now());
                
                Review updatedReview = reviewRepository.save(r);
                return ResponseEntity.ok(updatedReview);
            }
            return ResponseEntity.notFound().build();
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    // DELETE review
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteReview(@PathVariable Long id) {
        try {
            if (reviewRepository.existsById(id)) {
                reviewRepository.deleteById(id);
                return ResponseEntity.ok("{\"message\": \"Review deleted successfully\"}");
            }
            return ResponseEntity.notFound().build();
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    // ADD reply to review
    @PostMapping("/{id}/replies")
    public ResponseEntity<ReviewReply> addReply(@PathVariable Long id, @RequestBody ReviewReply reply) {
        try {
            Optional<Review> review = reviewRepository.findById(id);
            if (review.isPresent()) {
                if (reply.getExpertName() == null || reply.getExpertName().isEmpty() ||
                    reply.getContent() == null || reply.getContent().isEmpty()) {
                    return ResponseEntity.badRequest().build();
                }

                reply.setReview(review.get());
                reply.setCreatedAt(LocalDateTime.now());
                reply.setIsExpert(true);

                ReviewReply savedReply = reviewReplyRepository.save(reply);
                return ResponseEntity.ok(savedReply);
            }
            return ResponseEntity.notFound().build();
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    // GET stats
    @GetMapping("/stats/summary")
    public ResponseEntity<Map<String, Object>> getStats() {
        try {
            Map<String, Object> stats = new HashMap<>();
            stats.put("totalReviews", reviewRepository.count());
            stats.put("verifiedReviews", reviewRepository.countByIsVerified(true));
            stats.put("totalReplies", reviewReplyRepository.count());
            stats.put("averageRating", 4.5); // Can calculate from DB if needed
            
            return ResponseEntity.ok(stats);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
}
