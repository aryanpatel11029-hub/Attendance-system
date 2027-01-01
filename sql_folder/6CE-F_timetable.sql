-- Auto-generated SQL from PDF: 6CE-F.pdf
-- Class: 6AIML/DS-F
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
('6AIML/DS-F', 'Not Specified', '2026 - 2027',
 '2026-12-22', '6CE-F.pdf',
 'uploads/timetables/6CE-F.pdf', 'Processed');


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
WHERE class = '6AIML/DS-F';


-- Insert timetable records

INSERT INTO timetables
(class, day_of_week, time_slot, lecture_number,
 subject_name, room_location)
VALUES

-- MONDAY
('6AIML/DS-F', 'Monday', '08:00 AM - 08:55 AM',
 'Lecture 1', '.NET (BD) / ADV. JAVA (NC)', 'LL1/LL2'),

('6AIML/DS-F', 'Monday', '08:55 AM - 09:45 AM',
 'Lecture 2', '.NET (BD) / ADV. JAVA (NC)', 'LL1/LL2'),

('6AIML/DS-F', 'Monday', '10:00 AM - 10:50 AM',
 'Lecture 3', 'PD (Library) / DM (VB)/EC (RKI)',
 'Environment Lab (1st Floor) / Machine Lab (Ground Floor)'),

('6AIML/DS-F', 'Monday', '10:50 AM - 11:40 AM',
 'Lecture 4', 'LIBRARY',
 'Environment Lab (1st Floor) / Machine Lab (Ground Floor)'),

('6AIML/DS-F', 'Monday', '12:30 PM - 01:20 PM',
 'Lecture 5', 'AI/ML (CP)', 'LL1'),


-- TUESDAY
('6AIML/DS-F', 'Tuesday', '08:00 AM - 08:55 AM',
 'Lecture 1', 'AI/ML (CP)', 'LL1'),

('6AIML/DS-F', 'Tuesday', '10:00 AM - 10:50 AM',
 'Lecture 2', 'PD (Library) / DM (VB)/EC (RKI)',
 'Environment Lab (1st Floor) / Machine Lab (Ground Floor)'),

('6AIML/DS-F', 'Tuesday', '10:50 AM - 11:40 AM',
 'Lecture 3', 'PD (Library) / DM (VB)/EC (RKI)',
 'Environment Lab (1st Floor) / Machine Lab (Ground Floor)'),

('6AIML/DS-F', 'Tuesday', '12:30 PM - 01:20 PM',
 'Lecture 4', 'React (BP)', 'LL2'),

('6AIML/DS-F', 'Tuesday', '01:20 PM - 02:10 PM',
 'Lecture 5', 'React (BP)', 'LL2'),


-- WEDNESDAY
('6AIML/DS-F', 'Wednesday', '08:00 AM - 08:55 AM',
 'Lecture 1', 'React (JMK)', 'LL1'),

('6AIML/DS-F', 'Wednesday', '10:00 AM - 10:50 AM',
 'Lecture 2', '.NET (PJT)/ ADV. JAVA (NC)', 'LL1/LL2'),

('6AIML/DS-F', 'Wednesday', '12:30 PM - 01:20 PM',
 'Lecture 3', 'TOC (MS)', '219'),

('6AIML/DS-F', 'Wednesday', '01:20 PM - 02:10 PM',
 'Lecture 4', 'TOC (MS)', '219'),


-- THURSDAY
('6AIML/DS-F', 'Thursday', '08:00 AM - 08:55 AM',
 'Lecture 1', 'AI/ML (HS)', 'LL1'),

('6AIML/DS-F', 'Thursday', '10:00 AM - 10:50 AM',
 'Lecture 2', 'PD (BNK) / DM (Library)/EC (Library)', 'LL3'),

('6AIML/DS-F', 'Thursday', '10:50 AM - 11:40 AM',
 'Lecture 3', 'Library', 'LL3'),

('6AIML/DS-F', 'Thursday', '12:30 PM - 01:20 PM',
 'Lecture 4', '.NET (BD)/ ADV. JAVA (NC)', 'LL1/LL2'),


-- FRIDAY
('6AIML/DS-F', 'Friday', '08:00 AM - 08:55 AM',
 'Lecture 1', 'Library', '217'),

('6AIML/DS-F', 'Friday', '08:55 AM - 09:45 AM',
 'Lecture 2', 'TOC (MS)', '217'),

('6AIML/DS-F', 'Friday', '10:00 AM - 10:50 AM',
 'Lecture 3', 'PD (BNK) / DM (Library)/EC (Library)', 'LL4'),

('6AIML/DS-F', 'Friday', '10:50 AM - 11:40 AM',
 'Lecture 4', 'PD (BNK) / DM (Library)/EC (Library)', 'LL4'),

('6AIML/DS-F', 'Friday', '12:30 PM - 01:20 PM',
 'Lecture 5', 'React (JMK)', 'LL1'),

('6AIML/DS-F', 'Friday', '01:20 PM - 02:10 PM',
 'Lecture 6', 'React (JMK)', 'LL1');
