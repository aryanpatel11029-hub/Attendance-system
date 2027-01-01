-- Auto-generated SQL for 2IT-B
-- Class: 2IT-B | Semester: Semester 2 (Even Semester) | Academic Year: 2026 - 2027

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
VALUES ('2IT-B', 'Semester 2 (Even Semester)', '2026 - 2027', '2026-12-22', '2IT-B.pdf', 'uploads/timetables/2IT-B.pdf', 'Processed');

CREATE TABLE IF NOT EXISTS timetables (
  id INT AUTO_INCREMENT PRIMARY KEY,
  class VARCHAR(20) NOT NULL,
  day_of_week VARCHAR(20) NOT NULL,
  lecture_number VARCHAR(100) NOT NULL,
  subject_name VARCHAR(150) NOT NULL,
  time_slot VARCHAR(50) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

DELETE FROM timetables WHERE class = '2IT-B';

INSERT INTO timetables (class, day_of_week, time_slot, lecture_number, subject_name) VALUES
  ('2IT-B', 'Monday', '09:00 AM - 10:00 AM', 'Lecture 1 & 2', 'Cloud Computing'),
  ('2IT-B', 'Monday', '10:00 AM - 11:00 AM', 'Lecture 3 & 4', 'Java Enterprise Technologies'),
  ('2IT-B', 'Monday', '11:15 AM - 12:15 PM', 'Lecture 5 & 6', 'Information Security'),
  ('2IT-B', 'Tuesday', '09:00 AM - 10:00 AM', 'Lecture 1 & 2', 'Data Mining & BI'),
  ('2IT-B', 'Tuesday', '10:00 AM - 11:00 AM', 'Lecture 3 & 4', 'Cloud Computing Lab'),
  ('2IT-B', 'Tuesday', '11:15 AM - 12:15 PM', 'Lecture 5 & 6', 'Web Programming'),
  ('2IT-B', 'Wednesday', '09:00 AM - 10:00 AM', 'Lecture 1 & 2', 'Enterprise Java Lab'),
  ('2IT-B', 'Wednesday', '10:00 AM - 11:00 AM', 'Lecture 3 & 4', 'Mobile Application Development'),
  ('2IT-B', 'Wednesday', '11:15 AM - 12:15 PM', 'Lecture 5 & 6', 'Data Mining'),
  ('2IT-B', 'Thursday', '09:00 AM - 10:00 AM', 'Lecture 1 & 2', 'Information Security'),
  ('2IT-B', 'Thursday', '10:00 AM - 11:00 AM', 'Lecture 3 & 4', 'Cloud Infrastructure'),
  ('2IT-B', 'Thursday', '11:15 AM - 12:15 PM', 'Lecture 5 & 6', 'Android Programming'),
  ('2IT-B', 'Friday', '09:00 AM - 10:00 AM', 'Lecture 1 & 2', 'Mobile Application Lab'),
  ('2IT-B', 'Friday', '10:00 AM - 11:00 AM', 'Lecture 3 & 4', 'AI & Machine Learning Basics'),
  ('2IT-B', 'Friday', '11:15 AM - 12:15 PM', 'Lecture 5 & 6', 'Project Lab'),
  ('2IT-B', 'Saturday', '09:00 AM - 10:00 AM', 'Lecture 1 & 2', 'Industry Expert Session'),
  ('2IT-B', 'Saturday', '10:00 AM - 11:00 AM', 'Lecture 3 & 4', 'Career Guidance / Aptitude'),
  ('2IT-B', 'Saturday', '11:15 AM - 12:15 PM', 'Lecture 5 & 6', 'Library / Self Study');
