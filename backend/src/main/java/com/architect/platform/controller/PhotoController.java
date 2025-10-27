package com.architect.platform.controller;

import com.architect.platform.model.Photo;
import com.architect.platform.service.PhotoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/photos")
@CrossOrigin(origins = "*", maxAge = 3600)
public class PhotoController {

    @Autowired
    private PhotoService photoService;

    @GetMapping
    public ResponseEntity<List<Photo>> getAllPhotos() {
        return ResponseEntity.ok(photoService.getAllPhotos());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Photo> getPhotoById(@PathVariable String id) {
        return photoService.getPhotoById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/project/{projectId}")
    public ResponseEntity<List<Photo>> getPhotosByProjectId(@PathVariable String projectId) {
        return ResponseEntity.ok(photoService.getPhotosByProjectId(projectId));
    }

    @GetMapping("/type/{type}")
    public ResponseEntity<List<Photo>> getPhotosByType(@PathVariable String type) {
        return ResponseEntity.ok(photoService.getPhotosByType(type));
    }

    @PostMapping("/upload")
    @PreAuthorize("hasRole('ADMIN') or hasRole('SUPER_ADMIN')")
    public ResponseEntity<Photo> uploadPhoto(@RequestBody Photo photo) {
        Photo uploadedPhoto = photoService.uploadPhoto(photo);
        return ResponseEntity.status(HttpStatus.CREATED).body(uploadedPhoto);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('SUPER_ADMIN')")
    public ResponseEntity<?> deletePhoto(@PathVariable String id) {
        try {
            photoService.deletePhoto(id);
            return ResponseEntity.ok().build();
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }
}
