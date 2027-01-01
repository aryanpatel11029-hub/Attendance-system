-- Auto-generated SQL from PDF: 6CE_IT-B.pdf
-- Class: 6CE/IT-B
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
('6CE/IT-B', 'Not Specified', '2026 - 2027',
 '2026-12-22', '6CE_IT-B.pdf',
 'uploads/timetables/6CE_IT-B.pdf', 'Processed');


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

-- Delete previous timetable records
DELETE FROM timetables
WHERE class = '6CE/IT-B';


-- Insert timetable records

INSERT INTO timetables
(class, day_of_week, time_slot, lecture_number,
 subject_name, room_location)
VALUES

-- MONDAY
('6CE/IT-B', 'Monday', '08:00 AM - 08:55 AM',
 'Lecture 1', '.NET (BD) / ADV. JAVA (NC)', 'LL1 / LL2'),

('6CE/IT-B', 'Monday', '08:55 AM - 09:45 AM',
 'Lecture 2', '.NET (BD) / ADV. JAVA (NC)', 'LL1 / LL2'),

('6CE/IT-B', 'Monday', '10:00 AM - 10:50 AM',
 'Lecture 3', 'PD Batch 1 (BNK) / PD Batch 2 (Library) / DM (VB) / EC (RKI)',
 'LL3 / Environment Lab / Machine Lab'),

('6CE/IT-B', 'Monday', '10:50 AM - 11:40 AM',
 'Lecture 4', 'TOC (MS)', 'LL3 / Environment Lab / Machine Lab'),

('6CE/IT-B', 'Monday', '12:30 PM - 01:20 PM',
 'Lecture 5', 'AIML (CP)', 'LL1'),

('6CE/IT-B', 'Monday', '01:20 PM - 02:10 PM',
 'Lecture 6', 'AIML (CP)', 'LL1'),


-- TUESDAY
('6CE/IT-B', 'Tuesday', '08:00 AM - 08:55 AM',
 'Lecture 1', 'AIML (CP)', 'LL1'),

('6CE/IT-B', 'Tuesday', '08:55 AM - 09:45 AM',
 'Lecture 2', 'AIML (CP)', 'LL1'),

('6CE/IT-B', 'Tuesday', '10:00 AM - 10:50 AM',
 'Lecture 3', 'PD Batch 1 (BNK) / PD Batch 2 (Library) / DM (VB) / EC (RKI)',
 'LL3 / Environment Lab / Machine Lab'),

('6CE/IT-B', 'Tuesday', '10:50 AM - 11:40 AM',
 'Lecture 4', 'PD Batch 1 (BNK) / PD Batch 2 (Library) / DM (VB) / EC (RKI)',
 'LL3 / Environment Lab / Machine Lab'),

('6CE/IT-B', 'Tuesday', '12:30 PM - 01:20 PM',
 'Lecture 5', 'PD Batch 1 (Library) / PD Batch 2 (BNK) / DM (Library) / EC (Library)',
 'LL10'),

('6CE/IT-B', 'Tuesday', '01:20 PM - 02:10 PM',
 'Lecture 6', 'CCT (T&P Department)', 'LL10'),


-- WEDNESDAY
('6CE/IT-B', 'Wednesday', '08:00 AM - 08:55 AM',
 'Lecture 1', 'PD Batch 1 (Library) / PD Batch 2 (BNK) / DM (Library) / EC (Library)',
 'LL3'),

('6CE/IT-B', 'Wednesday', '08:55 AM - 09:45 AM',
 'Lecture 2', 'PD Batch 1 (Library) / PD Batch 2 (BNK) / DM (Library) / EC (Library)',
 'LL3'),

('6CE/IT-B', 'Wednesday', '10:00 AM - 10:50 AM',
 'Lecture 3', '.NET (PJT) / ADV. JAVA (NC)', 'LL1 / LL2'),

('6CE/IT-B', 'Wednesday', '10:50 AM - 11:40 AM',
 'Lecture 4', '.NET (PJT) / ADV. JAVA (NC)', 'LL1 / LL2'),

('6CE/IT-B', 'Wednesday', '12:30 PM - 01:20 PM',
 'Lecture 5', 'React (JMK)', 'LL2'),

('6CE/IT-B', 'Wednesday', '01:20 PM - 02:10 PM',
 'Lecture 6', 'React (JMK)', 'LL2'),


-- THURSDAY
('6CE/IT-B', 'Thursday', '08:00 AM - 08:55 AM',
 'Lecture 1', 'AIML (HS)', 'LL1'),

('6CE/IT-B', 'Thursday', '08:55 AM - 09:45 AM',
 'Lecture 2', 'AIML (HS)', 'LL1'),

('6CE/IT-B', 'Thursday', '10:00 AM - 10:50 AM',
 'Lecture 3', 'React (SMS)', 'LL2'),

('6CE/IT-B', 'Thursday', '10:50 AM - 11:40 AM',
 'Lecture 4', 'React (SMS)', 'LL2'),

('6CE/IT-B', 'Thursday', '12:30 PM - 01:20 PM',
 'Lecture 5', '.NET (BD) / ADV. JAVA (NC)', 'LL1 / LL2'),

('6CE/IT-B', 'Thursday', '01:20 PM - 02:10 PM',
 'Lecture 6', '.NET (BD) / ADV. JAVA (NC)', 'LL1 / LL2'),


-- FRIDAY
('6CE/IT-B', 'Friday', '08:00 AM - 08:55 AM',
 'Lecture 1', 'React (SMS)', 'LL2'),

('6CE/IT-B', 'Friday', '08:55 AM - 09:45 AM',
 'Lecture 2', 'React (SMS)', 'LL2'),

('6CE/IT-B', 'Friday', '10:00 AM - 10:50 AM',
 'Lecture 3', 'TOC (MS)', '220'),

('6CE/IT-B', 'Friday', '10:50 AM - 11:40 AM',
 'Lecture 4', 'TOC (MS)', '220'),

('6CE/IT-B', 'Friday', '12:30 PM - 01:20 PM',
 'Lecture 5', 'CCT (T&P Department)', 'LL10'),

('6CE/IT-B', 'Friday', '01:20 PM - 02:10 PM',
 'Lecture 6', 'CCT (T&P Department)', 'LL10');