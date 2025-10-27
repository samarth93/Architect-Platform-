package com.architect.platform.service;

import com.architect.platform.model.Photo;
import com.architect.platform.repository.PhotoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class PhotoService {

    @Autowired
    private PhotoRepository photoRepository;

    public List<Photo> getAllPhotos() {
        return photoRepository.findAll();
    }

    public Optional<Photo> getPhotoById(String id) {
        return photoRepository.findById(id);
    }

    public List<Photo> getPhotosByProjectId(String projectId) {
        return photoRepository.findByProjectId(projectId);
    }

    public List<Photo> getPhotosByType(String type) {
        return photoRepository.findByType(type);
    }

    public Photo uploadPhoto(Photo photo) {
        photo.setUploadedAt(LocalDateTime.now());
        return photoRepository.save(photo);
    }

    public void deletePhoto(String id) {
        Photo photo = photoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Photo not found with id: " + id));
        photoRepository.delete(photo);
    }
}
