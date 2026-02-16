package com.example.demo.DTO;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonInclude.Include;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@JsonInclude(Include.NON_NULL)
public class InvestorResponseDTO {
    private Long id;
    private String companyName;
    private String investmentFocus;
    private Double totalInvestmentCapacity;
    private Long userId;
    private UserResponseDTO user;
}
