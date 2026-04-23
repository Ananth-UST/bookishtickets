-- Insert initial ADMIN user
-- Password: admin (bcrypt hash)
INSERT INTO users (name, email, password_hash, role, created_at) 
VALUES (
  'Admin User',
  'admin@ticketbooking.com',
  '$2a$10$GPowu4gj1VOfzqD5o/fcC.ncQDoKYPLXvsye1vfKz/eQ5gKIs3hwa',
  'ADMIN',
  NOW()
);
