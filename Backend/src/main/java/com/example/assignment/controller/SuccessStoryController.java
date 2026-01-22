package com.example.assignment.controller;

import com.example.assignment.model.SuccessStory;
import com.example.assignment.repository.SuccessStoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/success-stories")
@CrossOrigin(origins = "*")
public class SuccessStoryController {

    @Autowired
    private SuccessStoryRepository successStoryRepository;

    /**
     * Get all success stories
     */
    @GetMapping
    public ResponseEntity<List<SuccessStory>> getAllSuccessStories() {
        List<SuccessStory> stories = successStoryRepository.findAll();
        return ResponseEntity.ok(stories);
    }

    /**
     * Get a specific success story by ID
     */
    @GetMapping("/{id}")
    public ResponseEntity<SuccessStory> getSuccessStoryById(@PathVariable Long id) {
        Optional<SuccessStory> story = successStoryRepository.findById(id);
        if (story.isPresent()) {
            return ResponseEntity.ok(story.get());
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    /**
     * Create a new success story
     */
    @PostMapping
    public ResponseEntity<SuccessStory> createSuccessStory(@RequestBody SuccessStory successStory) {
        SuccessStory saved = successStoryRepository.save(successStory);
        return ResponseEntity.ok(saved);
    }

    /**
     * Update an existing success story
     */
    @PutMapping("/{id}")
    public ResponseEntity<SuccessStory> updateSuccessStory(@PathVariable Long id, @RequestBody SuccessStory successStory) {
        Optional<SuccessStory> existing = successStoryRepository.findById(id);
        if (existing.isPresent()) {
            successStory.setId(id);
            SuccessStory updated = successStoryRepository.save(successStory);
            return ResponseEntity.ok(updated);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    /**
     * Delete a success story
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSuccessStory(@PathVariable Long id) {
        if (successStoryRepository.existsById(id)) {
            successStoryRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        } else {
            return ResponseEntity.notFound().build();
        }
    }
}
