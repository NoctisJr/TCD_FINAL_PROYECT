package com.cumbrelatam.service;

import com.cumbrelatam.dto.UserLoginDTO;
import com.cumbrelatam.dto.UserRegisterDTO;
import com.cumbrelatam.dto.UserResponseDTO;

public interface AuthService {
    UserResponseDTO register(UserRegisterDTO request);
    String login(UserLoginDTO request);
    UserResponseDTO getUserFromToken(String token);
    void validateToken(String token);
}
