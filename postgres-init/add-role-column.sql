-- Add role column to users table
ALTER TABLE users ADD COLUMN role VARCHAR(10) NOT NULL DEFAULT 'USER';

-- Add constraint to ensure only valid roles
ALTER TABLE users ADD CONSTRAINT check_role CHECK (role IN ('USER', 'ADMIN'));
