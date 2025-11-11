
package com.example.portfolio.controller;

import com.example.portfolio.model.Admin;
import com.example.portfolio.repository.AdminRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {
    private final AdminRepository adminRepo;

    public AuthController(AdminRepository adminRepo) { this.adminRepo = adminRepo; }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String,String> body) {
        String username = body.get("username");
        String password = body.get("password");
        if (username == null || password == null) return ResponseEntity.badRequest().body(Map.of("error","username & password required"));
        return adminRepo.findByUsername(username)
                .map(admin -> {
                    // demo: compare plaintext (replace with bcrypt in production)
                    if (password.equals(admin.getPasswordHash())) {
                        // return a simple token (not JWT) — set admin.token system property before running or default in application.properties
                        String token = System.getProperty("admin.token", "demo-token");
                        return ResponseEntity.ok(Map.of("token", token));
                    } else {
                        return ResponseEntity.status(401).body(Map.of("error","invalid credentials"));
                    }
                }).orElse(ResponseEntity.status(401).body(Map.of("error","invalid credentials")));
    }
}
