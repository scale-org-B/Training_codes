package com.security.demo.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

/**
 * Kept separate from SecurityConfig on purpose: UserService (and therefore
 * JwtAuthFilter, and therefore SecurityConfig) depends on PasswordEncoder.
 * If this bean lived inside SecurityConfig, creating SecurityConfig would
 * require JwtAuthFilter -> UserService -> PasswordEncoder -> SecurityConfig,
 * a circular reference. Defining it in its own tiny config class breaks the cycle.
 */
@Configuration
public class PasswordEncoderConfig {

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}
