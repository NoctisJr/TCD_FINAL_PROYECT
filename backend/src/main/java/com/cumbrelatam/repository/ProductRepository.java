package com.cumbrelatam.repository;

import com.cumbrelatam.entity.Product;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface ProductRepository extends JpaRepository<Product, Long> {

    Page<Product> findByIsActiveTrue(Pageable pageable);

    @Query(value = "SELECT * FROM products WHERE is_active = 1 ORDER BY RAND() LIMIT 10", nativeQuery = true)
    List<Product> findTenRandom();
}
