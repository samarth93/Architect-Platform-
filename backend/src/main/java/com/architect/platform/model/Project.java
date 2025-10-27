package com.architect.platform.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "projects")
public class Project {
    
    @Id
    private String id;
    
    private String title;
    private String description;
    private String category;
    private String location;
    private String client;
    private String status; // e.g., "Completed", "In Progress", "Planning"
    private Double area; // in square meters or feet
    private String duration;
    private List<String> features;
    private List<String> photoIds;
    private String coverImageUrl;
    
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    
    // Case study fields
    private String context;
    private String designProcess;
    private String impact;
}
