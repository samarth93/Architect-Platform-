package com.architect.platform.repository;

import com.architect.platform.model.Project;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProjectRepository extends MongoRepository<Project, String> {
    List<Project> findByCategory(String category);
    List<Project> findByStatus(String status);
    List<Project> findByTitleContainingIgnoreCase(String title);
}
