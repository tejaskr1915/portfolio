
package com.example.portfolio.controller;

import com.example.portfolio.model.ContactMessage;
import com.example.portfolio.repository.ContactMessageRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/contact")
@CrossOrigin(origins = "*")
public class ContactController {
    private final ContactMessageRepository repo;
    public ContactController(ContactMessageRepository repo) { this.repo = repo; }

    @PostMapping
    public ResponseEntity<?> submit(@RequestBody ContactMessage msg) {
        repo.save(msg);
        return ResponseEntity.ok(Map.of("status","ok"));
    }
}
