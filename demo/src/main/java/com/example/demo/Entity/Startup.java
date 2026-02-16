package com.example.demo.Entity;

import java.util.ArrayList;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.JoinTable;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Startup {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    private String sector;

    private String stage; // Idea / Prototype / Scaling

    @ManyToOne
    @JoinColumn(name = "founder_id")
    private User founder;

    @JsonIgnore
    @OneToMany(mappedBy = "startup", cascade = CascadeType.ALL, fetch = FetchType.EAGER)
    private List<Funding> fundings = new ArrayList<>();

    @ManyToMany(mappedBy = "startups", fetch = FetchType.EAGER)
    private List<Mentor> mentors = new ArrayList<>();
}
