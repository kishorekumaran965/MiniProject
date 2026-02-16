package com.example.demo.Controller;

import com.example.demo.DTO.InvestorRequestDTO;
import com.example.demo.DTO.InvestorResponseDTO;
import com.example.demo.Service.InvestorService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/investors")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class InvestorController {

    private final InvestorService investorService;

    @PostMapping
    public InvestorResponseDTO createInvestor(@RequestBody InvestorRequestDTO investorRequestDTO) {
        return investorService.saveInvestor(investorRequestDTO);
    }

    @GetMapping
    public List<InvestorResponseDTO> getAllInvestors() {
        return investorService.getAllInvestors();
    }

    @GetMapping("/{id}")
    public InvestorResponseDTO getInvestorById(@PathVariable Long id) {
        return investorService.getInvestorById(id);
    }

    @PutMapping("/{id}")
    public InvestorResponseDTO updateInvestor(@PathVariable Long id, @RequestBody InvestorRequestDTO investorRequestDTO) {
        return investorService.updateInvestor(id, investorRequestDTO);
    }

    @DeleteMapping("/{id}")
    public void deleteInvestor(@PathVariable Long id) {
        investorService.deleteInvestor(id);
    }
}
