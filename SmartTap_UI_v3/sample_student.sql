-- smarttap_v3 sample schema + admin + sample student
CREATE DATABASE IF NOT EXISTS smarttap_v2 CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE smarttap_v2;
CREATE TABLE IF NOT EXISTS student_tbl (
  stud_id INT AUTO_INCREMENT PRIMARY KEY,
  stud_number VARCHAR(100) NOT NULL UNIQUE,
  stud_firstname VARCHAR(100),
  stud_middlename VARCHAR(100),
  stud_lastname VARCHAR(100),
  stud_email VARCHAR(150),
  stud_contact VARCHAR(50),
  stud_guardian VARCHAR(150),
  stud_guardian_contact VARCHAR(50),
  stud_classification VARCHAR(100),
  stud_photo VARCHAR(255)
);
CREATE TABLE IF NOT EXISTS attendance_tbl (
  att_id INT AUTO_INCREMENT PRIMARY KEY,
  att_stud_id INT NOT NULL,
  att_date DATE NOT NULL,
  att_time TIME NOT NULL,
  direction VARCHAR(10) NULL,
  FOREIGN KEY (att_stud_id) REFERENCES student_tbl(stud_id) ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS users_tbl (
  user_id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) UNIQUE,
  password VARCHAR(255),
  role ENUM('admin','teacher','security') DEFAULT 'security',
  full_name VARCHAR(150)
);
INSERT IGNORE INTO users_tbl (username,password,role,full_name) VALUES ('admin', MD5('admin'), 'admin', 'System Admin');
INSERT IGNORE INTO student_tbl (stud_number, stud_firstname, stud_lastname, stud_classification, stud_photo) VALUES ('S-2025-001','Juan','Dela Cruz','12 - STEM','sample_juan.jpg');