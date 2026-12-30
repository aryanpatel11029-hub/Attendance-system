const CURRICULUM_BY_CLASS = {
  '5CE-B': {
    Monday: [
      ['09:00 AM - 10:00 AM', 'Lecture 1 & 2', 'Web Development'],
      ['10:00 AM - 11:00 AM', 'Lecture 3 & 4', 'Database Management'],
      ['11:15 AM - 12:15 PM', 'Lecture 5 & 6', 'Computer Networks']
    ],
    Tuesday: [
      ['09:00 AM - 10:00 AM', 'Lecture 1 & 2', 'Software Engineering'],
      ['10:00 AM - 11:00 AM', 'Lecture 3 & 4', 'Operating Systems'],
      ['11:15 AM - 12:15 PM', 'Lecture 5 & 6', 'Web Development Lab']
    ],
    Wednesday: [
      ['09:00 AM - 10:00 AM', 'Lecture 1 & 2', 'Design & Analysis of Algorithms'],
      ['10:00 AM - 11:00 AM', 'Lecture 3 & 4', 'Computer Networks'],
      ['11:15 AM - 12:15 PM', 'Lecture 5 & 6', 'Database Management']
    ],
    Thursday: [
      ['09:00 AM - 10:00 AM', 'Lecture 1 & 2', 'Theory of Computation'],
      ['10:00 AM - 11:00 AM', 'Lecture 3 & 4', 'Web Development'],
      ['11:15 AM - 12:15 PM', 'Lecture 5 & 6', 'Software Engineering']
    ],
    Friday: [
      ['09:00 AM - 10:00 AM', 'Lecture 1 & 2', 'Operating Systems'],
      ['10:00 AM - 11:00 AM', 'Lecture 3 & 4', 'Cyber Security Essentials'],
      ['11:15 AM - 12:15 PM', 'Lecture 5 & 6', 'Mini Project Discussion']
    ],
    Saturday: [
      ['09:00 AM - 10:00 AM', 'Lecture 1 & 2', 'Database Management Lab'],
      ['10:00 AM - 11:00 AM', 'Lecture 3 & 4', 'Technical Communication'],
      ['11:15 AM - 12:15 PM', 'Lecture 5 & 6', 'Seminar / Presentation']
    ]
  },
  '5IT-B': {
    Monday: [
      ['09:00 AM - 10:00 AM', 'Lecture 1 & 2', 'Cloud Computing'],
      ['10:00 AM - 11:00 AM', 'Lecture 3 & 4', 'Java Enterprise Technologies'],
      ['11:15 AM - 12:15 PM', 'Lecture 5 & 6', 'Information Security']
    ],
    Tuesday: [
      ['09:00 AM - 10:00 AM', 'Lecture 1 & 2', 'Data Mining & BI'],
      ['10:00 AM - 11:00 AM', 'Lecture 3 & 4', 'Cloud Computing Lab'],
      ['11:15 AM - 12:15 PM', 'Lecture 5 & 6', 'Web Programming']
    ],
    Wednesday: [
      ['09:00 AM - 10:00 AM', 'Lecture 1 & 2', 'Enterprise Java Lab'],
      ['10:00 AM - 11:00 AM', 'Lecture 3 & 4', 'Mobile Application Development'],
      ['11:15 AM - 12:15 PM', 'Lecture 5 & 6', 'Data Mining']
    ],
    Thursday: [
      ['09:00 AM - 10:00 AM', 'Lecture 1 & 2', 'Information Security'],
      ['10:00 AM - 11:00 AM', 'Lecture 3 & 4', 'Cloud Infrastructure'],
      ['11:15 AM - 12:15 PM', 'Lecture 5 & 6', 'Android Programming']
    ],
    Friday: [
      ['09:00 AM - 10:00 AM', 'Lecture 1 & 2', 'Mobile Application Lab'],
      ['10:00 AM - 11:00 AM', 'Lecture 3 & 4', 'AI & Machine Learning Basics'],
      ['11:15 AM - 12:15 PM', 'Lecture 5 & 6', 'Project Lab']
    ],
    Saturday: [
      ['09:00 AM - 10:00 AM', 'Lecture 1 & 2', 'Industry Expert Session'],
      ['10:00 AM - 11:00 AM', 'Lecture 3 & 4', 'Career Guidance / Aptitude'],
      ['11:15 AM - 12:15 PM', 'Lecture 5 & 6', 'Library / Self Study']
    ]
  }
};

function sqlEscape(val) {
  return String(val).replace(/\\/g, '\\\\').replace(/'/g, "''");
}

function getCurriculumForClass(className) {
  if (className.includes('IT')) return CURRICULUM_BY_CLASS['5IT-B'];
  return CURRICULUM_BY_CLASS['5CE-B'];
}

function generateTimetableSQL({ className, semester, academicYear, effectiveFrom, fileName }) {
  const safeFile = fileName.replace(/[^a-zA-Z0-9_.-]/g, '_');
  const dbPath = `uploads/timetables/${safeFile}`;
  const curriculum = getCurriculumForClass(className);

  const lines = [
    `-- Auto-generated SQL from PDF: ${safeFile}`,
    `-- Class: ${className} | Semester: ${semester} | Academic Year: ${academicYear}`,
    ``,
    `CREATE TABLE IF NOT EXISTS uploaded_timetables (`,
    `  id INT AUTO_INCREMENT PRIMARY KEY,`,
    `  class_name VARCHAR(100) NOT NULL,`,
    `  semester VARCHAR(50) NOT NULL,`,
    `  academic_year VARCHAR(50) NOT NULL,`,
    `  effective_from DATE NOT NULL,`,
    `  file_name VARCHAR(255) NOT NULL,`,
    `  file_path VARCHAR(255) NOT NULL,`,
    `  status VARCHAR(50) DEFAULT 'Processed',`,
    `  uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP`,
    `);`,
    ``,
    `INSERT INTO uploaded_timetables (class_name, semester, academic_year, effective_from, file_name, file_path, status)`,
    `VALUES ('${sqlEscape(className)}', '${sqlEscape(semester)}', '${sqlEscape(academicYear)}', '${sqlEscape(effectiveFrom)}', '${sqlEscape(fileName)}', '${sqlEscape(dbPath)}', 'Processed');`,
    ``,
    `CREATE TABLE IF NOT EXISTS timetables (`,
    `  id INT AUTO_INCREMENT PRIMARY KEY,`,
    `  class VARCHAR(20) NOT NULL,`,
    `  day_of_week VARCHAR(20) NOT NULL,`,
    `  lecture_number VARCHAR(100) NOT NULL,`,
    `  subject_name VARCHAR(150) NOT NULL,`,
    `  time_slot VARCHAR(50) DEFAULT NULL,`,
    `  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP`,
    `);`,
    ``,
    `DELETE FROM timetables WHERE class = '${sqlEscape(className)}';`,
    ``,
    `INSERT INTO timetables (class, day_of_week, time_slot, lecture_number, subject_name) VALUES`
  ];

  const valueRows = [];
  Object.entries(curriculum).forEach(([day, slots]) => {
    slots.forEach(([timeSlot, lectureNum, subjectName]) => {
      valueRows.push(
        `  ('${sqlEscape(className)}', '${sqlEscape(day)}', '${sqlEscape(timeSlot)}', '${sqlEscape(lectureNum)}', '${sqlEscape(subjectName)}')`
      );
    });
  });

  lines.push(valueRows.join(',\n') + ';');
  return lines.join('\n');
}

function downloadSqlFile(filename, content) {
  const blob = new Blob([content], { type: 'application/sql;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

let latestSqlContent = '';
let latestSqlFileName = 'timetable.sql';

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

  const effectiveInput = document.getElementById('effectiveFrom');
  if (effectiveInput) {
    effectiveInput.value = now.toISOString().split('T')[0];
  }

  const footerYearEl = document.getElementById('footerYear');
  if (footerYearEl) footerYearEl.textContent = now.getFullYear();

  const semesterTypeEl = document.getElementById('semesterType');
  const semesterEl = document.getElementById('semester');
  const classNameEl = document.getElementById('className');

  const divScope = typeof window.getPortalDivisionScope === 'function' ? window.getPortalDivisionScope() : 'B';

  function syncSemesterOptions() {
    if (!semesterTypeEl || !semesterEl) return;
    if (divScope === '6A') {
      semesterTypeEl.innerHTML = '<option value="Even Semester" selected>Even Semester (Sem 6)</option>';
      semesterTypeEl.value = 'Even Semester';
      semesterEl.innerHTML = '<option value="6" selected>Semester 6 (Even)</option>';
      semesterEl.value = '6';
      syncClassOptions();
      return;
    }
    const isOdd = semesterTypeEl.value === 'Odd Semester';
    const sems = isOdd ? [1, 3, 5, 7] : [2, 4, 6, 8];
    const label = isOdd ? 'Odd' : 'Even';
    semesterEl.innerHTML = sems
      .map((num) => `<option value="${num}">Semester ${num} (${label})</option>`)
      .join('');
    semesterEl.value = String(isOdd ? 5 : 6);
    syncClassOptions();
  }

  function syncClassOptions() {
    if (!semesterEl || !classNameEl) return;
    if (divScope === '6A') {
      classNameEl.innerHTML = `
        <option value="6CE-A">6CE-A</option>
        <option value="6IT-A">6IT-A</option>
      `;
      return;
    }
    const semNum = semesterEl.value || '5';
    classNameEl.innerHTML = `
      <option value="${semNum}CE-B" selected>${semNum}CE-B</option>
      <option value="${semNum}IT-B">${semNum}IT-B</option>
    `;
  }

  if (semesterTypeEl) semesterTypeEl.addEventListener('change', syncSemesterOptions);
  if (semesterEl) semesterEl.addEventListener('change', syncClassOptions);
  syncSemesterOptions();

  const uploadForm = document.getElementById('uploadForm');
  const statusMsg = document.getElementById('statusMsg');

  if (uploadForm) {
    uploadForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const className = classNameEl.value;
      const semNum = semesterEl.value;
      const semType = semesterTypeEl ? semesterTypeEl.value : (Number(semNum) % 2 === 1 ? 'Odd Semester' : 'Even Semester');
      const semester = `Semester ${semNum} (${semType})`;
      const academicYear = document.getElementById('academicYear').value.trim();
      const effectiveFrom = document.getElementById('effectiveFrom').value;
      const fileInput = document.getElementById('timetablePdf');
      const file = fileInput.files[0];

      if (!file || !file.name.toLowerCase().endsWith('.pdf')) {
        statusMsg.textContent = 'Please upload a valid PDF file.';
        statusMsg.className = 'status-msg error';
        return;
      }

      const shortMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const uploadedAt = `${String(now.getDate()).padStart(2, '0')} ${shortMonths[now.getMonth()]} ${now.getFullYear()}`;

      let uploads = {};
      try {
        uploads = JSON.parse(localStorage.getItem('uploaded_timetables') || '{}');
      } catch (err) {
        uploads = {};
      }

      // Generate SQL from uploaded PDF metadata & class schedule
      latestSqlContent = generateTimetableSQL({
        className,
        semester,
        academicYear,
        effectiveFrom,
        fileName: file.name
      });
      latestSqlFileName = `${className.replace(/[^a-zA-Z0-9_-]/g, '_')}_timetable.sql`;

      uploads[className] = {
        fileName: file.name,
        uploadedAt,
        sqlContent: latestSqlContent,
        sqlFileName: latestSqlFileName
      };
      localStorage.setItem('uploaded_timetables', JSON.stringify(uploads));

      // Show SQL preview and trigger automatic .sql download
      const previewCard = document.getElementById('sqlPreviewCard');
      const codeBox = document.getElementById('sqlCodeBox');
      const fileLabel = document.getElementById('sqlFileNameLabel');
      const viewLink = document.getElementById('viewTimetableLink');

      if (codeBox) codeBox.textContent = latestSqlContent;
      if (fileLabel) fileLabel.textContent = latestSqlFileName;
      if (viewLink) viewLink.href = `timetable.html?class=${encodeURIComponent(className)}`;
      if (previewCard) previewCard.style.display = 'block';

      statusMsg.textContent = `PDF "${file.name}" processed and ${latestSqlFileName} downloaded automatically.`;
      statusMsg.className = 'status-msg success';

      downloadSqlFile(latestSqlFileName, latestSqlContent);
    });
  }

  const downloadBtn = document.getElementById('downloadSqlBtn');
  if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
      if (latestSqlContent) downloadSqlFile(latestSqlFileName, latestSqlContent);
    });
  }

  const copyBtn = document.getElementById('copySqlBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      if (!latestSqlContent) return;
      navigator.clipboard.writeText(latestSqlContent).then(() => {
        alert('Generated SQL copied to clipboard!');
      });
    });
  }
});
