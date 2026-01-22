package com.example.assignment.admin.dto;

import com.example.assignment.auth.entity.Role;
import lombok.Data;

@Data
public class UserCreateRequestDto {
    private String fullName;
    private String email;
    private String password;
    private Role role;

    public String getFullName() {
        return fullName;
    }

    public String getEmail() {
        return email;
    }

    public String getPassword() {
        return password;
    }

    public Role getRole() {
        return role;
    }
}
