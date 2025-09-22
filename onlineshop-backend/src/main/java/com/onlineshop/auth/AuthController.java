package com.onlineshop.auth;

import com.onlineshop.auth.dto.AuthRequest;
import com.onlineshop.auth.dto.AuthResponse;
import com.onlineshop.auth.dto.SignupRequest;
import com.onlineshop.user.Role;
import com.onlineshop.user.User;
import com.onlineshop.user.UserRepository;
import jakarta.validation.Valid;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
public class AuthController {
    private final UserRepository userRepo;
    private final PasswordEncoder encoder;
    private final AuthenticationManager authManager;
    private final JwtService jwt;
    
    public AuthController(UserRepository userRepo, PasswordEncoder encoder,
                        AuthenticationManager authManager, JwtService jwt) {
        this.userRepo = userRepo;
        this.encoder = encoder;
        this.authManager = authManager;
        this.jwt = jwt;
    }
    
    @PostMapping("/signup")
    public AuthResponse signup(@Valid @RequestBody SignupRequest req) {
        if (userRepo.existsByEmail(req.getEmail())) {
            throw new RuntimeException("Email already used");
        }
        
        var user = User.builder()
            .email(req.getEmail())
            .password(encoder.encode(req.getPassword()))
            .role(Role.CUSTOMER)
            .name(req.getName())
            .address(req.getAddress())
            .city(req.getCity())
            .build();
        
        userRepo.save(user);
        String token = jwt.generateToken(user.getEmail());
        return new AuthResponse(token);
    }
    
    @PostMapping("/login")
    public AuthResponse login(@Valid @RequestBody AuthRequest req) {
        authManager.authenticate(new UsernamePasswordAuthenticationToken(req.getEmail(), req.getPassword()));
        String token = jwt.generateToken(req.getEmail());
        return new AuthResponse(token);
    }
}
