-- ==========================================================
-- Academic Portal - Full Database Schema
-- Database: attendance
-- ==========================================================

CREATE DATABASE IF NOT EXISTS attendance
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE attendance;

-- 1. Users / Authentication Table (store password hashes only)
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id VARCHAR(100) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  recovery_key_hash VARCHAR(255) DEFAULT NULL,
  role VARCHAR(50) NOT NULL DEFAULT 'CR',
  email VARCHAR(150) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Password Reset OTP Table
CREATE TABLE IF NOT EXISTS password_resets (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id VARCHAR(100) NOT NULL,
  otp_hash VARCHAR(255) NOT NULL,
  expires_at DATETIME NOT NULL,
  used TINYINT(1) NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_reset_user (user_id)
);

-- 3. Students Table
CREATE TABLE IF NOT EXISTS students (
  id INT AUTO_INCREMENT PRIMARY KEY,
  sr_no INT DEFAULT NULL,
  roll_no VARCHAR(20) NOT NULL,
  enrollment_no VARCHAR(30) DEFAULT NULL UNIQUE,
  class_name VARCHAR(20) NOT NULL,
  student_name VARCHAR(150) NOT NULL,
  email VARCHAR(150) DEFAULT NULL,
  elective VARCHAR(150) DEFAULT NULL,
  pd_batch VARCHAR(30) DEFAULT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'Active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY unique_class_roll (class_name, roll_no)
);

-- 4. Attendance / Absences Table
CREATE TABLE IF NOT EXISTS absences (
  id INT AUTO_INCREMENT PRIMARY KEY,
  class VARCHAR(30) NOT NULL,
  lecture_number VARCHAR(100) NOT NULL,
  roll_no VARCHAR(20) NOT NULL,
  student_name VARCHAR(150) NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'Absent',
  remarks VARCHAR(255) DEFAULT NULL,
  attendance_date DATE DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_att_class_date (class, attendance_date)
);

-- 5. Timetables Table
CREATE TABLE IF NOT EXISTS timetables (
  id INT AUTO_INCREMENT PRIMARY KEY,
  class VARCHAR(30) NOT NULL,
  day_of_week VARCHAR(20) NOT NULL,
  lecture_number VARCHAR(100) NOT NULL,
  subject_name VARCHAR(255) NOT NULL,
  time_slot VARCHAR(50) DEFAULT NULL,
  room_location VARCHAR(150) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_tt_class_day (class, day_of_week)
);

-- 6. Uploaded Timetable PDFs Metadata
CREATE TABLE IF NOT EXISTS uploaded_timetables (
  id INT AUTO_INCREMENT PRIMARY KEY,
  class_name VARCHAR(100) NOT NULL,
  semester VARCHAR(50) NOT NULL,
  academic_year VARCHAR(50) NOT NULL,
  effective_from DATE NOT NULL,
  file_name VARCHAR(255) NOT NULL,
  file_path VARCHAR(255) NOT NULL,
  status VARCHAR(50) NOT NULL DEFAULT 'Processed',
  uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 7. Faculty WhatsApp Contacts
CREATE TABLE IF NOT EXISTS faculty_contacts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  code VARCHAR(30) NOT NULL UNIQUE,
  label VARCHAR(100) NOT NULL,
  phone VARCHAR(20) DEFAULT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
