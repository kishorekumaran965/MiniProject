package com.example.demo.DTO;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class InvestmentRequestDTO {
    private Double amount;
    private String investmentDate;
    private Long investorId;
    private Long startupId;
}
