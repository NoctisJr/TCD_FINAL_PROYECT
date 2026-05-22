package com.cumbrelatam.service;

import com.cumbrelatam.dto.UserLoginDTO;
import com.cumbrelatam.dto.UserRegisterDTO;
import com.cumbrelatam.dto.UserResponseDTO;
import com.cumbrelatam.entity.User;
import com.cumbrelatam.entity.UserRole;
import com.cumbrelatam.repository.UserRepository;
import com.cumbrelatam.util.JwtUtil;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import java.util.Optional;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AuthServiceImplTest {
    @Mock
    private UserRepository userRepository;

    @Mock
    private JwtUtil jwtUtil;

    @InjectMocks
    private AuthServiceImpl authService;

    private BCryptPasswordEncoder passwordEncoder;

    @BeforeEach
    void setUp() {
        authService = new AuthServiceImpl(userRepository, jwtUtil);
        passwordEncoder = new BCryptPasswordEncoder();
    }

    @Test
    void registro_usuarioNuevo_creaUsuarioConRolUSER() {
        UserRegisterDTO request = new UserRegisterDTO("Juan", "Pérez", "juan@example.com", "password123");

        User user = new User();
        user.setId(1L);
        user.setName("Juan");
        user.setLastname("Pérez");
        user.setEmail("juan@example.com");
        user.setRole(UserRole.USER);
        user.setIsActive(true);

        when(userRepository.existsByEmail("juan@example.com")).thenReturn(false);
        when(userRepository.save(any(User.class))).thenReturn(user);

        UserResponseDTO result = authService.register(request);

        assertThat(result.id()).isEqualTo(1L);
        assertThat(result.name()).isEqualTo("Juan");
        assertThat(result.role()).isEqualTo(UserRole.USER);
        verify(userRepository).save(any(User.class));
    }

    @Test
    void registro_emailYaExiste_lanzaExcepcion() {
        UserRegisterDTO request = new UserRegisterDTO("Juan", "Pérez", "existente@example.com", "password123");

        when(userRepository.existsByEmail("existente@example.com")).thenReturn(true);

        assertThatThrownBy(() -> authService.register(request))
            .isInstanceOf(IllegalArgumentException.class)
            .hasMessage("El email ya está registrado");
    }

    @Test
    void login_credencialesValidas_retornaToken() {
        UserLoginDTO request = new UserLoginDTO("juan@example.com", "password123");

        User user = new User();
        user.setId(1L);
        user.setEmail("juan@example.com");
        user.setPasswordHash(passwordEncoder.encode("password123"));
        user.setIsActive(true);
        user.setRole(UserRole.USER);

        when(userRepository.findByEmail("juan@example.com")).thenReturn(Optional.of(user));
        when(jwtUtil.generateToken(1L, "juan@example.com", UserRole.USER)).thenReturn("token123");

        String token = authService.login(request);

        assertThat(token).isEqualTo("token123");
    }

    @Test
    void login_credencialesInvalidas_lanzaExcepcion() {
        UserLoginDTO request = new UserLoginDTO("juan@example.com", "wrongpassword");

        User user = new User();
        user.setPasswordHash(passwordEncoder.encode("password123"));
        user.setIsActive(true);

        when(userRepository.findByEmail("juan@example.com")).thenReturn(Optional.of(user));

        assertThatThrownBy(() -> authService.login(request))
            .isInstanceOf(IllegalArgumentException.class)
            .hasMessage("Credenciales incorrectas");
    }

    @Test
    void login_usuarioInactivo_lanzaExcepcion() {
        UserLoginDTO request = new UserLoginDTO("juan@example.com", "password123");

        User user = new User();
        user.setEmail("juan@example.com");
        user.setIsActive(false);

        when(userRepository.findByEmail("juan@example.com")).thenReturn(Optional.of(user));

        assertThatThrownBy(() -> authService.login(request))
            .isInstanceOf(IllegalArgumentException.class)
            .hasMessage("Usuario inactivo");
    }

    @Test
    void login_usuarioNoEncontrado_lanzaExcepcion() {
        UserLoginDTO request = new UserLoginDTO("noexiste@example.com", "password123");

        when(userRepository.findByEmail("noexiste@example.com")).thenReturn(Optional.empty());

        assertThatThrownBy(() -> authService.login(request))
            .isInstanceOf(IllegalArgumentException.class)
            .hasMessage("Credenciales incorrectas");
    }

    @Test
    void getUserFromToken_tokenValido_retornaUsuario() {
        User user = new User();
        user.setId(1L);
        user.setName("Juan");
        user.setLastname("Pérez");
        user.setEmail("juan@example.com");
        user.setRole(UserRole.USER);

        when(jwtUtil.extractUserId("token123")).thenReturn(1L);
        when(userRepository.findById(1L)).thenReturn(Optional.of(user));

        UserResponseDTO result = authService.getUserFromToken("token123");

        assertThat(result.id()).isEqualTo(1L);
        assertThat(result.email()).isEqualTo("juan@example.com");
    }

    @Test
    void validateToken_tokenValido_nolanzaExcepcion() {
        doNothing().when(jwtUtil).validateToken("token123");

        assertThatCode(() -> authService.validateToken("token123"))
            .doesNotThrowAnyException();
    }
}
