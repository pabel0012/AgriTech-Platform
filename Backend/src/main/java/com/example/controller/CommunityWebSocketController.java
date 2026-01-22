package com.example.controller;

import com.example.model.CommunityPost;
import com.example.model.CommunityReply;
import com.example.service.CommunityService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.stereotype.Controller;

@Controller
public class CommunityWebSocketController {
    
    @Autowired
    private CommunityService communityService;
    
    /**
     * Handle new post creation via WebSocket
     * Client sends to: /app/community/post
     * Broadcast to: /topic/community/posts
     */
    @MessageMapping("/community/post")
    @SendTo("/topic/community/posts")
    public CommunityPost broadcastNewPost(CommunityPost post) {
        System.out.println("📤 WebSocket: New post from " + post.getAuthorName());
        CommunityPost saved = communityService.createPost(post);
        return saved;
    }
    
    /**
     * Handle new reply creation via WebSocket
     * Client sends to: /app/community/reply/{postId}
     * Broadcast to: /topic/community/replies/{postId}
     */
    @MessageMapping("/community/reply/{postId}")
    @SendTo("/topic/community/replies/{postId}")
    public CommunityReply broadcastNewReply(CommunityReply reply) {
        System.out.println("📤 WebSocket: New reply from " + reply.getAuthorName());
        return reply;
    }
    
    /**
     * Handle like event via WebSocket
     * Client sends to: /app/community/like-post
     * Broadcast to: /topic/community/likes
     */
    @MessageMapping("/community/like-post")
    @SendTo("/topic/community/likes")
    public Object broadcastLike(LikeEvent event) {
        System.out.println("❤️ WebSocket: Like event - Post ID: " + event.getPostId() + ", User: " + event.getUserEmail());
        return event;
    }
    
    /**
     * Handle unlike event via WebSocket
     * Client sends to: /app/community/unlike-post
     * Broadcast to: /topic/community/likes
     */
    @MessageMapping("/community/unlike-post")
    @SendTo("/topic/community/likes")
    public Object broadcastUnlike(LikeEvent event) {
        System.out.println("🤍 WebSocket: Unlike event - Post ID: " + event.getPostId() + ", User: " + event.getUserEmail());
        return event;
    }
    
    // ============ Helper Classes ============
    
    public static class LikeEvent {
        private Long postId;
        private Long replyId;
        private String userEmail;
        private String type; // "post" or "reply"
        private String action; // "like" or "unlike"
        
        // Constructors
        public LikeEvent() {}
        
        public LikeEvent(Long postId, String userEmail, String type, String action) {
            this.postId = postId;
            this.userEmail = userEmail;
            this.type = type;
            this.action = action;
        }
        
        // Getters & Setters
        public Long getPostId() {
            return postId;
        }
        
        public void setPostId(Long postId) {
            this.postId = postId;
        }
        
        public Long getReplyId() {
            return replyId;
        }
        
        public void setReplyId(Long replyId) {
            this.replyId = replyId;
        }
        
        public String getUserEmail() {
            return userEmail;
        }
        
        public void setUserEmail(String userEmail) {
            this.userEmail = userEmail;
        }
        
        public String getType() {
            return type;
        }
        
        public void setType(String type) {
            this.type = type;
        }
        
        public String getAction() {
            return action;
        }
        
        public void setAction(String action) {
            this.action = action;
        }
    }
}
