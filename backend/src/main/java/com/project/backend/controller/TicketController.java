package com.project.backend.controller;

import com.project.backend.dto.CreateTicketRequest;
import com.project.backend.model.Ticket;
import com.project.backend.service.TicketService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tickets")
@CrossOrigin(origins = "http://localhost:5173")
public class TicketController {

    private final TicketService service;

    public TicketController(TicketService service) {
        this.service = service;
    }

    @GetMapping
    public List<Ticket> getAll() {
        return service.getAll();
    }

    @PostMapping("/predict")
    public Ticket create(@RequestBody CreateTicketRequest req) {
        return service.create(req);
    }
}
