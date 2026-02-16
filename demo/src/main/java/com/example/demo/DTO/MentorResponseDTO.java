package com.example.demo.DTO;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonInclude.Include;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@JsonInclude(Include.NON_NULL)
public class MentorResponseDTO {
    private Long id;
    private String expertise;
    private int experienceYears;
    private String organization;
    private Long userId;
    private UserResponseDTO user;
    private List<StartupResponseDTO> startups;
}
