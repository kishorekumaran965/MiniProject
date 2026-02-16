package com.example.demo.Controller;

import com.example.demo.DTO.MentorRequestDTO;
import com.example.demo.DTO.MentorResponseDTO;
import com.example.demo.DTO.StartupResponseDTO;
import com.example.demo.Service.MentorService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/mentors")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class MentorController {

    private final MentorService mentorService;

    @PostMapping
    public MentorResponseDTO createMentor(@RequestBody MentorRequestDTO mentorRequestDTO) {
        return mentorService.saveMentor(mentorRequestDTO);
    }

    @GetMapping
    public List<MentorResponseDTO> getAllMentors() {
        return mentorService.getAllMentors();
    }

    @GetMapping("/{id}")
    public MentorResponseDTO getMentorById(@PathVariable Long id) {
        return mentorService.getMentorById(id);
    }

    @PutMapping("/{id}")
    public MentorResponseDTO updateMentor(@PathVariable Long id, @RequestBody MentorRequestDTO mentorRequestDTO) {
        return mentorService.updateMentor(id, mentorRequestDTO);
    }

    @DeleteMapping("/{id}")
    public void deleteMentor(@PathVariable Long id) {
        mentorService.deleteMentor(id);
    }

    @PostMapping("/{mentorId}/startups/{startupId}")
    public void addStartupToMentor(@PathVariable Long mentorId, @PathVariable Long startupId) {
        mentorService.addStartupToMentor(mentorId, startupId);
    }

    @DeleteMapping("/{mentorId}/startups/{startupId}")
    public void removeStartupFromMentor(@PathVariable Long mentorId, @PathVariable Long startupId) {
        mentorService.removeStartupFromMentor(mentorId, startupId);
    }

    @GetMapping("/{mentorId}/startups")
    public List<StartupResponseDTO> getStartupsByMentor(@PathVariable Long mentorId) {
        return mentorService.getStartupsByMentorId(mentorId);
    }
}
