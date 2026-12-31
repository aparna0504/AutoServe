-- ============================================================
-- VSMS Database Schema
-- Run this ONCE to set up the database:
--   mysql -u root -p < config/schema.sql
-- ============================================================

CREATE DATABASE IF NOT EXISTS vsms_db;
USE vsms_db;

-- Users table (customers + admin)
CREATE TABLE IF NOT EXISTS users (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  name       VARCHAR(100)              NOT NULL,
  email      VARCHAR(100)              NOT NULL UNIQUE,
  phone      VARCHAR(15)               NOT NULL,
  password   VARCHAR(255)              NOT NULL,
  role       ENUM('customer','admin','technician')  DEFAULT 'customer',
  created_at TIMESTAMP                 DEFAULT CURRENT_TIMESTAMP
);

-- Vehicles table
CREATE TABLE IF NOT EXISTS vehicles (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  user_id    INT         NOT NULL,
  reg_no     VARCHAR(20) NOT NULL UNIQUE,
  make       VARCHAR(50) NOT NULL,
  model      VARCHAR(50) NOT NULL,
  year       YEAR        NOT NULL,
  fuel_type  VARCHAR(20) NOT NULL,
  color      VARCHAR(30) NOT NULL,
  created_at TIMESTAMP   DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Bookings table
CREATE TABLE IF NOT EXISTS bookings (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  user_id      INT          NOT NULL,
  technician_id  INT            NULL,
  vehicle_id   INT          NOT NULL,
  service_type VARCHAR(100) NOT NULL,
  booking_date DATE         NOT NULL,
  time_slot    VARCHAR(20)  NOT NULL,
  notes        TEXT,
  status       ENUM('Pending','In Progress','Completed','Cancelled') DEFAULT 'Pending',
  created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id)    REFERENCES users(id)    ON DELETE CASCADE,
  FOREIGN KEY (technician_id) REFERENCES technicians(id) ON DELETE SET NULL,
  FOREIGN KEY (vehicle_id) REFERENCES vehicles(id) ON DELETE CASCADE
);

-- Customer Feedback & Rating
CREATE TABLE IF NOT EXISTS feedback (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  booking_id  INT NOT NULL UNIQUE,
  user_id     INT NOT NULL,
  rating      INT NOT NULL,
  comment     TEXT,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

  FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,

  CHECK (rating >= 1 AND rating <= 5)
);


-- ============================================================
-- Default admin account
-- Email   : admin@vsms.com
-- Password: 123456
-- ============================================================
INSERT IGNORE INTO users (name, email, phone, password, role) VALUES
(
  'Admin User',
  'admin@vsms.com',
  '9000000000',
  '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lHHi',
  'admin'
);