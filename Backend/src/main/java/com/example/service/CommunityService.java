package com.example.service;

import com.example.model.CommunityPost;
import com.example.model.CommunityReply;
import com.example.repository.CommunityPostRepository;
import com.example.repository.CommunityReplyRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.concurrent.CompletableFuture;

@Service
public class CommunityService {
    
    @Autowired
    private CommunityPostRepository postRepository;
    
    @Autowired
    private CommunityReplyRepository replyRepository;
    
    // ============ POST OPERATIONS ============
    
    @Transactional
    public CommunityPost createPost(CommunityPost post) {
        return postRepository.save(post);
    }
    
    public List<CommunityPost> getAllPosts() {
        return postRepository.findAllByOrderByTimestampDesc();
    }
    
    public Optional<CommunityPost> getPostById(Long id) {
        return postRepository.findById(id);
    }
    
    @Transactional
    public void deletePost(Long postId) {
        postRepository.deleteById(postId);
    }
    
    // ============ LIKE OPERATIONS ============
    
    @Transactional
    public CommunityPost likePost(Long postId, String userEmail) {
        Optional<CommunityPost> post = postRepository.findById(postId);
        
        if (post.isPresent()) {
            CommunityPost p = post.get();
            
            if (!p.getLikedByEmails().contains(userEmail)) {
                p.getLikedByEmails().add(userEmail);
                p.setLikes(p.getLikes() + 1);
                return postRepository.save(p);
            }
        }
        
        return post.orElse(null);
    }
    
    @Transactional
    public CommunityPost unlikePost(Long postId, String userEmail) {
        Optional<CommunityPost> post = postRepository.findById(postId);
        
        if (post.isPresent()) {
            CommunityPost p = post.get();
            
            if (p.getLikedByEmails().contains(userEmail)) {
                p.getLikedByEmails().remove(userEmail);
                p.setLikes(p.getLikes() - 1);
                return postRepository.save(p);
            }
        }
        
        return post.orElse(null);
    }
    
    // ============ REPLY OPERATIONS ============
    
    @Transactional
    public CommunityReply addReplyToPost(Long postId, CommunityReply reply) {
        Optional<CommunityPost> postOpt = postRepository.findById(postId);
        
        if (postOpt.isPresent()) {
            CommunityPost post = postOpt.get();
            reply.setPost(post); // Set the post on the reply
            CommunityReply savedReply = replyRepository.save(reply);
            return savedReply;
        }
        
        return null;
    }
    
    @Transactional
    public CommunityReply addNestedReply(Long postId, Long parentReplyId, CommunityReply reply) {
        Optional<CommunityPost> postOpt = postRepository.findById(postId);
        
        if (postOpt.isPresent()) {
            Optional<CommunityReply> parentReplyOpt = replyRepository.findById(parentReplyId);
            
            if (parentReplyOpt.isPresent()) {
                CommunityPost post = postOpt.get();
                CommunityReply parentReply = parentReplyOpt.get();
                
                reply.setPost(post); // Set the post on the nested reply
                reply.setParentReply(parentReply);
                
                CommunityReply savedReply = replyRepository.save(reply);
                return savedReply;
            }
        }
        
        return null;
    }
    
    @Transactional
    public CommunityReply deleteReply(Long replyId) {
        Optional<CommunityReply> reply = replyRepository.findById(replyId);
        
        if (reply.isPresent()) {
            // Handle nested replies
            CommunityReply r = reply.get();
            if (r.getParentReply() != null) {
                r.getParentReply().getNestedReplies().remove(r);
                replyRepository.save(r.getParentReply());
            }
            replyRepository.deleteById(replyId);
        }
        
        return reply.orElse(null);
    }
    
    // ============ LIKE REPLY OPERATIONS ============
    
    @Transactional
    public CommunityReply likeReply(Long replyId, String userEmail) {
        Optional<CommunityReply> reply = replyRepository.findById(replyId);
        
        if (reply.isPresent()) {
            CommunityReply r = reply.get();
            
            if (!r.getLikedByEmails().contains(userEmail)) {
                r.getLikedByEmails().add(userEmail);
                r.setLikes(r.getLikes() + 1);
                return replyRepository.save(r);
            }
        }
        
        return reply.orElse(null);
    }
    
    @Transactional
    public CommunityReply unlikeReply(Long replyId, String userEmail) {
        Optional<CommunityReply> reply = replyRepository.findById(replyId);
        
        if (reply.isPresent()) {
            CommunityReply r = reply.get();
            
            if (r.getLikedByEmails().contains(userEmail)) {
                r.getLikedByEmails().remove(userEmail);
                r.setLikes(r.getLikes() - 1);
                return replyRepository.save(r);
            }
        }
        
        return reply.orElse(null);
    }
    
    // ============ ASYNC/THREADED OPERATIONS ============
    
    @Async
    @Transactional
    public CompletableFuture<CommunityPost> createPostAsync(CommunityPost post) {
        return CompletableFuture.completedFuture(createPost(post));
    }
    
    @Async
    @Transactional
    public CompletableFuture<CommunityReply> addReplyAsync(Long postId, CommunityReply reply) {
        return CompletableFuture.completedFuture(addReplyToPost(postId, reply));
    }
    
    @Async
    public CompletableFuture<List<CommunityPost>> getAllPostsAsync() {
        return CompletableFuture.completedFuture(getAllPosts());
    }
}
