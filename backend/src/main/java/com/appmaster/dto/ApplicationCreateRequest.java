package com.appmaster.dto;

import jakarta.validation.constraints.*;

import java.math.BigDecimal;

/**
 * Data Transfer Object for creating a new Application.
 * Contains validation rules for required fields.
 */
public class ApplicationCreateRequest {

    @NotBlank(message = "Name is required")
    @Size(max = 255, message = "Name must not exceed 255 characters")
    private String name;

    @Size(max = 5000, message = "Description must not exceed 5000 characters")
    private String description;

    @NotBlank(message = "Vendor is required")
    @Size(max = 255, message = "Vendor must not exceed 255 characters")
    private String vendor;

    @NotBlank(message = "Owner is required")
    @Size(max = 255, message = "Owner must not exceed 255 characters")
    private String owner;

    @Min(value = 0, message = "Number of active users must be non-negative")
    private Integer numberOfActiveUsers = 0;

    @Min(value = 0, message = "Number of allowed users must be non-negative")
    private Integer numberOfAllowedUsers;

    @DecimalMin(value = "0.0", inclusive = true, message = "Yearly cost must be non-negative")
    @Digits(integer = 8, fraction = 2, message = "Yearly cost must have at most 8 integer digits and 2 decimal places")
    private BigDecimal yearlyCost;

    // Constructors

    public ApplicationCreateRequest() {
    }

    public ApplicationCreateRequest(String name, String vendor, String owner) {
        this.name = name;
        this.vendor = vendor;
        this.owner = owner;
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
}
