package com.architect.platform.service;

import com.architect.platform.model.Project;
import com.architect.platform.repository.ProjectRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class ProjectService {

    @Autowired
    private ProjectRepository projectRepository;

    public List<Project> getAllProjects() {
        return projectRepository.findAll();
    }

    public Optional<Project> getProjectById(String id) {
        return projectRepository.findById(id);
    }

    public List<Project> getProjectsByCategory(String category) {
        return projectRepository.findByCategory(category);
    }

    public List<Project> getProjectsByStatus(String status) {
        return projectRepository.findByStatus(status);
    }

    public List<Project> searchProjects(String query) {
        return projectRepository.findByTitleContainingIgnoreCase(query);
    }

    public Project createProject(Project project) {
        project.setCreatedAt(LocalDateTime.now());
        project.setUpdatedAt(LocalDateTime.now());
        return projectRepository.save(project);
    }

    public Project updateProject(String id, Project projectDetails) {
        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Project not found with id: " + id));

        project.setTitle(projectDetails.getTitle());
        project.setDescription(projectDetails.getDescription());
        project.setCategory(projectDetails.getCategory());
        project.setLocation(projectDetails.getLocation());
        project.setClient(projectDetails.getClient());
        project.setStatus(projectDetails.getStatus());
        project.setArea(projectDetails.getArea());
        project.setDuration(projectDetails.getDuration());
        project.setFeatures(projectDetails.getFeatures());
        project.setPhotoIds(projectDetails.getPhotoIds());
        project.setCoverImageUrl(projectDetails.getCoverImageUrl());
        project.setContext(projectDetails.getContext());
        project.setDesignProcess(projectDetails.getDesignProcess());
        project.setImpact(projectDetails.getImpact());
        project.setUpdatedAt(LocalDateTime.now());

        return projectRepository.save(project);
    }

    public void deleteProject(String id) {
        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Project not found with id: " + id));
        projectRepository.delete(project);
    }
}
