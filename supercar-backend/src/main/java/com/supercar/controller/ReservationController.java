package com.supercar.controller;

import com.supercar.model.Reservation;
import com.supercar.repository.ReservationRepository;
import com.supercar.security.AdminAuth;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;

@RestController
@RequestMapping("/api/reservations")
@CrossOrigin(origins = "*")
public class ReservationController {

    private final ReservationRepository reservationRepository;
    private final AdminAuth adminAuth;

    public ReservationController(ReservationRepository reservationRepository, AdminAuth adminAuth) {
        this.reservationRepository = reservationRepository;
        this.adminAuth = adminAuth;
    }

    /** Liste complète: réservée à l'admin. */
    @GetMapping
    public ResponseEntity<?> getAll(@RequestHeader(value = "X-Admin-Token", required = false) String token) {
        if (!adminAuth.isValid(token)) return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        return ResponseEntity.ok(reservationRepository.findAllByOrderByCreatedAtDesc());
    }

    /** Création publique (le client réserve depuis le site). */
    @PostMapping
    public ResponseEntity<?> create(@RequestBody Reservation r) {
        if (isBlank(r.getCarName()) || isBlank(r.getCustomerName()) || isBlank(r.getPhone()) || r.getStartDate() == null) {
            return ResponseEntity.badRequest().body("Champs obligatoires manquants");
        }
        if (r.getEndDate() == null) {
            r.setEndDate(r.getStartDate());
        }
        if (r.getEndDate().isBefore(r.getStartDate())) {
            return ResponseEntity.badRequest().body("La date de fin doit être après la date de début");
        }
        if (r.getTotal() < 0) {
            return ResponseEntity.badRequest().body("Total invalide");
        }
        r.setId(null);
        r.setDays((int) ChronoUnit.DAYS.between(r.getStartDate(), r.getEndDate()) + 1);
        r.setCreatedAt(LocalDateTime.now());
        return ResponseEntity.status(HttpStatus.CREATED).body(reservationRepository.save(r));
    }

    private boolean isBlank(String s) {
        return s == null || s.isBlank();
    }
}
