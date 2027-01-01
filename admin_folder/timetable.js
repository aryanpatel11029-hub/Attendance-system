function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const CURRICULUM_DATA = {
  '5CE-B': {
    Monday: [
      { slot: '09:00 AM – 10:00 AM', type: 'Lecture 1 & 2', subject: 'Web Development' },
      { slot: '10:00 AM – 11:00 AM', type: 'Lecture 3 & 4', subject: 'Database Management' },
      { slot: '11:15 AM – 12:15 PM', type: 'Lecture 5 & 6', subject: 'Computer Networks' }
    ],
    Tuesday: [
      { slot: '09:00 AM – 10:00 AM', type: 'Lecture 1 & 2', subject: 'Software Engineering' },
      { slot: '10:00 AM – 11:00 AM', type: 'Lecture 3 & 4', subject: 'Operating Systems' },
      { slot: '11:15 AM – 12:15 PM', type: 'Lecture 5 & 6', subject: 'Web Development Lab' }
    ],
    Wednesday: [
      { slot: '09:00 AM – 10:00 AM', type: 'Lecture 1 & 2', subject: 'Design & Analysis of Algorithms' },
      { slot: '10:00 AM – 11:00 AM', type: 'Lecture 3 & 4', subject: 'Computer Networks' },
      { slot: '11:15 AM – 12:15 PM', type: 'Lecture 5 & 6', subject: 'Database Management' }
    ],
    Thursday: [
      { slot: '09:00 AM – 10:00 AM', type: 'Lecture 1 & 2', subject: 'Theory of Computation' },
      { slot: '10:00 AM – 11:00 AM', type: 'Lecture 3 & 4', subject: 'Web Development' },
      { slot: '11:15 AM – 12:15 PM', type: 'Lecture 5 & 6', subject: 'Software Engineering' }
    ],
    Friday: [
      { slot: '09:00 AM – 10:00 AM', type: 'Lecture 1 & 2', subject: 'Operating Systems' },
      { slot: '10:00 AM – 11:00 AM', type: 'Lecture 3 & 4', subject: 'Cyber Security Essentials' },
      { slot: '11:15 AM – 12:15 PM', type: 'Lecture 5 & 6', subject: 'Mini Project Discussion' }
    ],
    Saturday: [
      { slot: '09:00 AM – 10:00 AM', type: 'Lecture 1 & 2', subject: 'Database Management Lab' },
      { slot: '10:00 AM – 11:00 AM', type: 'Lecture 3 & 4', subject: 'Technical Communication' },
      { slot: '11:15 AM – 12:15 PM', type: 'Lecture 5 & 6', subject: 'Seminar / Presentation' }
    ]
  },
  '5IT-B': {
    Monday: [
      { slot: '09:00 AM – 10:00 AM', type: 'Lecture 1 & 2', subject: 'Cloud Computing' },
      { slot: '10:00 AM – 11:00 AM', type: 'Lecture 3 & 4', subject: 'Java Enterprise Technologies' },
      { slot: '11:15 AM – 12:15 PM', type: 'Lecture 5 & 6', subject: 'Information Security' }
    ],
    Tuesday: [
      { slot: '09:00 AM – 10:00 AM', type: 'Lecture 1 & 2', subject: 'Data Mining & BI' },
      { slot: '10:00 AM – 11:00 AM', type: 'Lecture 3 & 4', subject: 'Cloud Computing Lab' },
      { slot: '11:15 AM – 12:15 PM', type: 'Lecture 5 & 6', subject: 'Web Programming' }
    ],
    Wednesday: [
      { slot: '09:00 AM – 10:00 AM', type: 'Lecture 1 & 2', subject: 'Enterprise Java Lab' },
      { slot: '10:00 AM – 11:00 AM', type: 'Lecture 3 & 4', subject: 'Mobile Application Development' },
      { slot: '11:15 AM – 12:15 PM', type: 'Lecture 5 & 6', subject: 'Data Mining' }
    ],
    Thursday: [
      { slot: '09:00 AM – 10:00 AM', type: 'Lecture 1 & 2', subject: 'Information Security' },
      { slot: '10:00 AM – 11:00 AM', type: 'Lecture 3 & 4', subject: 'Cloud Infrastructure' },
      { slot: '11:15 AM – 12:15 PM', type: 'Lecture 5 & 6', subject: 'Android Programming' }
    ],
    Friday: [
      { slot: '09:00 AM – 10:00 AM', type: 'Lecture 1 & 2', subject: 'Mobile Application Lab' },
      { slot: '10:00 AM – 11:00 AM', type: 'Lecture 3 & 4', subject: 'AI & Machine Learning Basics' },
      { slot: '11:15 AM – 12:15 PM', type: 'Lecture 5 & 6', subject: 'Project Lab' }
    ],
    Saturday: [
      { slot: '09:00 AM – 10:00 AM', type: 'Lecture 1 & 2', subject: 'Industry Expert Session' },
      { slot: '10:00 AM – 11:00 AM', type: 'Lecture 3 & 4', subject: 'Career Guidance / Aptitude' },
      { slot: '11:15 AM – 12:15 PM', type: 'Lecture 5 & 6', subject: 'Library / Self Study' }
    ]
  },
  '6CE/IT-B': {
    Monday: [
      { slot: '08:00 AM - 08:55 AM', type: 'Lecture 1 • LL1 / LL2', subject: '.NET (BD) / ADV. JAVA (NC)' },
      { slot: '08:55 AM - 09:45 AM', type: 'Lecture 2 • LL1 / LL2', subject: '.NET (BD) / ADV. JAVA (NC)' },
      { slot: '10:00 AM - 10:50 AM', type: 'Lecture 3 • LL3 / Environment Lab / Machine Lab', subject: 'PD Batch 1 (BNK) / PD Batch 2 (Library) / DM (VB) / EC (RKI)' },
      { slot: '10:50 AM - 11:40 AM', type: 'Lecture 4 • LL3 / Environment Lab / Machine Lab', subject: 'TOC (MS)' },
      { slot: '12:30 PM - 01:20 PM', type: 'Lecture 5 • LL1', subject: 'AIML (CP)' },
      { slot: '01:20 PM - 02:10 PM', type: 'Lecture 6 • LL1', subject: 'AIML (CP)' }
    ],
    Tuesday: [
      { slot: '08:00 AM - 08:55 AM', type: 'Lecture 1 • LL1', subject: 'AIML (CP)' },
      { slot: '08:55 AM - 09:45 AM', type: 'Lecture 2 • LL1', subject: 'AIML (CP)' },
      { slot: '10:00 AM - 10:50 AM', type: 'Lecture 3 • LL3 / Environment Lab / Machine Lab', subject: 'PD Batch 1 (BNK) / PD Batch 2 (Library) / DM (VB) / EC (RKI)' },
      { slot: '10:50 AM - 11:40 AM', type: 'Lecture 4 • LL3 / Environment Lab / Machine Lab', subject: 'PD Batch 1 (BNK) / PD Batch 2 (Library) / DM (VB) / EC (RKI)' },
      { slot: '12:30 PM - 01:20 PM', type: 'Lecture 5 • LL10', subject: 'PD Batch 1 (Library) / PD Batch 2 (BNK) / DM (Library) / EC (Library)' },
      { slot: '01:20 PM - 02:10 PM', type: 'Lecture 6 • LL10', subject: 'CCT (T&P Department)' }
    ],
    Wednesday: [
      { slot: '08:00 AM - 08:55 AM', type: 'Lecture 1 • LL3', subject: 'PD Batch 1 (Library) / PD Batch 2 (BNK) / DM (Library) / EC (Library)' },
      { slot: '08:55 AM - 09:45 AM', type: 'Lecture 2 • LL3', subject: 'PD Batch 1 (Library) / PD Batch 2 (BNK) / DM (Library) / EC (Library)' },
      { slot: '10:00 AM - 10:50 AM', type: 'Lecture 3 • LL1 / LL2', subject: '.NET (PJT) / ADV. JAVA (NC)' },
      { slot: '10:50 AM - 11:40 AM', type: 'Lecture 4 • LL1 / LL2', subject: '.NET (PJT) / ADV. JAVA (NC)' },
      { slot: '12:30 PM - 01:20 PM', type: 'Lecture 5 • LL2', subject: 'React (JMK)' },
      { slot: '01:20 PM - 02:10 PM', type: 'Lecture 6 • LL2', subject: 'React (JMK)' }
    ],
    Thursday: [
      { slot: '08:00 AM - 08:55 AM', type: 'Lecture 1 • LL1', subject: 'AIML (HS)' },
      { slot: '08:55 AM - 09:45 AM', type: 'Lecture 2 • LL1', subject: 'AIML (HS)' },
      { slot: '10:00 AM - 10:50 AM', type: 'Lecture 3 • LL2', subject: 'React (SMS)' },
      { slot: '10:50 AM - 11:40 AM', type: 'Lecture 4 • LL2', subject: 'React (SMS)' },
      { slot: '12:30 PM - 01:20 PM', type: 'Lecture 5 • LL1 / LL2', subject: '.NET (BD) / ADV. JAVA (NC)' },
      { slot: '01:20 PM - 02:10 PM', type: 'Lecture 6 • LL1 / LL2', subject: '.NET (BD) / ADV. JAVA (NC)' }
    ],
    Friday: [
      { slot: '08:00 AM - 08:55 AM', type: 'Lecture 1 • LL2', subject: 'React (SMS)' },
      { slot: '08:55 AM - 09:45 AM', type: 'Lecture 2 • LL2', subject: 'React (SMS)' },
      { slot: '10:00 AM - 10:50 AM', type: 'Lecture 3 • 220', subject: 'TOC (MS)' },
      { slot: '10:50 AM - 11:40 AM', type: 'Lecture 4 • 220', subject: 'TOC (MS)' },
      { slot: '12:30 PM - 01:20 PM', type: 'Lecture 5 • LL10', subject: 'CCT (T&P Department)' },
      { slot: '01:20 PM - 02:10 PM', type: 'Lecture 6 • LL10', subject: 'CCT (T&P Department)' }
    ],
    Saturday: []
  },
  '6CE/IT-A': {
    Monday: [
      { slot: '08:00 AM - 08:55 AM', type: 'Lecture 1 • LL1/LL2', subject: '.NET (BD) / ADV. JAVA (NC)' },
      { slot: '08:55 AM - 09:45 AM', type: 'Lecture 2 • LL1/LL2', subject: '.NET (BD) / ADV. JAVA (NC)' },
      { slot: '10:00 AM - 10:50 AM', type: 'Lecture 3 • LL3/Environment Lab (1st Floor) / Machine Lab (Ground Floor)', subject: 'PD (BNK) / DM (VB) / EC (RKI)' },
      { slot: '10:50 AM - 11:40 AM', type: 'Lecture 4 • Library', subject: 'Library' },
      { slot: '12:30 PM - 01:20 PM', type: 'Lecture 5 • LL10', subject: 'CCT (T&P Department)' },
      { slot: '01:20 PM - 02:10 PM', type: 'Lecture 6 • LL10', subject: 'CCT (T&P Department)' }
    ],
    Tuesday: [
      { slot: '08:00 AM - 08:55 AM', type: 'Lecture 1 • LL8', subject: 'TOC (MS)' },
      { slot: '08:55 AM - 09:45 AM', type: 'Lecture 2 • LL8', subject: 'TOC (MS)' },
      { slot: '10:00 AM - 10:50 AM', type: 'Lecture 3 • LL3/Environment Lab (1st Floor) / Machine Lab (Ground Floor)', subject: 'PD (BNK) / DM (VB) / EC (RKI)' },
      { slot: '10:50 AM - 11:40 AM', type: 'Lecture 4 • LL3/Environment Lab (1st Floor) / Machine Lab (Ground Floor)', subject: 'PD (BNK) / DM (VB) / EC (RKI)' },
      { slot: '12:30 PM - 01:20 PM', type: 'Lecture 5 • LL2', subject: 'CCT (T&P Department)' },
      { slot: '01:20 PM - 02:10 PM', type: 'Lecture 6 • LL2', subject: 'CCT (T&P Department)' }
    ],
    Wednesday: [
      { slot: '08:00 AM - 08:55 AM', type: 'Lecture 1 • LL8', subject: 'AIML (CP)' },
      { slot: '08:55 AM - 09:45 AM', type: 'Lecture 2 • LL8', subject: 'AIML (CP)' },
      { slot: '10:00 AM - 10:50 AM', type: 'Lecture 3 • LL1/LL2', subject: '.NET (PJT) / ADV. JAVA (NC)' },
      { slot: '10:50 AM - 11:40 AM', type: 'Lecture 4 • LL1/LL2', subject: 'PD (BNK) / DM (VB) / EC (RKI)' },
      { slot: '12:30 PM - 01:20 PM', type: 'Lecture 5 • LL10', subject: 'React (JMK)' },
      { slot: '01:20 PM - 02:10 PM', type: 'Lecture 6 • LL10', subject: 'React (JMK)' }
    ],
    Thursday: [
      { slot: '08:00 AM - 08:55 AM', type: 'Lecture 1 • LL2', subject: 'React (SMS)' },
      { slot: '08:55 AM - 09:45 AM', type: 'Lecture 2 • LL2', subject: 'React (SMS)' },
      { slot: '10:00 AM - 10:50 AM', type: 'Lecture 3 • LL8', subject: 'AIML (CP)' },
      { slot: '10:50 AM - 11:40 AM', type: 'Lecture 4 • LL8', subject: 'AIML (CP)' },
      { slot: '12:30 PM - 01:20 PM', type: 'Lecture 5 • LL1/LL2', subject: '.NET (BD) / ADV. JAVA (NC)' },
      { slot: '01:20 PM - 02:10 PM', type: 'Lecture 6 • LL1/LL2', subject: '.NET (BD) / ADV. JAVA (NC)' }
    ],
    Friday: [
      { slot: '08:00 AM - 08:55 AM', type: 'Lecture 1 • 219', subject: 'TOC (MS)' },
      { slot: '08:55 AM - 09:45 AM', type: 'Lecture 2 • 219', subject: 'Library' },
      { slot: '10:00 AM - 10:50 AM', type: 'Lecture 3 • LL3', subject: 'React (SMS)' },
      { slot: '10:50 AM - 11:40 AM', type: 'Lecture 4 • LL3', subject: 'React (SMS)' },
      { slot: '12:30 PM - 01:20 PM', type: 'Lecture 5 • LL8', subject: 'AIML (HS)' },
      { slot: '01:20 PM - 02:10 PM', type: 'Lecture 6 • LL8', subject: 'AIML (HS)' }
    ],
    Saturday: []
  },
  '6AIML/DS-F': {
    Monday: [
      { slot: '08:00 AM - 08:55 AM', type: 'Lecture 1 • LL1/LL2', subject: '.NET (BD) / ADV. JAVA (NC)' },
      { slot: '08:55 AM - 09:45 AM', type: 'Lecture 2 • LL1/LL2', subject: '.NET (BD) / ADV. JAVA (NC)' },
      { slot: '10:00 AM - 10:50 AM', type: 'Lecture 3 • Environment Lab (1st Floor) / Machine Lab (Ground Floor)', subject: 'PD (Library) / DM (VB)/EC (RKI)' },
      { slot: '10:50 AM - 11:40 AM', type: 'Lecture 4 • Environment Lab (1st Floor) / Machine Lab (Ground Floor)', subject: 'LIBRARY' },
      { slot: '12:30 PM - 01:20 PM', type: 'Lecture 5 • LL1', subject: 'AI/ML (CP)' }
    ],
    Tuesday: [
      { slot: '08:00 AM - 08:55 AM', type: 'Lecture 1 • LL1', subject: 'AI/ML (CP)' },
      { slot: '10:00 AM - 10:50 AM', type: 'Lecture 2 • Environment Lab (1st Floor) / Machine Lab (Ground Floor)', subject: 'PD (Library) / DM (VB)/EC (RKI)' },
      { slot: '10:50 AM - 11:40 AM', type: 'Lecture 3 • Environment Lab (1st Floor) / Machine Lab (Ground Floor)', subject: 'PD (Library) / DM (VB)/EC (RKI)' },
      { slot: '12:30 PM - 01:20 PM', type: 'Lecture 4 • LL2', subject: 'React (BP)' },
      { slot: '01:20 PM - 02:10 PM', type: 'Lecture 5 • LL2', subject: 'React (BP)' }
    ],
    Wednesday: [
      { slot: '08:00 AM - 08:55 AM', type: 'Lecture 1 • LL1', subject: 'React (JMK)' },
      { slot: '10:00 AM - 10:50 AM', type: 'Lecture 2 • LL1/LL2', subject: '.NET (PJT)/ ADV. JAVA (NC)' },
      { slot: '12:30 PM - 01:20 PM', type: 'Lecture 3 • 219', subject: 'TOC (MS)' },
      { slot: '01:20 PM - 02:10 PM', type: 'Lecture 4 • 219', subject: 'TOC (MS)' }
    ],
    Thursday: [
      { slot: '08:00 AM - 08:55 AM', type: 'Lecture 1 • LL1', subject: 'AI/ML (HS)' },
      { slot: '10:00 AM - 10:50 AM', type: 'Lecture 2 • LL3', subject: 'PD (BNK) / DM (Library)/EC (Library)' },
      { slot: '10:50 AM - 11:40 AM', type: 'Lecture 3 • LL3', subject: 'Library' },
      { slot: '12:30 PM - 01:20 PM', type: 'Lecture 4 • LL1/LL2', subject: '.NET (BD)/ ADV. JAVA (NC)' }
    ],
    Friday: [
      { slot: '08:00 AM - 08:55 AM', type: 'Lecture 1 • 217', subject: 'Library' },
      { slot: '08:55 AM - 09:45 AM', type: 'Lecture 2 • 217', subject: 'TOC (MS)' },
      { slot: '10:00 AM - 10:50 AM', type: 'Lecture 3 • LL4', subject: 'PD (BNK) / DM (Library)/EC (Library)' },
      { slot: '10:50 AM - 11:40 AM', type: 'Lecture 4 • LL4', subject: 'PD (BNK) / DM (Library)/EC (Library)' },
      { slot: '12:30 PM - 01:20 PM', type: 'Lecture 5 • LL1', subject: 'React (JMK)' },
      { slot: '01:20 PM - 02:10 PM', type: 'Lecture 6 • LL1', subject: 'React (JMK)' }
    ],
    Saturday: []
  },
  '6CE/IT-C': {
    Monday: [
      { slot: '08:00 AM - 08:55 AM', type: 'Lecture 1 • LL2', subject: '.NET (Library) / ADV. JAVA (NC)' },
      { slot: '08:55 AM - 09:45 AM', type: 'Lecture 2 • LL2', subject: '.NET (Library) / ADV. JAVA (NC)' },
      { slot: '10:00 AM - 10:50 AM', type: 'Lecture 3 • LL3/Environment Lab (1st Floor) / Machine Lab (Ground Floor)', subject: 'PD Batch 1 (BNK) / PD Batch 2 (Library) / DM (VB) / EC (RKI)' },
      { slot: '10:50 AM - 11:40 AM', type: 'Lecture 4 • LL3/Environment Lab (1st Floor) / Machine Lab (Ground Floor)', subject: 'LIBRARY' },
      { slot: '12:30 PM - 01:20 PM', type: 'Lecture 5 • LL1', subject: 'AIML (CP)' },
      { slot: '01:20 PM - 02:10 PM', type: 'Lecture 6 • LL1', subject: 'AIML (CP)' }
    ],
    Tuesday: [
      { slot: '08:00 AM - 08:55 AM', type: 'Lecture 1 • LL1', subject: 'AIML (HS)' },
      { slot: '08:55 AM - 09:45 AM', type: 'Lecture 2 • LL1', subject: 'AIML (HS)' },
      { slot: '10:00 AM - 10:50 AM', type: 'Lecture 3 • LL3/Environment Lab (1st Floor) / Machine Lab (Ground Floor)', subject: 'PD Batch 1 (BNK) / PD Batch 2 (Library) / DM (VB) / EC (RKI)' },
      { slot: '10:50 AM - 11:40 AM', type: 'Lecture 4 • LL3/Environment Lab (1st Floor) / Machine Lab (Ground Floor)', subject: 'PD Batch 1 (BNK) / PD Batch 2 (Library) / DM (VB) / EC (RKI)' },
      { slot: '12:30 PM - 01:20 PM', type: 'Lecture 5 • LL1', subject: 'React (JMK)' },
      { slot: '01:20 PM - 02:10 PM', type: 'Lecture 6 • LL1', subject: 'React (JMK)' }
    ],
    Wednesday: [
      { slot: '08:00 AM - 08:55 AM', type: 'Lecture 1 • LL3', subject: 'PD Batch 1 (Library) / PD Batch 2 (BNK) / DM (Library) / EC (Library)' },
      { slot: '08:55 AM - 09:45 AM', type: 'Lecture 2 • LL3', subject: 'PD Batch 1 (Library) / PD Batch 2 (BNK) / DM (Library) / EC (Library)' },
      { slot: '10:00 AM - 10:50 AM', type: 'Lecture 3 • LL1/LL2', subject: 'React (BP)' },
      { slot: '10:50 AM - 11:40 AM', type: 'Lecture 4 • LL1/LL2', subject: 'React (BP)' },
      { slot: '12:30 PM - 01:20 PM', type: 'Lecture 5 • LL5', subject: '.NET (PJT) / ADV. JAVA (NC)' },
      { slot: '01:20 PM - 02:10 PM', type: 'Lecture 6 • LL5', subject: '.NET (PJT) / ADV. JAVA (NC)' }
    ],
    Thursday: [
      { slot: '08:00 AM - 08:55 AM', type: 'Lecture 1 • LL10', subject: 'AIML (CP)' },
      { slot: '08:55 AM - 09:45 AM', type: 'Lecture 2 • LL10', subject: 'AIML (CP)' },
      { slot: '10:00 AM - 10:50 AM', type: 'Lecture 3 • LL3/221', subject: 'PD Batch 1 (BNK) / PD Batch 2 (Library) / DM (VB) / EC (RKI)' },
      { slot: '10:50 AM - 11:40 AM', type: 'Lecture 4 • LL3/221', subject: 'PD Batch 1 (Library) / PD Batch 2 (BNK) / DM (Library) / EC (Library)' },
      { slot: '12:30 PM - 01:20 PM', type: 'Lecture 5 • LL1/LL2', subject: '.NET (BD) / ADV. JAVA (NC)' },
      { slot: '01:20 PM - 02:10 PM', type: 'Lecture 6 • LL1/LL2', subject: '.NET (BD) / ADV. JAVA (NC)' }
    ],
    Friday: [
      { slot: '08:00 AM - 08:55 AM', type: 'Lecture 1 • LL1', subject: '.NET (BD) / ADV. JAVA (LIB)' },
      { slot: '08:55 AM - 09:45 AM', type: 'Lecture 2 • LL1', subject: '.NET (BD) / ADV. JAVA (LIB)' },
      { slot: '10:00 AM - 10:50 AM', type: 'Lecture 3 • 221', subject: 'TOC (MS)' },
      { slot: '10:50 AM - 11:40 AM', type: 'Lecture 4 • 221', subject: 'TOC (MS)' },
      { slot: '12:30 PM - 01:20 PM', type: 'Lecture 5 • 221', subject: 'TOC (MS)' },
      { slot: '01:20 PM - 02:10 PM', type: 'Lecture 6 • 221', subject: 'TOC (MS)' }
    ],
    Saturday: []
  },
  '6CE/IT-G': {
    Monday: [
      { slot: '08:00 AM - 08:55 AM', type: 'Lecture 1 • LL1/LL2', subject: '.NET (LIB) / ADV. JAVA (NC)' },
      { slot: '08:55 AM - 09:45 AM', type: 'Lecture 2 • LL1/LL2', subject: '.NET (LIB) / ADV. JAVA (NC)' },
      { slot: '10:00 AM - 10:50 AM', type: 'Lecture 3 • Environment Lab (1st Floor) / Machine Lab (Ground Floor)', subject: 'PD (Library) / DM (VB) / EC (RKI)' },
      { slot: '10:50 AM - 11:40 AM', type: 'Lecture 4 • Environment Lab (1st Floor) / Machine Lab (Ground Floor)', subject: 'LIBRARY' },
      { slot: '12:30 PM - 01:20 PM', type: 'Lecture 5 • 217', subject: 'TOC (MS)' },
      { slot: '01:20 PM - 02:10 PM', type: 'Lecture 6 • 217', subject: 'TOC (MS)' }
    ],
    Tuesday: [
      { slot: '08:00 AM - 08:55 AM', type: 'Lecture 1 • LL1', subject: 'AIML (HS)' },
      { slot: '08:55 AM - 09:45 AM', type: 'Lecture 2 • LL1', subject: 'AIML (HS)' },
      { slot: '10:00 AM - 10:50 AM', type: 'Lecture 3 • Environment Lab (1st Floor) / Machine Lab (Ground Floor)', subject: 'PD (Library) / DM (VB) / EC (RKI)' },
      { slot: '10:50 AM - 11:40 AM', type: 'Lecture 4 • Environment Lab (1st Floor) / Machine Lab (Ground Floor)', subject: 'PD (Library) / DM (VB) / EC (RKI)' },
      { slot: '12:30 PM - 01:20 PM', type: 'Lecture 5 • LL2', subject: 'React (BP)' },
      { slot: '01:20 PM - 02:10 PM', type: 'Lecture 6 • LL2', subject: 'React (BP)' }
    ],
    Wednesday: [
      { slot: '08:00 AM - 08:55 AM', type: 'Lecture 1 • LL1', subject: 'React (JMK)' },
      { slot: '08:55 AM - 09:45 AM', type: 'Lecture 2 • LL1', subject: 'React (JMK)' },
      { slot: '10:00 AM - 10:50 AM', type: 'Lecture 3 • LL1/LL2', subject: '.NET (BD) / ADV. JAVA (NC)' },
      { slot: '10:50 AM - 11:40 AM', type: 'Lecture 4 • LL1/LL2', subject: '.NET (BD) / ADV. JAVA (NC)' },
      { slot: '12:30 PM - 01:20 PM', type: 'Lecture 5 • LL1', subject: 'AIML (CP)' },
      { slot: '01:20 PM - 02:10 PM', type: 'Lecture 6 • LL1', subject: 'AIML (CP)' }
    ],
    Thursday: [
      { slot: '08:00 AM - 08:55 AM', type: 'Lecture 1 • LL1', subject: 'AIML (CP)' },
      { slot: '08:55 AM - 09:45 AM', type: 'Lecture 2 • LL1', subject: 'AIML (CP)' },
      { slot: '10:00 AM - 10:50 AM', type: 'Lecture 3 • LL3/217', subject: 'PD (BNK) / DM (Library) / EC (Library)' },
      { slot: '10:50 AM - 11:40 AM', type: 'Lecture 4 • LL3/217', subject: 'TOC (MS)' },
      { slot: '12:30 PM - 01:20 PM', type: 'Lecture 5 • LL1/LL2', subject: '.NET (PJT) / ADV. JAVA (NC)' },
      { slot: '01:20 PM - 02:10 PM', type: 'Lecture 6 • LL1/LL2', subject: '.NET (PJT) / ADV. JAVA (NC)' }
    ],
    Friday: [
      { slot: '08:00 AM - 08:55 AM', type: 'Lecture 1 • LL1', subject: '.NET (BD) / ADV. JAVA (LIB)' },
      { slot: '08:55 AM - 09:45 AM', type: 'Lecture 2 • LL1', subject: '.NET (BD) / ADV. JAVA (LIB)' },
      { slot: '10:00 AM - 10:50 AM', type: 'Lecture 3 • LL3', subject: 'PD (BNK) / DM (Library) / EC (Library)' },
      { slot: '10:50 AM - 11:40 AM', type: 'Lecture 4 • LL3', subject: 'PD (BNK) / DM (Library) / EC (Library)' },
      { slot: '12:30 PM - 01:20 PM', type: 'Lecture 5 • LL1', subject: 'React (JMK)' },
      { slot: '01:20 PM - 02:10 PM', type: 'Lecture 6 • LL1', subject: 'React (JMK)' }
    ],
    Saturday: []
  }
};

document.addEventListener('DOMContentLoaded', () => {
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  const now = new Date();
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const headerDateEl = document.getElementById('headerDateText');
  if (headerDateEl) {
    headerDateEl.textContent = `${days[now.getDay()]}, ${String(now.getDate()).padStart(2, '0')} ${months[now.getMonth()]} ${now.getFullYear()}`;
  }

  const pdfDateEl = document.getElementById('pdfDateLabel');
  if (pdfDateEl) {
    pdfDateEl.textContent = `(Uploaded ${String(now.getDate()).padStart(2, '0')} ${months[now.getMonth()].slice(0, 3)} ${now.getFullYear()})`;
  }

  const footerYearEl = document.getElementById('footerYear');
  if (footerYearEl) footerYearEl.textContent = now.getFullYear();

  const semesterTypeSelect = document.getElementById('semesterTypeSelect');
  const semesterSelect = document.getElementById('semesterSelect');
  const classSelect = document.getElementById('classSelect');

  const divScope = typeof window.getPortalDivisionScope === 'function' ? window.getPortalDivisionScope() : 'B';

  function populateSemesters(isOdd, preferredSem) {
    if (!semesterSelect) return;
    if (divScope === '6A' || divScope === '6F') {
      if (semesterTypeSelect) {
        semesterTypeSelect.innerHTML = '<option value="Even Semester" selected>Even Semester</option>';
        semesterTypeSelect.value = 'Even Semester';
      }
      semesterSelect.innerHTML = '<option value="6" selected>Sem 6 (Even)</option>';
      semesterSelect.value = '6';
      populateClasses(divScope === '6F' ? '6CE-F' : '6CE-A');
      return;
    }
    const sems = isOdd ? [1, 3, 5, 7] : [2, 4, 6, 8];
    const tag = isOdd ? 'Odd' : 'Even';
    semesterSelect.innerHTML = sems
      .map((s) => `<option value="${s}">Sem ${s} (${tag})</option>`)
      .join('');
    semesterSelect.value = preferredSem && sems.includes(Number(preferredSem)) ? String(preferredSem) : String(isOdd ? 5 : 6);
    populateClasses();
  }

  function populateClasses(preferredClass) {
    if (!semesterSelect || !classSelect) return;
    if (divScope === '6F') {
      classSelect.innerHTML = `
        <option value="6CE-F">6CE-F (6AIML/DS-F)</option>
        <option value="6IT-F">6IT-F (6AIML/DS-F)</option>
      `;
      classSelect.value = preferredClass === '6IT-F' ? '6IT-F' : '6CE-F';
      return;
    }
    if (divScope === '6A') {
      classSelect.innerHTML = `
        <option value="6CE-A">6CE-A</option>
        <option value="6IT-A">6IT-A</option>
      `;
      classSelect.value = preferredClass === '6IT-A' ? '6IT-A' : '6CE-A';
      return;
    }
    const semNum = semesterSelect.value || '5';
    const ceB = `${semNum}CE-B`;
    const itB = `${semNum}IT-B`;
    const extraSem6 = semNum === '6'
      ? '<option value="6CE-A">6CE-A</option><option value="6IT-A">6IT-A</option><option value="6CE-C">6CE-C</option><option value="6IT-C">6IT-C</option><option value="6CE-F">6CE-F (6AIML/DS-F)</option><option value="6IT-F">6IT-F (6AIML/DS-F)</option><option value="6CE-G">6CE-G</option><option value="6IT-G">6IT-G</option>'
      : '';
    classSelect.innerHTML = `
      <option value="${ceB}">${ceB}</option>
      <option value="${itB}">${itB}</option>
      ${extraSem6}
    `;
    const validSem6Extras = ['6CE-A', '6IT-A', '6CE-C', '6IT-C', '6CE-F', '6IT-F', '6CE-G', '6IT-G'];
    classSelect.value = (semNum === '6' && validSem6Extras.includes(preferredClass))
      ? preferredClass
      : (preferredClass === itB ? itB : ceB);
  }

  const params = new URLSearchParams(window.location.search);
  const urlClass = params.get('class');
  if (urlClass && /^([1-8])(CE|IT)-(A|B)$/.test(urlClass)) {
    const semNum = Number(urlClass.match(/^([1-8])/)[1]);
    const isOdd = semNum % 2 === 1;
    if (semesterTypeSelect) semesterTypeSelect.value = isOdd ? 'Odd Semester' : 'Even Semester';
    populateSemesters(isOdd, semNum);
    populateClasses(urlClass);
  } else {
    if (semesterTypeSelect) semesterTypeSelect.value = 'Even Semester';
    populateSemesters(false, 6);
  }

  if (semesterTypeSelect) {
    semesterTypeSelect.addEventListener('change', () => {
      populateSemesters(semesterTypeSelect.value === 'Odd Semester');
      renderTimetable();
    });
  }

  if (semesterSelect) {
    semesterSelect.addEventListener('change', () => {
      populateClasses();
      renderTimetable();
    });
  }

  if (classSelect) {
    classSelect.addEventListener('change', renderTimetable);
  }

  const searchInput = document.getElementById('tableSearch');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase();
      const slotItems = document.querySelectorAll('.slot-item');
      slotItems.forEach((item) => {
        item.style.display = item.textContent.toLowerCase().includes(query) ? '' : 'none';
      });
    });
  }

  renderTimetable();
});

function renderTimetable() {
  const selectedClass = document.getElementById('classSelect')?.value || '5CE-B';
  const grid = document.getElementById('timetableGrid');
  if (!grid) return;

  // Check if user uploaded a custom timetable in localStorage
  let uploadedMeta = null;
  try {
    const uploads = JSON.parse(localStorage.getItem('uploaded_timetables') || '{}');
    uploadedMeta = uploads[selectedClass] || null;
  } catch (e) {
    uploadedMeta = null;
  }

  const pdfNameEl = document.getElementById('pdfFileName');
  const pdfDateEl = document.getElementById('pdfDateLabel');
  const viewPdfLink = document.getElementById('viewPdfLink');
  const downloadPdfLink = document.getElementById('downloadPdfLink');
  const downloadSqlLink = document.getElementById('downloadSqlLink');
  const defaultPdfPath = 'uploads/timetables/1789139707_5CEIT-B_DIVISION.pdf';

  if (uploadedMeta) {
    if (pdfNameEl) pdfNameEl.textContent = uploadedMeta.fileName;
    if (pdfDateEl) pdfDateEl.textContent = `(Uploaded ${uploadedMeta.uploadedAt})`;
  } else {
    if (pdfNameEl) {
      if (selectedClass === '6CE-F' || selectedClass === '6IT-F' || selectedClass === '6AIML/DS-F') {
        pdfNameEl.textContent = '6CE-F.pdf';
      } else if (selectedClass === '6CE-A' || selectedClass === '6IT-A') {
        pdfNameEl.textContent = '6CE_IT-A.pdf';
      } else if (selectedClass === '5CE-B' || selectedClass === '6CE-B' || selectedClass === '6IT-B') {
        pdfNameEl.textContent = '6CE_IT-B.pdf';
      } else {
        pdfNameEl.textContent = '5CEIT-B DIVISION.pdf';
      }
    }
  }

  if (viewPdfLink) viewPdfLink.href = defaultPdfPath;
  if (downloadPdfLink) {
    downloadPdfLink.href = defaultPdfPath;
    downloadPdfLink.setAttribute('download', pdfNameEl ? pdfNameEl.textContent : 'timetable.pdf');
  }

  if (downloadSqlLink) {
    if (uploadedMeta && uploadedMeta.sqlContent) {
      const blob = new Blob([uploadedMeta.sqlContent], { type: 'application/sql;charset=utf-8' });
      downloadSqlLink.href = URL.createObjectURL(blob);
      downloadSqlLink.setAttribute('download', uploadedMeta.sqlFileName || `${selectedClass}_timetable.sql`);
    } else {
      const sqlFile = (selectedClass === '6CE-G' || selectedClass === '6IT-G' || selectedClass === '6CE/IT-G')
        ? '6CE-G_timetable.sql'
        : (selectedClass === '6CE-C' || selectedClass === '6IT-C' || selectedClass === '6CE/IT-C')
          ? '6CE-C_timetable.sql'
          : (selectedClass === '6CE-F' || selectedClass === '6IT-F' || selectedClass === '6AIML/DS-F')
            ? '6CE-F_timetable.sql'
            : (selectedClass === '6CE-A' || selectedClass === '6IT-A')
              ? '6CE-A_timetable.sql'
              : `${selectedClass}_timetable.sql`;
      downloadSqlLink.href = `../sql_folder/${sqlFile}`;
      downloadSqlLink.setAttribute('download', sqlFile);
    }
  }

  const schedule = (selectedClass === '6CE-G' || selectedClass === '6IT-G' || selectedClass === '6CE/IT-G')
    ? CURRICULUM_DATA['6CE/IT-G']
    : (selectedClass === '6CE-C' || selectedClass === '6IT-C' || selectedClass === '6CE/IT-C')
      ? CURRICULUM_DATA['6CE/IT-C']
      : (selectedClass === '6CE-F' || selectedClass === '6IT-F' || selectedClass === '6AIML/DS-F')
        ? CURRICULUM_DATA['6AIML/DS-F']
        : (selectedClass === '6CE-A' || selectedClass === '6IT-A')
          ? CURRICULUM_DATA['6CE/IT-A']
          : (selectedClass === '6CE-B' || selectedClass === '6IT-B')
            ? CURRICULUM_DATA['6CE/IT-B']
            : (selectedClass.includes('IT') ? CURRICULUM_DATA['5IT-B'] : CURRICULUM_DATA['5CE-B']);
  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const todayName = dayNames[new Date().getDay()];
  const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  grid.innerHTML = weekDays
    .map((day) => {
      const slots = schedule[day] || [];
      const isToday = day === todayName;
      const slotsHtml =
        slots.length === 0
          ? '<li class="empty-state">No scheduled lectures.</li>'
          : slots
              .map(
                (s) => `
              <li class="slot-item">
                <div class="slot-time">${escapeHtml(s.slot)}</div>
                <div class="slot-subject">${escapeHtml(s.subject)}</div>
                <div class="slot-type">${escapeHtml(s.type)}</div>
              </li>
            `
              )
              .join('');

      return `
        <div class="day-card ${isToday ? 'today' : ''}">
          <div class="day-header">
            <span class="day-title">${day}</span>
            <span class="day-badge">${isToday ? 'Today' : `${slots.length} Slots`}</span>
          </div>
          <ul class="slots-list">
            ${slotsHtml}
          </ul>
        </div>
      `;
    })
    .join('');
}
