package com.appmaster.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

/**
 * Application entity representing a software application in the company inventory.
 * Maps to the 'applications' table in the database.
 */
@Entity
@Table(name = "applications", indexes = {
    @Index(name = "idx_name", columnList = "name"),
    @Index(name = "idx_vendor", columnList = "vendor"),
    @Index(name = "idx_status", columnList = "status"),
    @Index(name = "idx_status_name", columnList = "status, name")
})
public class Application {

    @Id
    @Column(name = "application_id", length = 36, nullable = false)
    private String applicationId;

    @NotBlank(message = "Name is required")
    @Size(max = 255, message = "Name must not exceed 255 characters")
    @Column(name = "name", nullable = false, length = 255)
    private String name;

    @Column(name = "description", columnDefinition = "TEXT")
    private String description;

    @NotBlank(message = "Vendor is required")
    @Size(max = 255, message = "Vendor must not exceed 255 characters")
    @Column(name = "vendor", nullable = false, length = 255)
    private String vendor;

    @NotBlank(message = "Owner is required")
    @Size(max = 255, message = "Owner must not exceed 255 characters")
    @Column(name = "owner", nullable = false, length = 255)
    private String owner;

    @Min(value = 0, message = "Number of active users must be non-negative")
    @Column(name = "number_of_active_users")
    private Integer numberOfActiveUsers = 0;

    @Min(value = 0, message = "Number of allowed users must be non-negative")
    @Column(name = "number_of_allowed_users")
    private Integer numberOfAllowedUsers;

    @DecimalMin(value = "0.0", inclusive = true, message = "Yearly cost must be non-negative")
    @Digits(integer = 8, fraction = 2, message = "Yearly cost must have at most 8 integer digits and 2 decimal places")
    @Column(name = "yearly_cost", precision = 10, scale = 2)
    private BigDecimal yearlyCost;

    @NotNull(message = "Status is required")
    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false, length = 20)
    private ApplicationStatus status = ApplicationStatus.ACTIVE;

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;

    @Column(name = "deleted_at")
    private LocalDateTime deletedAt;

    /**
     * Default constructor.
     */
    public Application() {
        this.applicationId = UUID.randomUUID().toString();
    }

    /**
     * Constructor with required fields.
     */
    public Application(String name, String vendor, String owner) {
        this();
        this.name = name;
        this.vendor = vendor;
        this.owner = owner;
    }

    // Getters and Setters

    public String getApplicationId() {
        return applicationId;
    }

    public void setApplicationId(String applicationId) {
        this.applicationId = applicationId;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getVendor() {
        return vendor;
    }

    public void setVendor(String vendor) {
        this.vendor = vendor;
    }

    public String getOwner() {
        return owner;
    }

    public void setOwner(String owner) {
        this.owner = owner;
    }

    public Integer getNumberOfActiveUsers() {
        return numberOfActiveUsers;
    }

    public void setNumberOfActiveUsers(Integer numberOfActiveUsers) {
        this.numberOfActiveUsers = numberOfActiveUsers;
    }

    public Integer getNumberOfAllowedUsers() {
        return numberOfAllowedUsers;
    }

    public void setNumberOfAllowedUsers(Integer numberOfAllowedUsers) {
        this.numberOfAllowedUsers = numberOfAllowedUsers;
    }

    public BigDecimal getYearlyCost() {
        return yearlyCost;
    }

    public void setYearlyCost(BigDecimal yearlyCost) {
        this.yearlyCost = yearlyCost;
    }

    public ApplicationStatus getStatus() {
        return status;
    }

    public void setStatus(ApplicationStatus status) {
        this.status = status;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }

    public LocalDateTime getDeletedAt() {
        return deletedAt;
    }

    public void setDeletedAt(LocalDateTime deletedAt) {
        this.deletedAt = deletedAt;
    }
}
