package com.cumbrelatam.controller;

import com.cumbrelatam.dto.ProductRequestDTO;
import com.cumbrelatam.dto.ProductResponseDTO;
import com.cumbrelatam.entity.Product;
import com.cumbrelatam.exception.GlobalExceptionHandler;
import com.cumbrelatam.service.ProductService;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.persistence.EntityNotFoundException;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.context.annotation.Import;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.math.BigDecimal;
import java.util.List;

import static org.hamcrest.Matchers.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(ProductController.class)
@Import(GlobalExceptionHandler.class)
class ProductControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private ProductService productService;

    @Autowired
    private ObjectMapper objectMapper;

    private ProductResponseDTO sampleResponse;

    @BeforeEach
    void setUp() {
        sampleResponse = new ProductResponseDTO(
                1L, "Cotopaxi", "Volcán activo en Ecuador",
                "Ecuador", 5897, "Experto",
                new BigDecimal("285.00"),
                "https://picsum.photos/seed/cotopaxi/800/600",
                List.of("https://picsum.photos/seed/cotopaxi/800/600")
        );
    }

    @Test
    void getRandom_retornaListaDeProductos() throws Exception {
        when(productService.findRandom()).thenReturn(List.of(sampleResponse));

        mockMvc.perform(get("/api/v1/products/random"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)))
                .andExpect(jsonPath("$[0].name", is("Cotopaxi")));
    }

    @Test
    void getRandom_retornaMáximo10Productos() throws Exception {
        List<ProductResponseDTO> list = List.of(sampleResponse);
        when(productService.findRandom()).thenReturn(list);

        mockMvc.perform(get("/api/v1/products/random"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(lessThanOrEqualTo(10))));
    }

    @Test
    void getAll_retornaPaginaConProductos() throws Exception {
        Page<ProductResponseDTO> page = new PageImpl<>(
                List.of(sampleResponse), PageRequest.of(0, 10), 1
        );
        when(productService.findAll(0, 10)).thenReturn(page);

        mockMvc.perform(get("/api/v1/products?page=0&size=10"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content", hasSize(1)))
                .andExpect(jsonPath("$.totalPages", is(1)))
                .andExpect(jsonPath("$.totalElements", is(1)));
    }

    @Test
    void getById_productoExistente_retorna200() throws Exception {
        when(productService.findById(1L)).thenReturn(sampleResponse);

        mockMvc.perform(get("/api/v1/products/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id", is(1)))
                .andExpect(jsonPath("$.name", is("Cotopaxi")));
    }

    @Test
    void getById_productoInexistente_retorna404() throws Exception {
        when(productService.findById(99L)).thenThrow(new EntityNotFoundException("Producto no encontrado con id: 99"));

        mockMvc.perform(get("/api/v1/products/99"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.error", containsString("99")));
    }

    @Test
    void create_productoValido_retorna201() throws Exception {
        ProductRequestDTO request = new ProductRequestDTO(
                "Nuevo Volcán", "desc", "Chile", 3000,
                Product.Difficulty.Moderado, new BigDecimal("150.00"), List.of()
        );
        when(productService.create(any())).thenReturn(sampleResponse);

        mockMvc.perform(post("/api/v1/products")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated());
    }

    @Test
    void create_nombreDuplicado_retorna409() throws Exception {
        ProductRequestDTO request = new ProductRequestDTO(
                "Cotopaxi", "desc", "Ecuador", 5897,
                Product.Difficulty.Experto, new BigDecimal("285.00"), List.of()
        );
        when(productService.create(any())).thenThrow(new DataIntegrityViolationException("Duplicate entry"));

        mockMvc.perform(post("/api/v1/products")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.error", containsString("Ya existe un producto")));
    }

    @Test
    void create_camposRequeridosFaltantes_retorna400() throws Exception {
        String invalidJson = "{\"name\": \"\", \"description\": \"\"}";

        mockMvc.perform(post("/api/v1/products")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(invalidJson))
                .andExpect(status().isBadRequest());
    }

    @Test
    void delete_productoExistente_retorna204() throws Exception {
        doNothing().when(productService).delete(1L);

        mockMvc.perform(delete("/api/v1/products/1"))
                .andExpect(status().isNoContent());
    }

    @Test
    void delete_productoInexistente_retorna404() throws Exception {
        doThrow(new EntityNotFoundException("Producto no encontrado con id: 99"))
                .when(productService).delete(99L);

        mockMvc.perform(delete("/api/v1/products/99"))
                .andExpect(status().isNotFound());
    }
}
