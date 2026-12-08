-- Create Database if not exists
CREATE DATABASE IF NOT EXISTS mini_crm;
USE mini_crm;

-- Drop existing tables if rebuilding from scratch (Optional)
-- DROP TABLE IF EXISTS leads;
-- DROP TABLE IF EXISTS users;

-- Users Table for Authentication
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Leads Table with all required features & columns
CREATE TABLE IF NOT EXISTS leads (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  name VARCHAR(100) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  requirement TEXT,
  source VARCHAR(50) DEFAULT 'Instagram',
  status VARCHAR(20) DEFAULT 'New',
  followup_date DATE DEFAULT NULL,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);