package com.example.demo.DTO;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class InvestorRequestDTO {
    private String companyName;
    private String investmentFocus;
    private Double totalInvestmentCapacity;
    private Long userId;
}
