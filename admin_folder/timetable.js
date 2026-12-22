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

  const classSelect = document.getElementById('classSelect');
  const params = new URLSearchParams(window.location.search);
  const urlClass = params.get('class');
  if (classSelect && urlClass && CURRICULUM_DATA[urlClass]) {
    classSelect.value = urlClass;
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
    if (pdfNameEl) pdfNameEl.textContent = selectedClass === '5CE-B' ? '6CE_IT-B.pdf' : '5CEIT-B DIVISION.pdf';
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
    } else if (selectedClass === '5CE-B') {
      downloadSqlLink.href = '5CE-B_timetable.sql';
      downloadSqlLink.setAttribute('download', '5CE-B_timetable.sql');
    } else {
      const scheduleObj = CURRICULUM_DATA[selectedClass] || CURRICULUM_DATA['5IT-B'];
      const rows = [];
      Object.entries(scheduleObj).forEach(([day, slots]) => {
        slots.forEach((s) => {
          rows.push(`  ('${selectedClass}', '${day}', '${s.slot}', '${s.type}', '${s.subject}')`);
        });
      });
      const sqlText = `-- Auto-generated SQL for ${selectedClass}\nDELETE FROM timetables WHERE class = '${selectedClass}';\nINSERT INTO timetables (class, day_of_week, time_slot, lecture_number, subject_name) VALUES\n${rows.join(',\n')};`;
      const blob = new Blob([sqlText], { type: 'application/sql;charset=utf-8' });
      downloadSqlLink.href = URL.createObjectURL(blob);
      downloadSqlLink.setAttribute('download', `${selectedClass}_timetable.sql`);
    }
  }

  const schedule = CURRICULUM_DATA[selectedClass] || CURRICULUM_DATA['5CE-B'];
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
