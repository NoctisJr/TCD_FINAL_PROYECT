package com.cumbrelatam.dto;

import com.cumbrelatam.entity.Product;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

import java.math.BigDecimal;
import java.util.List;

public record ProductRequestDTO(
        @NotBlank String name,
        @NotBlank String description,
        @NotBlank String country,
        @NotNull @Positive Integer altitudeM,
        @NotNull Product.Difficulty difficulty,
        @NotNull @DecimalMin("0.01") BigDecimal price,
        List<String> imageUrls
) {}
