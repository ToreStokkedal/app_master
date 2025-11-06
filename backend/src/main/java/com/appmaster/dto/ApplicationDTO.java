package com.appmaster.dto;

import com.appmaster.model.ApplicationStatus;

import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * Data Transfer Object for Application entity.
 * Used for API responses to clients.
 */
public class ApplicationDTO {

    private String applicationId;
    private String name;
    private String description;
    private String vendor;
    private String owner;
    private Integer numberOfActiveUsers;
    private Integer numberOfAllowedUsers;
    private BigDecimal yearlyCost;
    private ApplicationStatus status;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private LocalDateTime deletedAt;

    // Constructors

    public ApplicationDTO() {
    }

    public ApplicationDTO(String applicationId, String name, String description, String vendor,
                          String owner, Integer numberOfActiveUsers, Integer numberOfAllowedUsers,
                          BigDecimal yearlyCost, ApplicationStatus status, LocalDateTime createdAt,
                          LocalDateTime updatedAt, LocalDateTime deletedAt) {
        this.applicationId = applicationId;
        this.name = name;
        this.description = description;
        this.vendor = vendor;
        this.owner = owner;
        this.numberOfActiveUsers = numberOfActiveUsers;
        this.numberOfAllowedUsers = numberOfAllowedUsers;
        this.yearlyCost = yearlyCost;
        this.status = status;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.deletedAt = deletedAt;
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
