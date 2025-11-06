package com.appmaster.dto;

import com.appmaster.model.ApplicationStatus;
import jakarta.validation.constraints.*;

import java.math.BigDecimal;

/**
 * Data Transfer Object for updating an existing Application.
 * All fields are optional to support partial updates.
 */
public class ApplicationUpdateRequest {

    @Size(max = 255, message = "Name must not exceed 255 characters")
    private String name;

    @Size(max = 5000, message = "Description must not exceed 5000 characters")
    private String description;

    @Size(max = 255, message = "Vendor must not exceed 255 characters")
    private String vendor;

    @Size(max = 255, message = "Owner must not exceed 255 characters")
    private String owner;

    @Min(value = 0, message = "Number of active users must be non-negative")
    private Integer numberOfActiveUsers;

    @Min(value = 0, message = "Number of allowed users must be non-negative")
    private Integer numberOfAllowedUsers;

    @DecimalMin(value = "0.0", inclusive = true, message = "Yearly cost must be non-negative")
    @Digits(integer = 8, fraction = 2, message = "Yearly cost must have at most 8 integer digits and 2 decimal places")
    private BigDecimal yearlyCost;

    private ApplicationStatus status;

    // Constructors

    public ApplicationUpdateRequest() {
    }

    // Getters and Setters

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
}
