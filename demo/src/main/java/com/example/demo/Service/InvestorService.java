package com.example.demo.Service;

import com.example.demo.DTO.InvestorRequestDTO;
import com.example.demo.DTO.InvestorResponseDTO;
import java.util.List;

public interface InvestorService {
    InvestorResponseDTO saveInvestor(InvestorRequestDTO investorRequestDTO);
    List<InvestorResponseDTO> getAllInvestors();
    InvestorResponseDTO getInvestorById(Long id);
    InvestorResponseDTO updateInvestor(Long id, InvestorRequestDTO investorRequestDTO);
    void deleteInvestor(Long id);
}
