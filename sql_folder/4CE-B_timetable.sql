-- Auto-generated SQL for 4CE-B
-- Class: 4CE-B | Semester: Semester 4 (Even Semester) | Academic Year: 2026 - 2027

CREATE TABLE IF NOT EXISTS uploaded_timetables (
  id INT AUTO_INCREMENT PRIMARY KEY,
  class_name VARCHAR(100) NOT NULL,
  semester VARCHAR(50) NOT NULL,
  academic_year VARCHAR(50) NOT NULL,
  effective_from DATE NOT NULL,
  file_name VARCHAR(255) NOT NULL,
  file_path VARCHAR(255) NOT NULL,
  status VARCHAR(50) DEFAULT 'Processed',
  uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO uploaded_timetables (class_name, semester, academic_year, effective_from, file_name, file_path, status)
VALUES ('4CE-B', 'Semester 4 (Even Semester)', '2026 - 2027', '2026-12-22', '4CE-B.pdf', 'uploads/timetables/4CE-B.pdf', 'Processed');

CREATE TABLE IF NOT EXISTS timetables (
  id INT AUTO_INCREMENT PRIMARY KEY,
  class VARCHAR(20) NOT NULL,
  day_of_week VARCHAR(20) NOT NULL,
  lecture_number VARCHAR(100) NOT NULL,
  subject_name VARCHAR(150) NOT NULL,
  time_slot VARCHAR(50) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

DELETE FROM timetables WHERE class = '4CE-B';

INSERT INTO timetables (class, day_of_week, time_slot, lecture_number, subject_name) VALUES
  ('4CE-B', 'Monday', '09:00 AM - 10:00 AM', 'Lecture 1 & 2', 'Web Development'),
  ('4CE-B', 'Monday', '10:00 AM - 11:00 AM', 'Lecture 3 & 4', 'Database Management'),
  ('4CE-B', 'Monday', '11:15 AM - 12:15 PM', 'Lecture 5 & 6', 'Computer Networks'),
  ('4CE-B', 'Tuesday', '09:00 AM - 10:00 AM', 'Lecture 1 & 2', 'Software Engineering'),
  ('4CE-B', 'Tuesday', '10:00 AM - 11:00 AM', 'Lecture 3 & 4', 'Operating Systems'),
  ('4CE-B', 'Tuesday', '11:15 AM - 12:15 PM', 'Lecture 5 & 6', 'Web Development Lab'),
  ('4CE-B', 'Wednesday', '09:00 AM - 10:00 AM', 'Lecture 1 & 2', 'Design & Analysis of Algorithms'),
  ('4CE-B', 'Wednesday', '10:00 AM - 11:00 AM', 'Lecture 3 & 4', 'Computer Networks'),
  ('4CE-B', 'Wednesday', '11:15 AM - 12:15 PM', 'Lecture 5 & 6', 'Database Management'),
  ('4CE-B', 'Thursday', '09:00 AM - 10:00 AM', 'Lecture 1 & 2', 'Theory of Computation'),
  ('4CE-B', 'Thursday', '10:00 AM - 11:00 AM', 'Lecture 3 & 4', 'Web Development'),
  ('4CE-B', 'Thursday', '11:15 AM - 12:15 PM', 'Lecture 5 & 6', 'Software Engineering'),
  ('4CE-B', 'Friday', '09:00 AM - 10:00 AM', 'Lecture 1 & 2', 'Operating Systems'),
  ('4CE-B', 'Friday', '10:00 AM - 11:00 AM', 'Lecture 3 & 4', 'Cyber Security Essentials'),
  ('4CE-B', 'Friday', '11:15 AM - 12:15 PM', 'Lecture 5 & 6', 'Mini Project Discussion'),
  ('4CE-B', 'Saturday', '09:00 AM - 10:00 AM', 'Lecture 1 & 2', 'Database Management Lab'),
  ('4CE-B', 'Saturday', '10:00 AM - 11:00 AM', 'Lecture 3 & 4', 'Technical Communication'),
  ('4CE-B', 'Saturday', '11:15 AM - 12:15 PM', 'Lecture 5 & 6', 'Seminar / Presentation');
