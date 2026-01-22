package com.example.assignment.admin.controller;

import com.example.assignment.admin.dto.UserCreateRequestDto;
import com.example.assignment.admin.dto.UserUpdateRequestDto;
import com.example.assignment.admin.service.AdminService;
import com.example.assignment.auth.entity.User;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:5174", "http://localhost:5175"})
// @PreAuthorize("hasRole('ADMIN')") // Disabled for development
public class AdminController {

    private static final Logger logger = LoggerFactory.getLogger(AdminController.class);

    @Autowired
    private AdminService adminService;

    @GetMapping("/users")
    public ResponseEntity<?> getAllUsers() {
        try {
            logger.info("Fetching all users");
            List<User> users = adminService.getAllUsers();
            return ResponseEntity.ok(users);
        } catch (Exception e) {
            logger.error("Error fetching users", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping("/users")
    public ResponseEntity<?> createUser(@RequestBody UserCreateRequestDto requestDto) {
        try {
            logger.info("Creating new user: {}", requestDto.getEmail());
            User newUser = adminService.createUser(requestDto);
            return ResponseEntity.status(HttpStatus.CREATED).body(newUser);
        } catch (RuntimeException e) {
            logger.error("Error creating user", e);
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        } catch (Exception e) {
            logger.error("Unexpected error creating user", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "An unexpected error occurred"));
        }
    }

    @PutMapping("/users/{id}")
    public ResponseEntity<?> updateUser(@PathVariable Long id, @RequestBody UserUpdateRequestDto requestDto) {
        try {
            logger.info("Updating user: {}", id);
            User updatedUser = adminService.updateUser(id, requestDto);
            return ResponseEntity.ok(updatedUser);
        } catch (RuntimeException e) {
            logger.error("Error updating user", e);
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        } catch (Exception e) {
            logger.error("Unexpected error updating user", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "An unexpected error occurred"));
        }
    }

    @DeleteMapping("/users/{id}")
    public ResponseEntity<?> deleteUser(@PathVariable Long id) {
        try {
            logger.info("Deleting user: {}", id);
            adminService.deleteUser(id);
            return ResponseEntity.ok(Map.of("message", "User deleted successfully"));
        } catch (RuntimeException e) {
            logger.error("Error deleting user", e);
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        } catch (Exception e) {
            logger.error("Unexpected error deleting user", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "An unexpected error occurred"));
        }
    }

    @GetMapping("/test")
    public ResponseEntity<?> testEndpoint() {
        logger.info("Admin test endpoint called");
        return ResponseEntity.ok(Map.of(
                "message", "Admin endpoints working",
                "timestamp", System.currentTimeMillis()
        ));
    }
}


// package com.example.assignment.admin.controller;

// import com.example.assignment.auth.entity.Role;
// import com.example.assignment.auth.entity.User;
// import com.example.assignment.auth.repository.UserRepository;
// import org.slf4j.Logger;
// import org.slf4j.LoggerFactory;
// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.http.ResponseEntity;
// import org.springframework.security.access.prepost.PreAuthorize;
// import org.springframework.web.bind.annotation.*;

// import java.util.HashMap;
// import java.util.List;
// import java.util.Map;

// @RestController
// @RequestMapping("/api/admin")
// @PreAuthorize("hasRole('ADMIN')")
// public class AdminController {
    
//     private static final Logger logger = LoggerFactory.getLogger(AdminController.class);
    
//     @Autowired
//     private UserRepository userRepository;
    
//     /**
//      * Get dashboard statistics
//      * GET /api/admin/stats
//      */
//     @GetMapping("/stats")
//     public ResponseEntity<Map<String, Object>> getStats() {
//         logger.info("Fetching admin stats");
        
//         long totalUsers = userRepository.count();
//         long farmers = userRepository.countByRole(Role.FARMER);
//         long experts = userRepository.countByRole(Role.EXPERT);
        
//         Map<String, Object> stats = new HashMap<>();
//         stats.put("totalUsers", totalUsers);
//         stats.put("farmers", farmers);
//         stats.put("experts", experts);
//         stats.put("chatMessages", 0); 
        
//         return ResponseEntity.ok(stats);
//     }
    
//     /**
//      * Get all users (with optional role filter)
//      * GET /api/admin/users?role=FARMER
//      */
//     @GetMapping("/users")
//     public ResponseEntity<List<User>> getUsers(@RequestParam(required = false) String role) {
//         logger.info("Fetching users with role filter: {}", role);
        
//         List<User> users;
//         if (role != null && !role.equals("ALL")) {
//             try {
//                 Role userRole = Role.valueOf(role);
//                 users = userRepository.findByRole(userRole);
//             } catch (IllegalArgumentException e) {
//                 return ResponseEntity.badRequest().build();
//             }
//         } else {
//             users = userRepository.findAll();
//         }
        
//         // Remove passwords before sending
//         users.forEach(user -> user.setPassword(null));
        
//         return ResponseEntity.ok(users);
//     }
    
//     /**
//      * Delete a user
//      * DELETE /api/admin/users/{id}
//      */
//     @DeleteMapping("/users/{id}")
//     public ResponseEntity<Map<String, String>> deleteUser(@PathVariable Long id) {
//         logger.info("Deleting user with id: {}", id);
        
//         if (!userRepository.existsById(id)) {
//             Map<String, String> error = new HashMap<>();
//             error.put("error", "User not found");
//             return ResponseEntity.notFound().build();
//         }
        
//         userRepository.deleteById(id);
        
//         Map<String, String> response = new HashMap<>();
//         response.put("message", "User deleted successfully");
//         return ResponseEntity.ok(response);
//     }
    
//     /**
//      * Get system health
//      * GET /api/admin/health
//      */
//     @GetMapping("/health")
//     public ResponseEntity<Map<String, String>> getSystemHealth() {
//         Map<String, String> health = new HashMap<>();
        
//         // Check database
//         try {
//             userRepository.count();
//             health.put("database", "healthy");
//         } catch (Exception e) {
//             health.put("database", "down");
//         }
        
//         // Check Groq API (simplified)
//         health.put("groqApi", "healthy"); 
        
//         // Server is running if we reach here
//         health.put("server", "UP");
        
//         return ResponseEntity.ok(health);
//     }
    
//     /**
//      * Get chat logs
//      * GET /api/admin/chat-logs
//      */
//     @GetMapping("/chat-logs")
//     public ResponseEntity<List<Map<String, Object>>> getChatLogs() {
//        
//         List<Map<String, Object>> logs = List.of();
//         return ResponseEntity.ok(logs);
//     }
// }