-- Insert Roles
INSERT INTO roles (role_name, description, is_active, created_at, updated_at) VALUES 
('ADMIN', 'Administrator role with full access', true, NOW(), NOW()),
('STAFF', 'Staff role for blood bank operations', true, NOW(), NOW());

-- Insert Admin User (password: admin123, BCrypt encoded)
INSERT INTO users (username, email, password, role_id, account_status, is_active, created_at, updated_at) VALUES 
('admin', 'admin@bloodbank.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5EH', 1, 'ACTIVE', true, NOW(), NOW());

-- Insert Admin Staff
INSERT INTO staff (employee_code, full_name, phone, gender, designation, address, joining_date, user_id, is_active, created_at, updated_at) VALUES 
('ADM001', 'Admin User', '9876543210', 'MALE', 'Administrator', 'Admin Office', '2024-01-01', 1, true, NOW(), NOW());
