package com.cumbrelatam.dto;

import com.cumbrelatam.entity.Product;

import java.math.BigDecimal;
import java.util.List;

public record ProductResponseDTO(
        Long id,
        String name,
        String description,
        String country,
        Integer altitudeM,
        String difficulty,
        BigDecimal price,
        String primaryImageUrl,
        List<String> imageUrls
) {
    public static ProductResponseDTO from(Product product) {
        String primary = product.getImages().stream()
                .filter(img -> Boolean.TRUE.equals(img.getIsPrimary()))
                .map(img -> img.getUrl())
                .findFirst()
                .orElse(product.getImages().isEmpty() ? null : product.getImages().get(0).getUrl());

        List<String> urls = product.getImages().stream()
                .map(img -> img.getUrl())
                .toList();

        return new ProductResponseDTO(
                product.getId(),
                product.getName(),
                product.getDescription(),
                product.getCountry(),
                product.getAltitudeM(),
                product.getDifficulty().name(),
                product.getPrice(),
                primary,
                urls
        );
    }
}
