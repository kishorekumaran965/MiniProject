package com.example.demo.Service;

import com.example.demo.DTO.InvestorRequestDTO;
import com.example.demo.DTO.InvestorResponseDTO;
import com.example.demo.Entity.Investor;
import com.example.demo.Entity.User;
import com.example.demo.Repositary.InvestorRepositary;
import com.example.demo.Repositary.UserRepositary;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class InvestorServiceImpl implements InvestorService {

    private final InvestorRepositary investorRepository;
    private final UserRepositary userRepository;

    private InvestorResponseDTO convertToDTO(Investor investor) {
        InvestorResponseDTO dto = new InvestorResponseDTO();
        dto.setId(investor.getId());
        dto.setCompanyName(investor.getCompanyName());
        dto.setInvestmentFocus(investor.getInvestmentFocus());
        dto.setTotalInvestmentCapacity(investor.getTotalInvestmentCapacity());
        dto.setUserId(investor.getUser().getId());
        return dto;
    }

    @Override
    public InvestorResponseDTO saveInvestor(InvestorRequestDTO investorRequestDTO) {
        User user = userRepository.findById(investorRequestDTO.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Investor investor = new Investor();
        investor.setCompanyName(investorRequestDTO.getCompanyName());
        investor.setInvestmentFocus(investorRequestDTO.getInvestmentFocus());
        investor.setTotalInvestmentCapacity(investorRequestDTO.getTotalInvestmentCapacity());
        investor.setUser(user);

        Investor savedInvestor = investorRepository.save(investor);
        return convertToDTO(savedInvestor);
    }

    @Override
    public List<InvestorResponseDTO> getAllInvestors() {
        return investorRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public InvestorResponseDTO getInvestorById(Long id) {
        Investor investor = investorRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Investor not found"));
        return convertToDTO(investor);
    }

    @Override
    public InvestorResponseDTO updateInvestor(Long id, InvestorRequestDTO investorRequestDTO) {
        Investor investor = investorRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Investor not found"));

        investor.setCompanyName(investorRequestDTO.getCompanyName());
        investor.setInvestmentFocus(investorRequestDTO.getInvestmentFocus());
        investor.setTotalInvestmentCapacity(investorRequestDTO.getTotalInvestmentCapacity());

        // Only update user if provided
        if (investorRequestDTO.getUserId() != null && !investorRequestDTO.getUserId().equals(investor.getUser().getId())) {
            User user = userRepository.findById(investorRequestDTO.getUserId())
                    .orElseThrow(() -> new RuntimeException("User not found"));
            investor.setUser(user);
        }

        Investor updatedInvestor = investorRepository.save(investor);
        return convertToDTO(updatedInvestor);
    }

    @Override
    public void deleteInvestor(Long id) {
        Investor investor = investorRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Investor not found"));
        investorRepository.delete(investor);
    }
}
