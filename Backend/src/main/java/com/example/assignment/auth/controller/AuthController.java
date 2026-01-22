package com.example.assignment.auth.controller;

import com.example.assignment.auth.dto.AuthResponse;
import com.example.assignment.auth.dto.LoginRequest;
import com.example.assignment.auth.dto.RegisterRequest;
import com.example.assignment.auth.entity.Role;
import com.example.assignment.auth.entity.User;
import com.example.assignment.auth.repository.UserRepository;
import com.example.assignment.auth.service.AuthService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {
    
    private static final Logger logger = LoggerFactory.getLogger(AuthController.class);
    
    @Autowired
    private AuthService authService;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    /**
     * Register new user
     * POST /api/auth/register
     */
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request) {
        logger.info("Registration request received for: {}", request.getEmail());
        
        try {
            // Log incoming data for debugging
            logger.info("Request data - Name: {}, Email: {}, Role: {}", 
                        request.getFullName(), 
                        request.getEmail(), 
                        request.getRole());
            
            AuthResponse response = authService.register(request);
            logger.info("Registration successful for: {}", request.getEmail());
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            logger.error("Registration failed: {}", e.getMessage());
            e.printStackTrace();
            
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            error.put("type", e.getClass().getSimpleName());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }
    
    /**
     * Login user
     * POST /api/auth/login
     */
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        logger.info("Login request received for: {}", request.getEmail());
        
        try {
            AuthResponse response = authService.login(request);
            logger.info("Login successful for: {}", request.getEmail());
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            logger.error("Login failed: {}", e.getMessage());
            
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(error);
        }
    }
    
    /**
     * Logout (Client-side: just remove token)
     * POST /api/auth/logout
     */
    @PostMapping("/logout")
    public ResponseEntity<?> logout() {
        Map<String, String> response = new HashMap<>();
        response.put("message", "Logout successful! Please remove token from client.");
        return ResponseEntity.ok(response);
    }
    
    /**
     * Get current user info
     * GET /api/auth/me
     */
    @GetMapping("/me")
    public ResponseEntity<?> getCurrentUser() {
        Map<String, String> response = new HashMap<>();
        response.put("message", "Current user endpoint");
        return ResponseEntity.ok(response);
    }
    
    /**
     * ⚠️ TEST ENDPOINT - Create admin user (REMOVE IN PRODUCTION!)
     * GET /api/auth/create-admin
     */
    @GetMapping("/create-admin")
    public ResponseEntity<?> createAdminUser() {
        try {
            // Check if admin already exists
            if (userRepository.existsByEmail("admin@admin.com")) {
                Map<String, Object> response = new HashMap<>();
                response.put("message", "Admin user already exists");
                response.put("email", "admin@admin.com");
                response.put("note", "You can login with existing credentials");
                return ResponseEntity.ok(response);
            }
            
            // Create admin user
            User admin = new User();
            admin.setFullName("Admin User");
            admin.setEmail("admin@admin.com");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setRole(Role.ADMIN);
            
            userRepository.save(admin);
            
            logger.info("✅ Admin user created successfully");
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Admin user created successfully!");
            response.put("credentials", Map.of(
                "email", "admin@admin.com",
                "password", "admin123",
                "role", "ADMIN"
            ));
            response.put("note", "Please use these credentials to login");
            
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            logger.error("❌ Failed to create admin user: {}", e.getMessage());
            e.printStackTrace();
            
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            error.put("type", e.getClass().getSimpleName());
            return ResponseEntity.badRequest().body(error);
        }
    }
    
    /**
     * ⚠️ TEST ENDPOINT - Create test farmer user (REMOVE IN PRODUCTION!)
     * GET /api/auth/create-farmer
     */
    @GetMapping("/create-farmer")
    public ResponseEntity<?> createFarmerUser() {
        try {
            // Check if farmer already exists
            if (userRepository.existsByEmail("farmer@test.com")) {
                Map<String, Object> response = new HashMap<>();
                response.put("message", "Farmer user already exists");
                response.put("email", "farmer@test.com");
                return ResponseEntity.ok(response);
            }
            
            // Create farmer user
            User farmer = new User();
            farmer.setFullName("Test Farmer");
            farmer.setEmail("farmer@test.com");
            farmer.setPassword(passwordEncoder.encode("farmer123"));
            farmer.setRole(Role.FARMER);
            
            userRepository.save(farmer);
            
            logger.info("✅ Farmer user created successfully");
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Farmer user created successfully!");
            response.put("credentials", Map.of(
                "email", "farmer@test.com",
                "password", "farmer123",
                "role", "FARMER"
            ));
            
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            logger.error("❌ Failed to create farmer user: {}", e.getMessage());
            
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }
    
    /**
     * ⚠️ TEST ENDPOINT - Create test expert user (REMOVE IN PRODUCTION!)
     * GET /api/auth/create-expert
     */
    @GetMapping("/create-expert")
    public ResponseEntity<?> createExpertUser() {
        try {
            // Check if expert already exists
            if (userRepository.existsByEmail("expert@test.com")) {
                Map<String, Object> response = new HashMap<>();
                response.put("message", "Expert user already exists");
                response.put("email", "expert@test.com");
                return ResponseEntity.ok(response);
            }
            
            // Create expert user
            User expert = new User();
            expert.setFullName("Test Expert");
            expert.setEmail("expert@test.com");
            expert.setPassword(passwordEncoder.encode("expert123"));
            expert.setRole(Role.EXPERT);
            
            userRepository.save(expert);
            
            logger.info("✅ Expert user created successfully");
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Expert user created successfully!");
            response.put("credentials", Map.of(
                "email", "expert@test.com",
                "password", "expert123",
                "role", "EXPERT"
            ));
            
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            logger.error("❌ Failed to create expert user: {}", e.getMessage());
            
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }
    
    /**
     * Get user by ID
     * GET /api/auth/user/{id}
     */
    @GetMapping("/user/{id}")
    public ResponseEntity<?> getUserById(@PathVariable Long id) {
        try {
            var user = userRepository.findById(id);
            
            if (user.isEmpty()) {
                return ResponseEntity.notFound().build();
            }
            
            User foundUser = user.get();
            Map<String, Object> response = new HashMap<>();
            response.put("id", foundUser.getId());
            response.put("fullName", foundUser.getFullName());
            response.put("email", foundUser.getEmail());
            response.put("role", foundUser.getRole().toString());
            
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            logger.error("Failed to get user: {}", e.getMessage());
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
    
    /**
     * Update user profile
     * PUT /api/auth/update-profile/{userId}
     */
    @PutMapping("/update-profile/{userId}")
    public ResponseEntity<?> updateProfile(@PathVariable Long userId, @RequestBody Map<String, String> updates) {
        logger.info("Profile update request received for user ID: {}", userId);
        
        try {
            User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
            
            // Update full name
            if (updates.containsKey("fullName") && updates.get("fullName") != null) {
                user.setFullName(updates.get("fullName"));
                logger.info("Updated fullName for user {}", userId);
            }
            
            // Update phone
            if (updates.containsKey("phone")) {
                user.setPhone(updates.get("phone"));
                logger.info("Updated phone for user {}", userId);
            }
            
            // Update avatar
            if (updates.containsKey("avatar") && updates.get("avatar") != null) {
                user.setAvatar(updates.get("avatar"));
                logger.info("Updated avatar for user {}", userId);
            }
            
            // Update password if both current and new passwords are provided
            if (updates.containsKey("currentPassword") && updates.containsKey("newPassword")) {
                String currentPassword = updates.get("currentPassword");
                String newPassword = updates.get("newPassword");
                
                if (currentPassword != null && !currentPassword.isEmpty() && 
                    newPassword != null && !newPassword.isEmpty()) {
                    
                    // Verify current password
                    if (!passwordEncoder.matches(currentPassword, user.getPassword())) {
                        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                            .body(Map.of("error", "Current password is incorrect"));
                    }
                    
                    // Update to new password
                    user.setPassword(passwordEncoder.encode(newPassword));
                    logger.info("Updated password for user {}", userId);
                }
            }
            
            userRepository.save(user);
            logger.info("Profile updated successfully for user {}", userId);
            
            // Return updated user info
            Map<String, Object> response = new HashMap<>();
            response.put("id", user.getId());
            response.put("fullName", user.getFullName());
            response.put("email", user.getEmail());
            response.put("phone", user.getPhone());
            response.put("avatar", user.getAvatar());
            response.put("role", user.getRole().toString());
            
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            logger.error("Profile update failed: {}", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(Map.of("error", e.getMessage()));
        }
    }
    
    /**
     * ⚠️ TEST ENDPOINT - List all users (REMOVE IN PRODUCTION!)
     * GET /api/auth/list-users
     */
    @GetMapping("/list-users")
    public ResponseEntity<?> listAllUsers() {
        try {
            var users = userRepository.findAll().stream()
                .map(user -> Map.of(
                    "id", user.getId(),
                    "fullName", user.getFullName(),
                    "email", user.getEmail(),
                    "role", user.getRole().toString()
                ))
                .toList();
            
            Map<String, Object> response = new HashMap<>();
            response.put("total", users.size());
            response.put("users", users);
            
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            logger.error("Failed to list users: {}", e.getMessage());
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}