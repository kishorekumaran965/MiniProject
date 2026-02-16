package com.example.demo.Entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Investor {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String companyName;

    private String investmentFocus;

    private Double totalInvestmentCapacity;

    @OneToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;
}
