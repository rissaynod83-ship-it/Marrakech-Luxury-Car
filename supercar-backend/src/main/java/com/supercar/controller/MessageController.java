package com.supercar.controller;

import com.supercar.model.Message;
import com.supercar.repository.MessageRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;

@RestController
@RequestMapping("/api/messages")
@CrossOrigin(origins = "*")
public class MessageController {

    private final MessageRepository messageRepository;

    public MessageController(MessageRepository messageRepository) {
        this.messageRepository = messageRepository;
    }

    @PostMapping
    public ResponseEntity<?> create(@RequestBody Message m) {
        if (isBlank(m.getName()) || isBlank(m.getMessage()) || isBlank(m.getEmail()) || !m.getEmail().contains("@")) {
            return ResponseEntity.badRequest().body("Nom, email valide et message sont obligatoires");
        }
        m.setId(null);
        m.setCreatedAt(LocalDateTime.now());
        return ResponseEntity.status(HttpStatus.CREATED).body(messageRepository.save(m));
    }

    private boolean isBlank(String s) {
        return s == null || s.isBlank();
    }
}
