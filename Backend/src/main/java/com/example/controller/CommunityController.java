package com.example.controller;

import com.example.model.CommunityPost;
import com.example.model.CommunityReply;
import com.example.service.CommunityService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/community")
@CrossOrigin(origins = "*", allowedHeaders = "*")
public class CommunityController {
    
    @Autowired
    private CommunityService communityService;
    
    // ============ POST ENDPOINTS ============
    
    /**
     * Create a new post
     * POST /api/community/posts
     */
    @PostMapping(value = "/posts", consumes = "application/json", produces = "application/json")
    public ResponseEntity<?> createPost(@RequestBody CommunityPost post) {
        try {
            CommunityPost created = communityService.createPost(post);
            return ResponseEntity.status(HttpStatus.CREATED).body(created);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Error creating post: " + e.getMessage());
        }
    }
    
    /**
     * Get all posts
     * GET /api/community/posts
     */
    @GetMapping("/posts")
    public ResponseEntity<List<CommunityPost>> getAllPosts() {
        try {
            List<CommunityPost> posts = communityService.getAllPosts();
            return ResponseEntity.ok(posts);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }
    
    /**
     * Get specific post by ID
     * GET /api/community/posts/{postId}
     */
    @GetMapping("/posts/{postId}")
    public ResponseEntity<?> getPost(@PathVariable Long postId) {
        try {
            Optional<CommunityPost> post = communityService.getPostById(postId);
            return post.isPresent() 
                ? ResponseEntity.ok(post.get())
                : ResponseEntity.status(HttpStatus.NOT_FOUND).body("Post not found");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error: " + e.getMessage());
        }
    }
    
    /**
     * Delete a post
     * DELETE /api/community/posts/{postId}
     */
    @DeleteMapping("/posts/{postId}")
    public ResponseEntity<?> deletePost(@PathVariable Long postId) {
        try {
            communityService.deletePost(postId);
            return ResponseEntity.ok("Post deleted successfully");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Error deleting post: " + e.getMessage());
        }
    }
    
    // ============ LIKE POST ENDPOINTS ============
    
    /**
     * Like a post
     * PUT /api/community/posts/{postId}/like?email=user@example.com
     */
    @PutMapping("/posts/{postId}/like")
    public ResponseEntity<?> likePost(@PathVariable Long postId, @RequestParam String email) {
        try {
            CommunityPost post = communityService.likePost(postId, email);
            return post != null 
                ? ResponseEntity.ok(post)
                : ResponseEntity.status(HttpStatus.NOT_FOUND).body("Post not found");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Error: " + e.getMessage());
        }
    }
    
    /**
     * Unlike a post
     * PUT /api/community/posts/{postId}/unlike?email=user@example.com
     */
    @PutMapping("/posts/{postId}/unlike")
    public ResponseEntity<?> unlikePost(@PathVariable Long postId, @RequestParam String email) {
        try {
            CommunityPost post = communityService.unlikePost(postId, email);
            return post != null 
                ? ResponseEntity.ok(post)
                : ResponseEntity.status(HttpStatus.NOT_FOUND).body("Post not found");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Error: " + e.getMessage());
        }
    }
    
    // ============ REPLY ENDPOINTS ============
    
    /**
     * Add reply to post
     * POST /api/community/posts/{postId}/replies
     */
    @PostMapping(value = "/posts/{postId}/replies", consumes = "application/json", produces = "application/json")
    public ResponseEntity<?> addReply(@PathVariable Long postId, @RequestBody CommunityReply reply) {
        try {
            // Initialize empty collections if null
            if (reply.getNestedReplies() == null) {
                reply.setNestedReplies(new ArrayList<>());
            }
            if (reply.getLikedByEmails() == null) {
                reply.setLikedByEmails(new ArrayList<>());
            }
            if (reply.getLikes() == null) {
                reply.setLikes(0);
            }
            // Set default authorRole if not provided
            if (reply.getAuthorRole() == null || reply.getAuthorRole().isEmpty()) {
                reply.setAuthorRole("FARMER");
            }
            
            System.out.println("📝 REPLY REQUEST: postId=" + postId + ", author=" + reply.getAuthorName() + ", content=" + reply.getContent());
            CommunityReply created = communityService.addReplyToPost(postId, reply);
            return created != null
                ? ResponseEntity.status(HttpStatus.CREATED).body(created)
                : ResponseEntity.status(HttpStatus.NOT_FOUND).body("Post not found");
        } catch (Exception e) {
            e.printStackTrace();
            System.out.println("❌ REPLY ERROR: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Error: " + e.getMessage());
        }
    }
    
    /**
     * Add nested reply to a reply
     * POST /api/community/posts/{postId}/replies/{parentReplyId}/nested
     */
    @PostMapping(value = "/posts/{postId}/replies/{parentReplyId}/nested", consumes = "application/json", produces = "application/json")
    public ResponseEntity<?> addNestedReply(@PathVariable Long postId, @PathVariable Long parentReplyId, @RequestBody CommunityReply reply) {
        try {
            // Initialize empty collections if null
            if (reply.getNestedReplies() == null) {
                reply.setNestedReplies(new ArrayList<>());
            }
            if (reply.getLikedByEmails() == null) {
                reply.setLikedByEmails(new ArrayList<>());
            }
            if (reply.getLikes() == null) {
                reply.setLikes(0);
            }
            // Set default authorRole if not provided
            if (reply.getAuthorRole() == null || reply.getAuthorRole().isEmpty()) {
                reply.setAuthorRole("FARMER");
            }
            
            CommunityReply created = communityService.addNestedReply(postId, parentReplyId, reply);
            return created != null
                ? ResponseEntity.status(HttpStatus.CREATED).body(created)
                : ResponseEntity.status(HttpStatus.NOT_FOUND).body("Post or parent reply not found");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Error: " + e.getMessage());
        }
    }
    
    /**
     * Delete a reply
     * DELETE /api/community/replies/{replyId}
     */
    @DeleteMapping("/replies/{replyId}")
    public ResponseEntity<?> deleteReply(@PathVariable Long replyId) {
        try {
            communityService.deleteReply(replyId);
            return ResponseEntity.ok("Reply deleted successfully");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Error: " + e.getMessage());
        }
    }
    
    // ============ LIKE REPLY ENDPOINTS ============
    
    /**
     * Like a reply
     * PUT /api/community/replies/{replyId}/like?email=user@example.com
     */
    @PutMapping("/replies/{replyId}/like")
    public ResponseEntity<?> likeReply(@PathVariable Long replyId, @RequestParam String email) {
        try {
            CommunityReply reply = communityService.likeReply(replyId, email);
            return reply != null
                ? ResponseEntity.ok(reply)
                : ResponseEntity.status(HttpStatus.NOT_FOUND).body("Reply not found");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Error: " + e.getMessage());
        }
    }
    
    /**
     * Unlike a reply
     * PUT /api/community/replies/{replyId}/unlike?email=user@example.com
     */
    @PutMapping("/replies/{replyId}/unlike")
    public ResponseEntity<?> unlikeReply(@PathVariable Long replyId, @RequestParam String email) {
        try {
            CommunityReply reply = communityService.unlikeReply(replyId, email);
            return reply != null
                ? ResponseEntity.ok(reply)
                : ResponseEntity.status(HttpStatus.NOT_FOUND).body("Reply not found");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Error: " + e.getMessage());
        }
    }
}
