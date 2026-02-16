package com.example.demo.Repositary;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.example.demo.Entity.Investor;

@Repository
public interface InvestorRepositary extends JpaRepository<Investor, Long> {
    Investor findByUserId(Long userId);
}
