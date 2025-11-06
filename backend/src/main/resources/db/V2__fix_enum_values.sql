-- Fix enum values to match Java enum names (uppercase with underscores)
-- JPA @Enumerated(EnumType.STRING) stores enum names, not display names

UPDATE applications SET status = 'ACTIVE' WHERE status = 'Active';
UPDATE applications SET status = 'INACTIVE' WHERE status = 'Inactive';
UPDATE applications SET status = 'DEPRECATED' WHERE status = 'Deprecated';
UPDATE applications SET status = 'UNDER_REVIEW' WHERE status = 'Under Review';
UPDATE applications SET status = 'DELETED' WHERE status = 'Deleted';

COMMIT