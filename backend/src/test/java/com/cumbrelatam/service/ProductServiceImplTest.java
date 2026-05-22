package com.cumbrelatam.service;

import com.cumbrelatam.dto.ProductRequestDTO;
import com.cumbrelatam.dto.ProductResponseDTO;
import com.cumbrelatam.entity.Product;
import com.cumbrelatam.repository.ProductRepository;
import jakarta.persistence.EntityNotFoundException;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ProductServiceImplTest {

    @Mock
    private ProductRepository productRepository;

    @InjectMocks
    private ProductServiceImpl productService;

    private Product sampleProduct;

    @BeforeEach
    void setUp() {
        sampleProduct = new Product();
        sampleProduct.setId(1L);
        sampleProduct.setName("Cotopaxi");
        sampleProduct.setDescription("Volcán activo en Ecuador");
        sampleProduct.setCountry("Ecuador");
        sampleProduct.setAltitudeM(5897);
        sampleProduct.setDifficulty(Product.Difficulty.Experto);
        sampleProduct.setPrice(new BigDecimal("285.00"));
        sampleProduct.setIsActive(true);
    }

    @Test
    void findRandom_retornaListaDe10ProductosOmenos() {
        when(productRepository.findTenRandom()).thenReturn(List.of(sampleProduct));
        List<ProductResponseDTO> result = productService.findRandom();
        assertThat(result).isNotEmpty();
        assertThat(result.size()).isLessThanOrEqualTo(10);
    }

    @Test
    void findAll_retornaPageConProductos() {
        Page<Product> page = new PageImpl<>(List.of(sampleProduct), PageRequest.of(0, 10), 1);
        when(productRepository.findByIsActiveTrue(any())).thenReturn(page);

        Page<ProductResponseDTO> result = productService.findAll(0, 10);

        assertThat(result.getContent()).hasSize(1);
        assertThat(result.getTotalElements()).isEqualTo(1);
    }

    @Test
    void findById_productoExistente_retornaDTO() {
        when(productRepository.findById(1L)).thenReturn(Optional.of(sampleProduct));
        ProductResponseDTO result = productService.findById(1L);
        assertThat(result.name()).isEqualTo("Cotopaxi");
        assertThat(result.country()).isEqualTo("Ecuador");
    }

    @Test
    void findById_productoInexistente_lanzaEntityNotFoundException() {
        when(productRepository.findById(99L)).thenReturn(Optional.empty());
        assertThatThrownBy(() -> productService.findById(99L))
                .isInstanceOf(EntityNotFoundException.class)
                .hasMessageContaining("99");
    }

    @Test
    void create_productoValido_retornaDTOCreado() {
        ProductRequestDTO dto = new ProductRequestDTO(
                "Nuevo Volcán", "desc", "Chile", 3000,
                Product.Difficulty.Moderado, new BigDecimal("150.00"), List.of()
        );
        Product savedProduct = new Product();
        savedProduct.setId(2L);
        savedProduct.setName("Nuevo Volcán");
        savedProduct.setDescription("desc");
        savedProduct.setCountry("Chile");
        savedProduct.setAltitudeM(3000);
        savedProduct.setDifficulty(Product.Difficulty.Moderado);
        savedProduct.setPrice(new BigDecimal("150.00"));
        savedProduct.setIsActive(true);

        when(productRepository.save(any(Product.class))).thenReturn(savedProduct);

        ProductResponseDTO result = productService.create(dto);
        assertThat(result.name()).isEqualTo("Nuevo Volcán");
        assertThat(result.id()).isEqualTo(2L);
    }

    @Test
    void delete_productoExistente_eliminaCorrectamente() {
        when(productRepository.existsById(1L)).thenReturn(true);
        doNothing().when(productRepository).deleteById(1L);

        productService.delete(1L);

        verify(productRepository).deleteById(1L);
    }

    @Test
    void delete_productoInexistente_lanzaEntityNotFoundException() {
        when(productRepository.existsById(99L)).thenReturn(false);
        assertThatThrownBy(() -> productService.delete(99L))
                .isInstanceOf(EntityNotFoundException.class);
    }
}
