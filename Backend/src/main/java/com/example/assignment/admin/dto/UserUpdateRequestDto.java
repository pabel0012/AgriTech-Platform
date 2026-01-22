package com.example.assignment.admin.dto;

import com.example.assignment.auth.entity.Role;
import lombok.Data;

@Data
public class UserUpdateRequestDto {
    private String fullName;
    private String email;
    private Role role;

    public String getFullName() {
        return fullName;
    }

    public String getEmail() {
        return email;
    }

    public Role getRole() {
        return role;
    }
}
