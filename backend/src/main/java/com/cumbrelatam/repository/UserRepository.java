package com.cumbrelatam.repository;

import com.cumbrelatam.entity.User;
import com.cumbrelatam.entity.UserRole;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
    List<User> findByRole(UserRole role);
    Boolean existsByEmail(String email);
}
