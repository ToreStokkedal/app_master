-- Active: 1761071417328@@127.0.0.1@3306@appmaster_dev
-- Seed data for Application Inventory
-- Insert 25 sample applications with varied attributes for testing

-- Active Applications
INSERT INTO applications (application_id, name, description, vendor, owner, number_of_active_users, number_of_allowed_users, yearly_cost, status) VALUES
('550e8400-e29b-41d4-a716-446655440001', 'Salesforce CRM', 'Customer relationship management platform for sales teams', 'Salesforce', 'Sales Department', 45, 50, 12000.00, 'ACTIVE'),
('550e8400-e29b-41d4-a716-446655440002', 'Microsoft Office 365', 'Productivity suite including Word, Excel, PowerPoint', 'Microsoft', 'IT Department', 150, 200, 18000.00, 'ACTIVE'),
('550e8400-e29b-41d4-a716-446655440003', 'Slack', 'Team collaboration and messaging platform', 'Slack Technologies', 'IT Department', 120, 150, 8000.00, 'ACTIVE'),
('550e8400-e29b-41d4-a716-446655440004', 'Zoom', 'Video conferencing and virtual meetings', 'Zoom Video Communications', 'IT Department', 100, 100, 15000.00, 'ACTIVE'),
('550e8400-e29b-41d4-a716-446655440005', 'Jira', 'Project management and issue tracking for agile teams', 'Atlassian', 'Engineering Department', 75, 100, 9500.00, 'ACTIVE'),
('550e8400-e29b-41d4-a716-446655440006', 'GitHub Enterprise', 'Version control and collaboration platform', 'GitHub', 'Engineering Department', 80, 100, 21000.00, 'ACTIVE'),
('550e8400-e29b-41d4-a716-446655440007', 'Adobe Creative Cloud', 'Design and multimedia software suite', 'Adobe', 'Marketing Department', 25, 30, 16000.00, 'ACTIVE'),
('550e8400-e29b-41d4-a716-446655440008', 'Tableau', 'Business intelligence and data visualization', 'Salesforce', 'Analytics Team', 15, 20, 14000.00, 'ACTIVE'),
('550e8400-e29b-41d4-a716-446655440009', 'Workday HCM', 'Human capital management and HR platform', 'Workday', 'HR Department', 200, NULL, 45000.00, 'ACTIVE'),
('550e8400-e29b-41d4-a716-446655440010', 'Zendesk', 'Customer support and ticketing system', 'Zendesk', 'Customer Support', 35, 50, 7200.00, 'ACTIVE'),
('550e8400-e29b-41d4-a716-446655440011', 'Asana', 'Work management and team collaboration tool', 'Asana', 'Operations Team', 60, 75, 5400.00, 'ACTIVE'),
('550e8400-e29b-41d4-a716-446655440012', 'DocuSign', 'Electronic signature and document management', 'DocuSign', 'Legal Department', 40, 50, 6000.00, 'ACTIVE'),
('550e8400-e29b-41d4-a716-446655440013', 'QuickBooks Online', 'Accounting and financial management software', 'Intuit', 'Finance Department', 10, 10, 4800.00, 'ACTIVE'),
('550e8400-e29b-41d4-a716-446655440014', 'HubSpot Marketing', 'Marketing automation and CRM platform', 'HubSpot', 'Marketing Department', 30, 40, 18000.00, 'ACTIVE'),
('550e8400-e29b-41d4-a716-446655440015', 'Figma', 'Collaborative interface design tool', 'Figma', 'Design Team', 20, 25, 4500.00, 'ACTIVE');

-- Inactive Applications
INSERT INTO applications (application_id, name, description, vendor, owner, number_of_active_users, number_of_allowed_users, yearly_cost, status) VALUES
('550e8400-e29b-41d4-a716-446655440016', 'Trello', 'Visual project management boards', 'Atlassian', 'Marketing Department', 0, 50, 3600.00, 'INACTIVE'),
('550e8400-e29b-41d4-a716-446655440017', 'Dropbox Business', 'Cloud file storage and collaboration', 'Dropbox', 'IT Department', 0, 100, 12000.00, 'INACTIVE'),
('550e8400-e29b-41d4-a716-446655440018', 'Skype for Business', 'Enterprise communication platform', 'Microsoft', 'IT Department', 0, 150, 0.00, 'INACTIVE');

-- Deprecated Applications
INSERT INTO applications (application_id, name, description, vendor, owner, number_of_active_users, number_of_allowed_users, yearly_cost, status) VALUES
('550e8400-e29b-41d4-a716-446655440019', 'Lotus Notes', 'Legacy email and collaboration suite', 'IBM', 'IT Department', 5, 100, 8000.00, 'DEPRECATED'),
('550e8400-e29b-41d4-a716-446655440020', 'OnPremise SharePoint 2013', 'Legacy document management system', 'Microsoft', 'IT Department', 10, NULL, 15000.00, 'DEPRECATED');

-- Under Review Applications
INSERT INTO applications (application_id, name, description, vendor, owner, number_of_active_users, number_of_allowed_users, yearly_cost, status) VALUES
('550e8400-e29b-41d4-a716-446655440021', 'Notion', 'All-in-one workspace for notes and collaboration', 'Notion Labs', 'Operations Team', 25, 50, 4000.00, 'UNDER_REVIEW'),
('550e8400-e29b-41d4-a716-446655440022', 'Monday.com', 'Work operating system for team management', 'monday.com', 'Project Management Office', 30, 40, 6000.00, 'UNDER_REVIEW'),
('550e8400-e29b-41d4-a716-446655440023', 'Miro', 'Online collaborative whiteboard platform', 'Miro', 'Design Team', 15, 25, 3600.00, 'UNDER_REVIEW');

-- Deleted Applications (soft-deleted, should not appear in default searches)
INSERT INTO applications (application_id, name, description, vendor, owner, number_of_active_users, number_of_allowed_users, yearly_cost, status, deleted_at) VALUES
('550e8400-e29b-41d4-a716-446655440024', 'Legacy CRM', 'Old customer management system replaced by Salesforce', 'Unknown Vendor', 'Sales Department', 0, 50, 5000.00, 'DELETED', '2024-06-15 10:30:00'),
('550e8400-e29b-41d4-a716-446655440025', 'Old Project Tracker', 'Retired project management tool', 'Legacy Systems Inc', 'Engineering Department', 0, 100, 2000.00, 'DELETED', '2024-08-22 14:45:00');

-- Summary of seed data:
-- Total: 25 applications
-- Active: 15
-- Inactive: 3
-- Deprecated: 2
-- Under Review: 3
-- Deleted: 2 (should not appear in default queries)
