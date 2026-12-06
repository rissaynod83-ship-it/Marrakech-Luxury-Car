package com.supercar.security;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;

@Component
public class AdminAuth {

    @Value("${app.admin-token}")
    private String adminToken;

    /** Comparaison en temps constant pour éviter les attaques par timing. */
    public boolean isValid(String provided) {
        if (provided == null) return false;
        return MessageDigest.isEqual(
                provided.getBytes(StandardCharsets.UTF_8),
                adminToken.getBytes(StandardCharsets.UTF_8));
    }
}
