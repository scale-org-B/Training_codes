package com.security.demo.controller;

import com.security.demo.model.AuthRequest;
import com.security.demo.model.AuthResponse;
import com.security.demo.model.User;
import com.security.demo.service.UserService;
import com.security.demo.util.JwtUtil;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api")
public class UserController {

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private UserService userService;

    @Autowired
    private AuthenticationManager authenticationManager;

    // ---------- Public ----------

    @GetMapping("/public/hello")
    public String publicHello() {
        return "Hello World - Public!";
    }

    // ---------- Authenticated (USER or ADMIN) ----------

    @GetMapping("/user/hello")
    public String userHello() {
        return "Hello User - Authenticated!";
    }

    // ---------- ADMIN only ----------

    @GetMapping("/admin/hello")
    public String adminHello() {
        return "Hello Admin - Restricted!";
    }

    // ---------- Auth ----------

    @PostMapping("/register")
    public ResponseEntity<?> register(@Valid @RequestBody AuthRequest request,
                                       @RequestParam(defaultValue = "USER") String role) {
        try {
            User created = userService.register(request.getUsername(), request.getPassword(), role);
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(Map.of("username", created.getUsername(), "role", created.getRole()));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestBody AuthRequest request) {
        try {
            // Delegates credential checking to Spring Security's AuthenticationManager,
            // which uses the BCryptPasswordEncoder to compare the raw password against the stored hash.
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(request.getUsername(), request.getPassword())
            );
        } catch (BadCredentialsException e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("error", "Invalid credentials"));
        }

        String token = jwtUtil.generateToken(request.getUsername());
        return ResponseEntity.ok(new AuthResponse(token));
    }
}
