package com.example.demo.Service;

import com.example.demo.DTO.MentorRequestDTO;
import com.example.demo.DTO.MentorResponseDTO;
import com.example.demo.DTO.StartupResponseDTO;
import java.util.List;

public interface MentorService {
    MentorResponseDTO saveMentor(MentorRequestDTO mentorRequestDTO);
    List<MentorResponseDTO> getAllMentors();
    MentorResponseDTO getMentorById(Long id);
    MentorResponseDTO updateMentor(Long id, MentorRequestDTO mentorRequestDTO);
    void deleteMentor(Long id);
    void addStartupToMentor(Long mentorId, Long startupId);
    void removeStartupFromMentor(Long mentorId, Long startupId);
    List<StartupResponseDTO> getStartupsByMentorId(Long mentorId);
}
