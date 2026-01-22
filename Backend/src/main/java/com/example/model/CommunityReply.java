package com.example.model;

import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "community_replies")
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
public class CommunityReply {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String authorName;
    
    @Column(nullable = false)
    private String authorEmail;
    
    @Column(nullable = false)
    private String authorRole; // FARMER, EXPERT, ADMIN
    
    @Column(nullable = false, columnDefinition = "TEXT")
    private String authorAvatar;
    
    @Column(nullable = false, columnDefinition = "TEXT")
    private String content;
    
    @Column(nullable = false)
    private LocalDateTime timestamp = LocalDateTime.now();
    
    @Column(nullable = false)
    private Integer likes = 0;
    
    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "reply_liked_by", joinColumns = @JoinColumn(name = "reply_id"))
    @Column(name = "liked_by_email")
    private List<String> likedByEmails = new ArrayList<>();
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "post_id")
    @JsonIgnore
    private CommunityPost post;
    
    // Parent reply for nested structure
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "parent_reply_id")
    @JsonIgnore
    private CommunityReply parentReply;
    
    // Child replies (for nested threading)
    @OneToMany(cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER, mappedBy = "parentReply")
    @OrderBy("timestamp ASC")
    @JsonIgnoreProperties({"post", "parentReply"})
    private List<CommunityReply> nestedReplies = new ArrayList<>();
    
    @Column(name = "created_at")
    private LocalDateTime createdAt;
    
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
    
    // Constructors
    public CommunityReply() {
    }
    
    public CommunityReply(String authorName, String authorEmail, String authorRole, String authorAvatar, String content) {
        this.authorName = authorName;
        this.authorEmail = authorEmail;
        this.authorRole = authorRole;
        this.authorAvatar = authorAvatar;
        this.content = content;
        this.timestamp = LocalDateTime.now();
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }
    
    // Getters & Setters
    public CommunityPost getPost() {
        return post;
    }
    
    public void setPost(CommunityPost post) {
        this.post = post;
    }
    public Long getId() {
        return id;
    }
    
    public void setId(Long id) {
        this.id = id;
    }
    
    public String getAuthorName() {
        return authorName;
    }
    
    public void setAuthorName(String authorName) {
        this.authorName = authorName;
    }
    
    public String getAuthorEmail() {
        return authorEmail;
    }
    
    public void setAuthorEmail(String authorEmail) {
        this.authorEmail = authorEmail;
    }
    
    public String getAuthorRole() {
        return authorRole;
    }
    
    public void setAuthorRole(String authorRole) {
        this.authorRole = authorRole;
    }
    
    public String getAuthorAvatar() {
        return authorAvatar;
    }
    
    public void setAuthorAvatar(String authorAvatar) {
        this.authorAvatar = authorAvatar;
    }
    
    public String getContent() {
        return content;
    }
    
    public void setContent(String content) {
        this.content = content;
    }
    
    public LocalDateTime getTimestamp() {
        return timestamp;
    }
    
    public void setTimestamp(LocalDateTime timestamp) {
        this.timestamp = timestamp;
    }
    
    public Integer getLikes() {
        return likes;
    }
    
    public void setLikes(Integer likes) {
        this.likes = likes;
    }
    
    public List<String> getLikedByEmails() {
        return likedByEmails;
    }
    
    public void setLikedByEmails(List<String> likedByEmails) {
        this.likedByEmails = likedByEmails;
    }
    
    public CommunityReply getParentReply() {
        return parentReply;
    }
    
    public void setParentReply(CommunityReply parentReply) {
        this.parentReply = parentReply;
    }
    
    public List<CommunityReply> getNestedReplies() {
        return nestedReplies;
    }
    
    public void setNestedReplies(List<CommunityReply> nestedReplies) {
        this.nestedReplies = nestedReplies;
    }
    
    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
    
    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
    
    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }
    
    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
    
    @PrePersist
    protected void onCreate() {
        if (this.timestamp == null) {
            this.timestamp = LocalDateTime.now();
        }
        if (this.createdAt == null) {
            this.createdAt = LocalDateTime.now();
        }
        if (this.updatedAt == null) {
            this.updatedAt = LocalDateTime.now();
        }
        if (this.likes == null) {
            this.likes = 0;
        }
        if (this.likedByEmails == null) {
            this.likedByEmails = new ArrayList<>();
        }
        if (this.nestedReplies == null) {
            this.nestedReplies = new ArrayList<>();
        }
    }
}
