package com.cumbrelatam.service;

import com.cumbrelatam.dto.UserLoginDTO;
import com.cumbrelatam.dto.UserRegisterDTO;
import com.cumbrelatam.dto.UserResponseDTO;
import com.cumbrelatam.entity.User;
import com.cumbrelatam.entity.UserRole;
import com.cumbrelatam.repository.UserRepository;
import com.cumbrelatam.util.JwtUtil;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class AuthServiceImpl implements AuthService {
    private final UserRepository userRepository;
    private final JwtUtil jwtUtil;
    private final BCryptPasswordEncoder passwordEncoder;

    public AuthServiceImpl(UserRepository userRepository, JwtUtil jwtUtil) {
        this.userRepository = userRepository;
        this.jwtUtil = jwtUtil;
        this.passwordEncoder = new BCryptPasswordEncoder();
    }

    @Override
    @Transactional
    public UserResponseDTO register(UserRegisterDTO request) {
        if (userRepository.existsByEmail(request.email())) {
            throw new IllegalArgumentException("El email ya está registrado");
        }

        User user = new User();
        user.setName(request.name());
        user.setLastname(request.lastname());
        user.setEmail(request.email());
        user.setPasswordHash(passwordEncoder.encode(request.password()));
        user.setRole(UserRole.USER);
        user.setIsActive(true);

        User saved = userRepository.save(user);
        return UserResponseDTO.from(saved);
    }

    @Override
    public String login(UserLoginDTO request) {
        User user = userRepository.findByEmail(request.email())
            .orElseThrow(() -> new IllegalArgumentException("Credenciales incorrectas"));

        if (!user.getIsActive()) {
            throw new IllegalArgumentException("Usuario inactivo");
        }

        if (!passwordEncoder.matches(request.password(), user.getPasswordHash())) {
            throw new IllegalArgumentException("Credenciales incorrectas");
        }

        return jwtUtil.generateToken(user.getId(), user.getEmail(), user.getRole());
    }

    @Override
    public UserResponseDTO getUserFromToken(String token) {
        Long userId = jwtUtil.extractUserId(token);
        User user = userRepository.findById(userId)
            .orElseThrow(() -> new IllegalArgumentException("Usuario no encontrado"));
        return UserResponseDTO.from(user);
    }

    @Override
    public void validateToken(String token) {
        jwtUtil.validateToken(token);
    }
}
