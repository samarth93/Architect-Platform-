package com.architect.platform.repository;

import com.architect.platform.model.Photo;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PhotoRepository extends MongoRepository<Photo, String> {
    List<Photo> findByProjectId(String projectId);
    List<Photo> findByType(String type);
}
