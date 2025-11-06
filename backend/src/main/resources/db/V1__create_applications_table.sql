-- V1: Create applications table
-- Migration script for Application Inventory database schema
-- Execute manually against appmaster_dev database

CREATE TABLE IF NOT EXISTS applications (
    application_id CHAR(36) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    vendor VARCHAR(255) NOT NULL,
    owner VARCHAR(255) NOT NULL,
    number_of_active_users INT DEFAULT 0 CHECK (number_of_active_users >= 0),
    number_of_allowed_users INT CHECK (number_of_allowed_users IS NULL OR number_of_allowed_users >= 0),
    yearly_cost DECIMAL(10,2) CHECK (yearly_cost IS NULL OR yearly_cost >= 0),
    status ENUM('ACTIVE', 'INACTIVE', 'DEPRECATED', 'UNDER_REVIEW', 'DELETED') NOT NULL DEFAULT 'ACTIVE',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,
    
    INDEX idx_name (name),
    INDEX idx_vendor (vendor),
    INDEX idx_status (status),
    INDEX idx_status_name (status, name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
