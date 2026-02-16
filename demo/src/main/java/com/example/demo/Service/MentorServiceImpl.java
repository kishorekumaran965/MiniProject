package com.example.demo.Service;

import com.example.demo.DTO.MentorRequestDTO;
import com.example.demo.DTO.MentorResponseDTO;
import com.example.demo.DTO.StartupResponseDTO;
import com.example.demo.Entity.Mentor;
import com.example.demo.Entity.Startup;
import com.example.demo.Entity.User;
import com.example.demo.Repositary.MentorRepositary;
import com.example.demo.Repositary.StartupRepositary;
import com.example.demo.Repositary.UserRepositary;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class MentorServiceImpl implements MentorService {

    private final MentorRepositary mentorRepository;
    private final UserRepositary userRepository;
    private final StartupRepositary startupRepository;

    private MentorResponseDTO convertToDTO(Mentor mentor) {
        MentorResponseDTO dto = new MentorResponseDTO();
        dto.setId(mentor.getId());
        dto.setExpertise(mentor.getExpertise());
        dto.setExperienceYears(mentor.getExperienceYears());
        dto.setOrganization(mentor.getOrganization());
        dto.setUserId(mentor.getUser().getId());

        // Convert startups to DTO without mentors to avoid circular reference
        List<StartupResponseDTO> startupDTOs = mentor.getStartups().stream()
                .map(startup -> {
                    StartupResponseDTO startupDTO = new StartupResponseDTO();
                    startupDTO.setId(startup.getId());
                    startupDTO.setName(startup.getName());
                    startupDTO.setSector(startup.getSector());
                    startupDTO.setStage(startup.getStage());
                    startupDTO.setUserId(startup.getFounder().getId());
                    return startupDTO;
                })
                .collect(Collectors.toList());
        dto.setStartups(startupDTOs);
        return dto;
    }

    @Override
    public MentorResponseDTO saveMentor(MentorRequestDTO mentorRequestDTO) {
        User user = userRepository.findById(mentorRequestDTO.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Mentor mentor = new Mentor();
        mentor.setExpertise(mentorRequestDTO.getExpertise());
        mentor.setExperienceYears(mentorRequestDTO.getExperienceYears());
        mentor.setOrganization(mentorRequestDTO.getOrganization());
        mentor.setUser(user);
        mentor.setStartups(new java.util.ArrayList<>());

        Mentor savedMentor = mentorRepository.save(mentor);
        return convertToDTO(savedMentor);
    }

    @Override
    public List<MentorResponseDTO> getAllMentors() {
        return mentorRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public MentorResponseDTO getMentorById(Long id) {
        Mentor mentor = mentorRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Mentor not found"));
        return convertToDTO(mentor);
    }

    @Override
    public MentorResponseDTO updateMentor(Long id, MentorRequestDTO mentorRequestDTO) {
        Mentor mentor = mentorRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Mentor not found"));

        mentor.setExpertise(mentorRequestDTO.getExpertise());
        mentor.setExperienceYears(mentorRequestDTO.getExperienceYears());
        mentor.setOrganization(mentorRequestDTO.getOrganization());

        // Only update user if provided
        if (mentorRequestDTO.getUserId() != null && !mentorRequestDTO.getUserId().equals(mentor.getUser().getId())) {
            User user = userRepository.findById(mentorRequestDTO.getUserId())
                    .orElseThrow(() -> new RuntimeException("User not found"));
            mentor.setUser(user);
        }

        Mentor updatedMentor = mentorRepository.save(mentor);
        return convertToDTO(updatedMentor);
    }

    @Override
    public void deleteMentor(Long id) {
        Mentor mentor = mentorRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Mentor not found"));
        mentorRepository.delete(mentor);
    }

    @Override
    public void addStartupToMentor(Long mentorId, Long startupId) {
        Mentor mentor = mentorRepository.findById(mentorId)
                .orElseThrow(() -> new RuntimeException("Mentor not found"));
        Startup startup = startupRepository.findById(startupId)
                .orElseThrow(() -> new RuntimeException("Startup not found"));

        if (!mentor.getStartups().contains(startup)) {
            mentor.getStartups().add(startup);
            mentorRepository.save(mentor);
        }
    }

    @Override
    public void removeStartupFromMentor(Long mentorId, Long startupId) {
        Mentor mentor = mentorRepository.findById(mentorId)
                .orElseThrow(() -> new RuntimeException("Mentor not found"));
        Startup startup = startupRepository.findById(startupId)
                .orElseThrow(() -> new RuntimeException("Startup not found"));

        mentor.getStartups().remove(startup);
        mentorRepository.save(mentor);
    }

    @Override
    public List<StartupResponseDTO> getStartupsByMentorId(Long mentorId) {
        Mentor mentor = mentorRepository.findById(mentorId)
                .orElseThrow(() -> new RuntimeException("Mentor not found"));

        return mentor.getStartups().stream()
                .map(startup -> {
                    StartupResponseDTO dto = new StartupResponseDTO();
                    dto.setId(startup.getId());
                    dto.setName(startup.getName());
                    dto.setSector(startup.getSector());
                    dto.setStage(startup.getStage());
                    dto.setUserId(startup.getFounder().getId());
                    return dto;
                })
                .collect(Collectors.toList());
    }
}
