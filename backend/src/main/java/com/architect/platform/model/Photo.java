package com.architect.platform.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "photos")
public class Photo {
    
    @Id
    private String id;
    
    private String projectId;
    private String filename;
    private String url;
    private String description;
    private String type; // e.g., "exterior", "interior", "blueprint", "render"
    private Long fileSize;
    private Integer width;
    private Integer height;
    
    private LocalDateTime uploadedAt;
}
