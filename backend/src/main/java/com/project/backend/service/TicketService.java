package com.project.backend.service;

import com.project.backend.dto.CreateTicketRequest;
import com.project.backend.model.Ticket;
import com.project.backend.repository.TicketRepository;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class TicketService {

    private final TicketRepository repo;
    private final Map<String, Integer> scores = new HashMap<>();

    public TicketService(TicketRepository repo) {
        this.repo = repo;

        scores.put("urgent", 5);
        scores.put("down", 5);
        scores.put("error", 4);
        scores.put("failed", 4);
        scores.put("payment", 3);
        scores.put("issue", 1);
        scores.put("delay", 1);
    }

    public List<Ticket> getAll() {
        return repo.findAll();
    }

    public Ticket create(CreateTicketRequest req) {
        String priority = predict(req.getTitle() + " " + req.getDescription());
        Ticket ticket = new Ticket(req.getTitle(), req.getDescription(), priority);
        return repo.save(ticket);
    }

    private String predict(String text) {
        String lower = text.toLowerCase();
        int score = 0;

        for (String key : scores.keySet()) {
            if (lower.contains(key)) {
                score += scores.get(key);
            }
        }

        if (score >= 7) return "HIGH";
        if (score >= 3) return "MEDIUM";
        return "LOW";
    }
}
