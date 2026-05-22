package com.cumbrelatam.service;

import com.cumbrelatam.dto.ProductRequestDTO;
import com.cumbrelatam.dto.ProductResponseDTO;
import org.springframework.data.domain.Page;

import java.util.List;

public interface ProductService {
    List<ProductResponseDTO> findRandom();
    Page<ProductResponseDTO> findAll(int page, int size);
    ProductResponseDTO findById(Long id);
    ProductResponseDTO create(ProductRequestDTO dto);
    void delete(Long id);
}
