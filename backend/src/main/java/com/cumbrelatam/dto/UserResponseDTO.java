package com.cumbrelatam.dto;

import com.cumbrelatam.entity.User;
import com.cumbrelatam.entity.UserRole;

public record UserResponseDTO(
    Long id,
    String name,
    String lastname,
    String email,
    UserRole role,
    Long createdAt
) {
    public static UserResponseDTO from(User user) {
        return new UserResponseDTO(
            user.getId(),
            user.getName(),
            user.getLastname(),
            user.getEmail(),
            user.getRole(),
            user.getCreatedAt()
        );
    }
}
