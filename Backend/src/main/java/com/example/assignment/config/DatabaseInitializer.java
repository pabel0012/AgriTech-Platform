package com.example.assignment.config;

import com.example.assignment.auth.entity.Role;
import com.example.assignment.auth.entity.User;
import com.example.assignment.auth.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DatabaseInitializer implements CommandLineRunner {
    
    private static final Logger logger = LoggerFactory.getLogger(DatabaseInitializer.class);
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @Override
    public void run(String... args) {
        logger.info("===========================================");
        logger.info("🔍 Checking Database Connection...");
        logger.info("===========================================");
        
        try {
            long userCount = userRepository.count();
            logger.info("✅ Database Connected Successfully!");
            logger.info("📊 Total Users: {}", userCount);
            
            // Create default admin if no users exist
            if (userCount == 0) {
                logger.info("📝 Creating default admin user...");
                
                User admin = new User();
                admin.setFullName("Admin User");
                admin.setEmail("admin@admin.com");
                admin.setPassword(passwordEncoder.encode("admin123"));
                admin.setRole(Role.ADMIN);
                
                userRepository.save(admin);
                
                logger.info("✅ Default admin created!");
                logger.info("   Email: admin@admin.com");
                logger.info("   Password: admin123");
            }
            
            logger.info("===========================================");
            
        } catch (Exception e) {
            logger.error("❌ Database Connection Failed!");
            logger.error("Error: {}", e.getMessage());
            logger.error("===========================================");
            logger.error("Please check:");
            logger.error("1. PostgreSQL is running");
            logger.error("2. Database 'smartagri_db' exists");
            logger.error("3. Username/Password in application.properties");
            logger.error("===========================================");
        }
    }
}