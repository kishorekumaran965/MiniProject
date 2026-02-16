package com.example.demo.Repositary;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.example.demo.Entity.Mentor;

@Repository
public interface MentorRepositary extends JpaRepository<Mentor, Long> {
    Mentor findByUserId(Long userId);
}
