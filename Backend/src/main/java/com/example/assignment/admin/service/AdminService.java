// package com.example.assignment.admin.service;

// import com.example.assignment.admin.dto.UserCreateRequestDto;
// import com.example.assignment.admin.dto.UserUpdateRequestDto;
// import com.example.assignment.auth.entity.User;
// import com.example.assignment.auth.repository.UserRepository;
// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.security.crypto.password.PasswordEncoder;
// import org.springframework.stereotype.Service;

// import java.util.List;

// @Service
// public class AdminService {

//     @Autowired
//     private UserRepository userRepository;

//     @Autowired
//     private PasswordEncoder passwordEncoder;

//     public List<User> getAllUsers() {
//         return userRepository.findAll();
//     }

//     public User createUser(UserCreateRequestDto requestDto) {
//         if (userRepository.existsByEmail(requestDto.getEmail())) {
//             throw new RuntimeException("Email is already taken!");
//         }

//         User user = new User();
//         user.setFullName(requestDto.getFullName());
//         user.setEmail(requestDto.getEmail());
//         user.setPassword(passwordEncoder.encode(requestDto.getPassword()));
//         user.setRole(requestDto.getRole());

//         return userRepository.save(user);
//     }

//     public User updateUser(Long id, UserUpdateRequestDto requestDto) {
//         User user = userRepository.findById(id)
//                 .orElseThrow(() -> new RuntimeException("User not found with id: " + id));

//         user.setFullName(requestDto.getFullName());
//         user.setEmail(requestDto.getEmail());
//         user.setRole(requestDto.getRole());

//         return userRepository.save(user);
//     }

//     public void deleteUser(Long id) {
//         userRepository.deleteById(id);
//     }
// }

package com.example.assignment.admin.service;

import com.example.assignment.admin.dto.UserCreateRequestDto;
import com.example.assignment.admin.dto.UserUpdateRequestDto;
import com.example.assignment.auth.entity.Role;
import com.example.assignment.auth.entity.User;
import com.example.assignment.auth.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AdminService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public User createUser(UserCreateRequestDto requestDto) {
        if (userRepository.existsByEmail(requestDto.getEmail())) {
            throw new RuntimeException("Email is already taken!");
        }

        User user = new User();
        user.setFullName(requestDto.getFullName());
        user.setEmail(requestDto.getEmail());
        user.setPassword(passwordEncoder.encode(requestDto.getPassword()));
        user.setRole(requestDto.getRole());

        return userRepository.save(user);
    }

    public User updateUser(Long id, UserUpdateRequestDto requestDto) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found with id: " + id));

        // Check if trying to update current logged-in user's role
        String currentUserEmail = getCurrentUserEmail();
        if (user.getEmail().equals(currentUserEmail) && !user.getRole().equals(requestDto.getRole())) {
            throw new RuntimeException("You cannot change your own role!");
        }

        // Check if trying to remove the last admin
        if (user.getRole() == Role.ADMIN && requestDto.getRole() != Role.ADMIN) {
            long adminCount = userRepository.findAll().stream()
                    .filter(u -> u.getRole() == Role.ADMIN)
                    .count();
            if (adminCount <= 1) {
                throw new RuntimeException("Cannot change role! At least one admin must exist in the system.");
            }
        }

        user.setFullName(requestDto.getFullName());
        user.setEmail(requestDto.getEmail());
        user.setRole(requestDto.getRole());

        return userRepository.save(user);
    }

    public void deleteUser(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found with id: " + id));

        // Check if trying to delete current logged-in user
        String currentUserEmail = getCurrentUserEmail();
        if (user.getEmail().equals(currentUserEmail)) {
            throw new RuntimeException("You cannot delete your own account!");
        }

        // Check if trying to delete the last admin
        if (user.getRole() == Role.ADMIN) {
            long adminCount = userRepository.findAll().stream()
                    .filter(u -> u.getRole() == Role.ADMIN)
                    .count();
            if (adminCount <= 1) {
                throw new RuntimeException("Cannot delete! At least one admin must exist in the system.");
            }
        }

        userRepository.deleteById(id);
    }

    private String getCurrentUserEmail() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication != null && authentication.isAuthenticated()) {
            return authentication.getName();
        }
        throw new RuntimeException("User not authenticated!");
    }
}