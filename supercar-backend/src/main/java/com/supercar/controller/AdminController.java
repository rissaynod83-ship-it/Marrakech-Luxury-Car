package com.supercar.controller;

import com.supercar.security.AdminAuth;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "*")
public class AdminController {

    private static final int MAX_FAILURES = 5;
    private static final long WINDOW_MS = 15 * 60 * 1000L;

    private final AdminAuth adminAuth;
    private final Map<String, Attempts> failures = new ConcurrentHashMap<>();

    public AdminController(AdminAuth adminAuth) {
        this.adminAuth = adminAuth;
    }

    @PostMapping("/login")
    public ResponseEntity<Void> login(@RequestBody Map<String, String> body, HttpServletRequest request) {
        String ip = request.getRemoteAddr();
        synchronized (failures) {
            Attempts a = failures.get(ip);
            if (a != null && System.currentTimeMillis() - a.windowStart < WINDOW_MS && a.count >= MAX_FAILURES) {
                return ResponseEntity.status(HttpStatus.TOO_MANY_REQUESTS).build();
            }
        }

        if (adminAuth.isValid(body.get("password"))) {
            failures.remove(ip);
            return ResponseEntity.ok().build();
        }

        synchronized (failures) {
            long now = System.currentTimeMillis();
            Attempts a = failures.get(ip);
            if (a == null || now - a.windowStart >= WINDOW_MS) {
                a = new Attempts(now);
                failures.put(ip, a);
            }
            a.count++;
        }
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
    }

    private static class Attempts {
        final long windowStart;
        int count;

        Attempts(long windowStart) {
            this.windowStart = windowStart;
        }
    }
}
