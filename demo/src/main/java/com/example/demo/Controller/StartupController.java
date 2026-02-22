package com.example.demo.Controller;

import com.example.demo.DTO.StartupRequestDTO;
import com.example.demo.DTO.StartupResponseDTO;
import com.example.demo.DTO.FundingResponseDTO;
import com.example.demo.Service.StartupService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/startups")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class StartupController {

    private final StartupService startupService;

    @PostMapping
    public StartupResponseDTO createStartup(@RequestBody StartupRequestDTO dto) {
        return startupService.saveStartup(dto);
    }

    @GetMapping
    public List<StartupResponseDTO> getAllStartups() {
        return startupService.getAllStartups();
    }

    @GetMapping("/{id}")
    public StartupResponseDTO getStartupById(@PathVariable Long id) {
        return startupService.getStartupById(id);
    }

    @PutMapping("/{id}")
    public StartupResponseDTO updateStartup(@PathVariable Long id, @RequestBody StartupRequestDTO dto) {
        return startupService.updateStartup(id, dto);
    }

    @DeleteMapping("/{id}")
    public void deleteStartup(@PathVariable Long id) {
        startupService.deleteStartup(id);
    }

    @GetMapping("/{id}/fundings")
    public List<FundingResponseDTO> getStartupFundings(@PathVariable Long id) {
        return startupService.getFundingsByStartupId(id);
    }

    @PutMapping("/{id}/mentor/{mentorId}")
    public StartupResponseDTO assignMentor(@PathVariable Long id, @PathVariable Long mentorId) {
        return startupService.assignMentor(id, mentorId);
    }
}
