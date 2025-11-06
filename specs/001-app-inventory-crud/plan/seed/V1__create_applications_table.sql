-- V1: Create applications table
-- Application Inventory schema initialization

CREATE TABLE applications (
    application_id CHAR(36) PRIMARY KEY COMMENT 'UUID primary key',
    name VARCHAR(255) NOT NULL COMMENT 'Application name',
    description TEXT COMMENT 'Detailed description of the application',
    vendor VARCHAR(255) NOT NULL COMMENT 'Software vendor or provider',
    owner VARCHAR(255) NOT NULL COMMENT 'Responsible department or person',
    number_of_active_users INT DEFAULT 0 CHECK (number_of_active_users >= 0) COMMENT 'Current active user count',
    number_of_allowed_users INT CHECK (number_of_allowed_users IS NULL OR number_of_allowed_users >= 0) COMMENT 'License limit (NULL = unlimited)',
    yearly_cost DECIMAL(10,2) CHECK (yearly_cost IS NULL OR yearly_cost >= 0) COMMENT 'Annual cost in currency units with 2 decimal places',
    status ENUM('Active', 'Inactive', 'Deprecated', 'Under Review', 'Deleted') NOT NULL DEFAULT 'Active' COMMENT 'Application lifecycle status',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT 'Record creation timestamp',
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT 'Last modification timestamp',
    deleted_at TIMESTAMP NULL COMMENT 'Soft-delete timestamp (set when status = Deleted)',
    
    -- Indexes for search and filtering performance
    INDEX idx_name (name),
    INDEX idx_vendor (vendor),
    INDEX idx_status (status),
    INDEX idx_status_name (status, name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Application inventory table';
