-- Auto-generated SQL from PDF: 6CE_ITG (1).pdf
-- Class: 6CE/IT-G
-- Effective From: 22/12/2026
-- Academic Year: 2026 - 2027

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

INSERT INTO uploaded_timetables
(class_name, semester, academic_year, effective_from,
 file_name, file_path, status)
VALUES
('6CE/IT-G', 'Not Specified', '2026 - 2027', '2026-12-22', '6CE_ITG (1).pdf', 'uploads/timetables/6CE_ITG (1).pdf', 'Processed');

CREATE TABLE IF NOT EXISTS timetables (
    id INT AUTO_INCREMENT PRIMARY KEY,
    class VARCHAR(30) NOT NULL,
    day_of_week VARCHAR(20) NOT NULL,
    lecture_number VARCHAR(100) NOT NULL,
    subject_name VARCHAR(255) NOT NULL,
    time_slot VARCHAR(50) DEFAULT NULL,
    room_location VARCHAR(150) DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

DELETE FROM timetables
WHERE class = '6CE/IT-G';

INSERT INTO timetables
(class, day_of_week, time_slot, lecture_number,
 subject_name, room_location)
VALUES
-- MONDAY
('6CE/IT-G', 'Monday', '08:00 AM - 08:55 AM', 'Lecture 1', '.NET (LIB) / ADV. JAVA (NC)', 'LL1/LL2'),
('6CE/IT-G', 'Monday', '08:55 AM - 09:45 AM', 'Lecture 2', '.NET (LIB) / ADV. JAVA (NC)', 'LL1/LL2'),
('6CE/IT-G', 'Monday', '10:00 AM - 10:50 AM', 'Lecture 3', 'PD (Library) / DM (VB) / EC (RKI)', 'Environment Lab (1st Floor) / Machine Lab (Ground Floor)'),
('6CE/IT-G', 'Monday', '10:50 AM - 11:40 AM', 'Lecture 4', 'LIBRARY', 'Environment Lab (1st Floor) / Machine Lab (Ground Floor)'),
('6CE/IT-G', 'Monday', '12:30 PM - 01:20 PM', 'Lecture 5', 'TOC (MS)', '217'),
('6CE/IT-G', 'Monday', '01:20 PM - 02:10 PM', 'Lecture 6', 'TOC (MS)', '217'),

-- TUESDAY
('6CE/IT-G', 'Tuesday', '08:00 AM - 08:55 AM', 'Lecture 1', 'AIML (HS)', 'LL1'),
('6CE/IT-G', 'Tuesday', '08:55 AM - 09:45 AM', 'Lecture 2', 'AIML (HS)', 'LL1'),
('6CE/IT-G', 'Tuesday', '10:00 AM - 10:50 AM', 'Lecture 3', 'PD (Library) / DM (VB) / EC (RKI)', 'Environment Lab (1st Floor) / Machine Lab (Ground Floor)'),
('6CE/IT-G', 'Tuesday', '10:50 AM - 11:40 AM', 'Lecture 4', 'PD (Library) / DM (VB) / EC (RKI)', 'Environment Lab (1st Floor) / Machine Lab (Ground Floor)'),
('6CE/IT-G', 'Tuesday', '12:30 PM - 01:20 PM', 'Lecture 5', 'React (BP)', 'LL2'),
('6CE/IT-G', 'Tuesday', '01:20 PM - 02:10 PM', 'Lecture 6', 'React (BP)', 'LL2'),

-- WEDNESDAY
('6CE/IT-G', 'Wednesday', '08:00 AM - 08:55 AM', 'Lecture 1', 'React (JMK)', 'LL1'),
('6CE/IT-G', 'Wednesday', '08:55 AM - 09:45 AM', 'Lecture 2', 'React (JMK)', 'LL1'),
('6CE/IT-G', 'Wednesday', '10:00 AM - 10:50 AM', 'Lecture 3', '.NET (BD) / ADV. JAVA (NC)', 'LL1/LL2'),
('6CE/IT-G', 'Wednesday', '10:50 AM - 11:40 AM', 'Lecture 4', '.NET (BD) / ADV. JAVA (NC)', 'LL1/LL2'),
('6CE/IT-G', 'Wednesday', '12:30 PM - 01:20 PM', 'Lecture 5', 'AIML (CP)', 'LL1'),
('6CE/IT-G', 'Wednesday', '01:20 PM - 02:10 PM', 'Lecture 6', 'AIML (CP)', 'LL1'),

-- THURSDAY
('6CE/IT-G', 'Thursday', '08:00 AM - 08:55 AM', 'Lecture 1', 'AIML (CP)', 'LL1'),
('6CE/IT-G', 'Thursday', '08:55 AM - 09:45 AM', 'Lecture 2', 'AIML (CP)', 'LL1'),
('6CE/IT-G', 'Thursday', '10:00 AM - 10:50 AM', 'Lecture 3', 'PD (BNK) / DM (Library) / EC (Library)', 'LL3/217'),
('6CE/IT-G', 'Thursday', '10:50 AM - 11:40 AM', 'Lecture 4', 'TOC (MS)', 'LL3/217'),
('6CE/IT-G', 'Thursday', '12:30 PM - 01:20 PM', 'Lecture 5', '.NET (PJT) / ADV. JAVA (NC)', 'LL1/LL2'),
('6CE/IT-G', 'Thursday', '01:20 PM - 02:10 PM', 'Lecture 6', '.NET (PJT) / ADV. JAVA (NC)', 'LL1/LL2'),

-- FRIDAY
('6CE/IT-G', 'Friday', '08:00 AM - 08:55 AM', 'Lecture 1', '.NET (BD) / ADV. JAVA (LIB)', 'LL1'),
('6CE/IT-G', 'Friday', '08:55 AM - 09:45 AM', 'Lecture 2', '.NET (BD) / ADV. JAVA (LIB)', 'LL1'),
('6CE/IT-G', 'Friday', '10:00 AM - 10:50 AM', 'Lecture 3', 'PD (BNK) / DM (Library) / EC (Library)', 'LL3'),
('6CE/IT-G', 'Friday', '10:50 AM - 11:40 AM', 'Lecture 4', 'PD (BNK) / DM (Library) / EC (Library)', 'LL3'),
('6CE/IT-G', 'Friday', '12:30 PM - 01:20 PM', 'Lecture 5', 'React (JMK)', 'LL1'),
('6CE/IT-G', 'Friday', '01:20 PM - 02:10 PM', 'Lecture 6', 'React (JMK)', 'LL1');
