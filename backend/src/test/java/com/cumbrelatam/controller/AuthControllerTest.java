package com.cumbrelatam.controller;

import com.cumbrelatam.dto.UserLoginDTO;
import com.cumbrelatam.dto.UserRegisterDTO;
import com.cumbrelatam.dto.UserResponseDTO;
import com.cumbrelatam.entity.UserRole;
import com.cumbrelatam.exception.GlobalExceptionHandler;
import com.cumbrelatam.service.AuthService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.hamcrest.Matchers.is;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(AuthController.class)
@Import(GlobalExceptionHandler.class)
class AuthControllerTest {
    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private AuthService authService;

    @Autowired
    private ObjectMapper objectMapper;

    @BeforeEach
    void setUp() {
    }

    @Test
    void postRegister_usuarioValido_retorna201() throws Exception {
        UserRegisterDTO request = new UserRegisterDTO("Juan", "Pérez", "juan@example.com", "password123");
        UserResponseDTO response = new UserResponseDTO(1L, "Juan", "Pérez", "juan@example.com", UserRole.USER, System.currentTimeMillis());

        when(authService.register(any(UserRegisterDTO.class))).thenReturn(response);

        mockMvc.perform(post("/api/v1/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.id").value(1))
            .andExpect(jsonPath("$.name").value("Juan"));
    }

    @Test
    void postLogin_credencialesValidas_retorna200ConToken() throws Exception {
        UserLoginDTO request = new UserLoginDTO("juan@example.com", "password123");

        when(authService.login(any(UserLoginDTO.class))).thenReturn("token123");

        mockMvc.perform(post("/api/v1/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.token").value("token123"));
    }

    @Test
    void postLogin_credencialesInvalidas_retorna400() throws Exception {
        UserLoginDTO request = new UserLoginDTO("juan@example.com", "wrongpassword");

        when(authService.login(any(UserLoginDTO.class)))
            .thenThrow(new IllegalArgumentException("Credenciales incorrectas"));

        mockMvc.perform(post("/api/v1/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
            .andExpect(status().isBadRequest())
            .andExpect(jsonPath("$.message").value("Credenciales incorrectas"));
    }

    @Test
    void getMe_tokenValido_retornaUsuario() throws Exception {
        UserResponseDTO user = new UserResponseDTO(1L, "Juan", "Pérez", "juan@example.com", UserRole.USER, System.currentTimeMillis());

        when(authService.getUserFromToken("token123")).thenReturn(user);

        mockMvc.perform(get("/api/v1/auth/me")
                .header("Authorization", "Bearer token123"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.id").value(1))
            .andExpect(jsonPath("$.email").value("juan@example.com"));
    }

    @Test
    void postValidate_tokenValido_retorna200() throws Exception {
        doNothing().when(authService).validateToken("token123");

        mockMvc.perform(post("/api/v1/auth/validate")
                .header("Authorization", "Bearer token123"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.valid").value(true));
    }

    @Test
    void postRegister_emailDuplicado_retorna400() throws Exception {
        UserRegisterDTO request = new UserRegisterDTO("Juan", "Pérez", "existente@example.com", "password123");

        when(authService.register(any(UserRegisterDTO.class)))
            .thenThrow(new IllegalArgumentException("El email ya está registrado"));

        mockMvc.perform(post("/api/v1/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
            .andExpect(status().isBadRequest())
            .andExpect(jsonPath("$.message").value("El email ya está registrado"));
    }

    @Test
    void postRegister_camposRequeridosFaltantes_retorna400() throws Exception {
        String invalidJson = "{\"name\": \"\", \"lastname\": \"\"}";

        mockMvc.perform(post("/api/v1/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content(invalidJson))
            .andExpect(status().isBadRequest());
    }
}
