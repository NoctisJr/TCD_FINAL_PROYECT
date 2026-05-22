package com.cumbrelatam.service;

import com.cumbrelatam.dto.ProductRequestDTO;
import com.cumbrelatam.dto.ProductResponseDTO;
import com.cumbrelatam.entity.Product;
import com.cumbrelatam.entity.ProductImage;
import com.cumbrelatam.repository.ProductRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;

    public ProductServiceImpl(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    @Override
    public List<ProductResponseDTO> findRandom() {
        return productRepository.findTenRandom().stream()
                .map(ProductResponseDTO::from)
                .toList();
    }

    @Override
    public Page<ProductResponseDTO> findAll(int page, int size) {
        return productRepository.findByIsActiveTrue(PageRequest.of(page, size))
                .map(ProductResponseDTO::from);
    }

    @Override
    public ProductResponseDTO findById(Long id) {
        return productRepository.findById(id)
                .map(ProductResponseDTO::from)
                .orElseThrow(() -> new EntityNotFoundException("Producto no encontrado con id: " + id));
    }

    @Override
    @Transactional
    public ProductResponseDTO create(ProductRequestDTO dto) {
        Product product = new Product();
        product.setName(dto.name());
        product.setDescription(dto.description());
        product.setCountry(dto.country());
        product.setAltitudeM(dto.altitudeM());
        product.setDifficulty(dto.difficulty());
        product.setPrice(dto.price());

        if (dto.imageUrls() != null) {
            for (int i = 0; i < dto.imageUrls().size(); i++) {
                ProductImage img = new ProductImage();
                img.setProduct(product);
                img.setUrl(dto.imageUrls().get(i));
                img.setIsPrimary(i == 0);
                img.setDisplayOrder(i);
                product.getImages().add(img);
            }
        }

        return ProductResponseDTO.from(productRepository.save(product));
    }

    @Override
    @Transactional
    public void delete(Long id) {
        if (!productRepository.existsById(id)) {
            throw new EntityNotFoundException("Producto no encontrado con id: " + id);
        }
        productRepository.deleteById(id);
    }
}
