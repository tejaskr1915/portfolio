
package com.example.portfolio.controller;

import com.example.portfolio.model.Project;
import com.example.portfolio.repository.ProjectRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/projects")
@CrossOrigin(origins = "*")
public class ProjectController {
    private final ProjectRepository repo;

    public ProjectController(ProjectRepository repo) {
        this.repo = repo;
    }

    @GetMapping
    public List<Project> all() { return repo.findAll(); }

    @GetMapping("/{id}")
    public ResponseEntity<Project> get(@PathVariable Long id) {
        Optional<Project> p = repo.findById(id);
        return p.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Project> create(@RequestBody Project project, @RequestHeader(value = "X-ADMIN-TOKEN", required = false) String token) {
        // Simple token check: header X-ADMIN-TOKEN must equal value set in application.properties (demo)
        if (token == null || !token.equals(System.getProperty("admin.token", ""))) {
            return ResponseEntity.status(401).build();
        }
        Project saved = repo.save(project);
        return ResponseEntity.status(201).body(saved);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id, @RequestHeader(value = "X-ADMIN-TOKEN", required = false) String token) {
        if (token == null || !token.equals(System.getProperty("admin.token", ""))) {
            return ResponseEntity.status(401).build();
        }
        repo.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
