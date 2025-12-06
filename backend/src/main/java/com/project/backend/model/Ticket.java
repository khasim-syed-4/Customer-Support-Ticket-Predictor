

package com.project.backend.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.Instant;

@Document(collection = "tickets")
public class Ticket {

    @Id
    private String id;

    private String title;
    private String description;
    private String predictedPriority;
    private Instant createdAt;

    public Ticket() {}

    public Ticket(String title, String description, String predictedPriority) {
        this.title = title;
        this.description = description;
        this.predictedPriority = predictedPriority;
        this.createdAt = Instant.now();
    }

    // GETTERS & SETTERS
    public String getId() { return id; }
    public String getTitle() { return title; }
    public String getDescription() { return description; }
    public String getPredictedPriority() { return predictedPriority; }
    public Instant getCreatedAt() { return createdAt; }

    public void setId(String id) { this.id = id; }
    public void setTitle(String title) { this.title = title; }
    public void setDescription(String description) { this.description = description; }
    public void setPredictedPriority(String predictedPriority) { this.predictedPriority = predictedPriority; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
}
