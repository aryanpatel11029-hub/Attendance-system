function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const DEFAULT_STUDENTS = {
  '5CE-B': [
    { roll: '2026CSE001', name: 'Aayush Sharma', status: 'Present', time: '09:15 AM', remarks: '-' },
    { roll: '2026CSE002', name: 'Bhumika Patel', status: 'Present', time: '09:16 AM', remarks: '-' },
    { roll: '2026CSE003', name: 'Chirag Mehta', status: 'Absent', time: '09:20 AM', remarks: 'Medical leave' },
    { roll: '2026CSE004', name: 'Dhruvi Joshi', status: 'Present', time: '09:15 AM', remarks: '-' },
    { roll: '2026CSE005', name: 'Harshil Raj', status: 'Present', time: '09:18 AM', remarks: '-' },
    { roll: '2026CSE006', name: 'Janvi Trivedi', status: 'Absent', time: '09:21 AM', remarks: '-' },
    { roll: '2026CSE007', name: 'Keval Parmar', status: 'Present', time: '09:14 AM', remarks: '-' },
    { roll: '2026CSE008', name: 'Maitri Shah', status: 'Present', time: '09:17 AM', remarks: '-' },
    { roll: '2026CSE009', name: 'Naman Vyas', status: 'Not Marked', time: '-', remarks: '-' },
    { roll: '2026CSE010', name: 'Priya Solanki', status: 'Present', time: '09:19 AM', remarks: '-' }
  ],
  '5IT-B': [
    { roll: '2026IT001', name: 'Rohan Desai', status: 'Present', time: '10:05 AM', remarks: '-' },
    { roll: '2026IT002', name: 'Sneha Kulkarni', status: 'Present', time: '10:06 AM', remarks: '-' },
    { roll: '2026IT003', name: 'Tirth Patel', status: 'Absent', time: '10:10 AM', remarks: '-' },
    { roll: '2026IT004', name: 'Urvi Nair', status: 'Present', time: '10:04 AM', remarks: '-' },
    { roll: '2026IT005', name: 'Varun Bhatt', status: 'Not Marked', time: '-', remarks: '-' }
  ],
  '6CE-B': [],
  '6IT-B': []
};

if (Array.isArray(window.SEM6_STUDENTS)) {
  window.SEM6_STUDENTS.forEach((st) => {
    if (!DEFAULT_STUDENTS[st.class]) DEFAULT_STUDENTS[st.class] = [];
    DEFAULT_STUDENTS[st.class].push({
      roll: st.roll,
      name: st.name,
      status: 'Not Marked',
      time: '-',
      remarks: st.enrollment || '-'
    });
  });
}

const TIMETABLE_BY_CLASS = {
  '6CE/IT-B': {
    Monday: [
      { slot: '08:00 AM - 08:55 AM (Lecture 1)', subject: '.NET (BD) / ADV. JAVA (NC)' },
      { slot: '08:55 AM - 09:45 AM (Lecture 2)', subject: '.NET (BD) / ADV. JAVA (NC)' },
      { slot: '10:00 AM - 10:50 AM (Lecture 3)', subject: 'PD Batch 1 (BNK) / PD Batch 2 (Library) / DM (VB) / EC (RKI)' },
      { slot: '10:50 AM - 11:40 AM (Lecture 4)', subject: 'TOC (MS)' },
      { slot: '12:30 PM - 01:20 PM (Lecture 5)', subject: 'AIML (CP)' },
      { slot: '01:20 PM - 02:10 PM (Lecture 6)', subject: 'AIML (CP)' }
    ],
    Tuesday: [
      { slot: '08:00 AM - 08:55 AM (Lecture 1)', subject: 'AIML (CP)' },
      { slot: '08:55 AM - 09:45 AM (Lecture 2)', subject: 'AIML (CP)' },
      { slot: '10:00 AM - 10:50 AM (Lecture 3)', subject: 'PD Batch 1 (BNK) / PD Batch 2 (Library) / DM (VB) / EC (RKI)' },
      { slot: '10:50 AM - 11:40 AM (Lecture 4)', subject: 'PD Batch 1 (BNK) / PD Batch 2 (Library) / DM (VB) / EC (RKI)' },
      { slot: '12:30 PM - 01:20 PM (Lecture 5)', subject: 'PD Batch 1 (Library) / PD Batch 2 (BNK) / DM (Library) / EC (Library)' },
      { slot: '01:20 PM - 02:10 PM (Lecture 6)', subject: 'CCT (T&P Department)' }
    ],
    Wednesday: [
      { slot: '08:00 AM - 08:55 AM (Lecture 1)', subject: 'PD Batch 1 (Library) / PD Batch 2 (BNK) / DM (Library) / EC (Library)' },
      { slot: '08:55 AM - 09:45 AM (Lecture 2)', subject: 'PD Batch 1 (Library) / PD Batch 2 (BNK) / DM (Library) / EC (Library)' },
      { slot: '10:00 AM - 10:50 AM (Lecture 3)', subject: '.NET (PJT) / ADV. JAVA (NC)' },
      { slot: '10:50 AM - 11:40 AM (Lecture 4)', subject: '.NET (PJT) / ADV. JAVA (NC)' },
      { slot: '12:30 PM - 01:20 PM (Lecture 5)', subject: 'React (JMK)' },
      { slot: '01:20 PM - 02:10 PM (Lecture 6)', subject: 'React (JMK)' }
    ],
    Thursday: [
      { slot: '08:00 AM - 08:55 AM (Lecture 1)', subject: 'AIML (HS)' },
      { slot: '08:55 AM - 09:45 AM (Lecture 2)', subject: 'AIML (HS)' },
      { slot: '10:00 AM - 10:50 AM (Lecture 3)', subject: 'React (SMS)' },
      { slot: '10:50 AM - 11:40 AM (Lecture 4)', subject: 'React (SMS)' },
      { slot: '12:30 PM - 01:20 PM (Lecture 5)', subject: '.NET (BD) / ADV. JAVA (NC)' },
      { slot: '01:20 PM - 02:10 PM (Lecture 6)', subject: '.NET (BD) / ADV. JAVA (NC)' }
    ],
    Friday: [
      { slot: '08:00 AM - 08:55 AM (Lecture 1)', subject: 'React (SMS)' },
      { slot: '08:55 AM - 09:45 AM (Lecture 2)', subject: 'React (SMS)' },
      { slot: '10:00 AM - 10:50 AM (Lecture 3)', subject: 'TOC (MS)' },
      { slot: '10:50 AM - 11:40 AM (Lecture 4)', subject: 'TOC (MS)' },
      { slot: '12:30 PM - 01:20 PM (Lecture 5)', subject: 'CCT (T&P Department)' },
      { slot: '01:20 PM - 02:10 PM (Lecture 6)', subject: 'CCT (T&P Department)' }
    ]
  },
  CE: {
    Monday: [
      { slot: '09:00 AM - 10:00 AM (Lecture 1 & 2)', subject: 'Web Development' },
      { slot: '10:00 AM - 11:00 AM (Lecture 3 & 4)', subject: 'Database Management' },
      { slot: '11:15 AM - 12:15 PM (Lecture 5 & 6)', subject: 'Computer Networks' }
    ],
    Tuesday: [
      { slot: '09:00 AM - 10:00 AM (Lecture 1 & 2)', subject: 'Software Engineering' },
      { slot: '10:00 AM - 11:00 AM (Lecture 3 & 4)', subject: 'Operating Systems' },
      { slot: '11:15 AM - 12:15 PM (Lecture 5 & 6)', subject: 'Web Development Lab' }
    ],
    Wednesday: [
      { slot: '09:00 AM - 10:00 AM (Lecture 1 & 2)', subject: 'Design & Analysis of Algorithms' },
      { slot: '10:00 AM - 11:00 AM (Lecture 3 & 4)', subject: 'Computer Networks' },
      { slot: '11:15 AM - 12:15 PM (Lecture 5 & 6)', subject: 'Database Management' }
    ],
    Thursday: [
      { slot: '09:00 AM - 10:00 AM (Lecture 1 & 2)', subject: 'Theory of Computation' },
      { slot: '10:00 AM - 11:00 AM (Lecture 3 & 4)', subject: 'Web Development' },
      { slot: '11:15 AM - 12:15 PM (Lecture 5 & 6)', subject: 'Software Engineering' }
    ],
    Friday: [
      { slot: '09:00 AM - 10:00 AM (Lecture 1 & 2)', subject: 'Operating Systems' },
      { slot: '10:00 AM - 11:00 AM (Lecture 3 & 4)', subject: 'Cyber Security Essentials' },
      { slot: '11:15 AM - 12:15 PM (Lecture 5 & 6)', subject: 'Mini Project Discussion' }
    ],
    Saturday: [
      { slot: '09:00 AM - 10:00 AM (Lecture 1 & 2)', subject: 'Database Management Lab' },
      { slot: '10:00 AM - 11:00 AM (Lecture 3 & 4)', subject: 'Technical Communication' },
      { slot: '11:15 AM - 12:15 PM (Lecture 5 & 6)', subject: 'Seminar / Presentation' }
    ]
  },
  IT: {
    Monday: [
      { slot: '09:00 AM - 10:00 AM (Lecture 1 & 2)', subject: 'Cloud Computing' },
      { slot: '10:00 AM - 11:00 AM (Lecture 3 & 4)', subject: 'Java Enterprise Technologies' },
      { slot: '11:15 AM - 12:15 PM (Lecture 5 & 6)', subject: 'Information Security' }
    ],
    Tuesday: [
      { slot: '09:00 AM - 10:00 AM (Lecture 1 & 2)', subject: 'Data Mining & BI' },
      { slot: '10:00 AM - 11:00 AM (Lecture 3 & 4)', subject: 'Cloud Computing Lab' },
      { slot: '11:15 AM - 12:15 PM (Lecture 5 & 6)', subject: 'Web Programming' }
    ],
    Wednesday: [
      { slot: '09:00 AM - 10:00 AM (Lecture 1 & 2)', subject: 'Enterprise Java Lab' },
      { slot: '10:00 AM - 11:00 AM (Lecture 3 & 4)', subject: 'Mobile Application Development' },
      { slot: '11:15 AM - 12:15 PM (Lecture 5 & 6)', subject: 'Data Mining' }
    ],
    Thursday: [
      { slot: '09:00 AM - 10:00 AM (Lecture 1 & 2)', subject: 'Information Security' },
      { slot: '10:00 AM - 11:00 AM (Lecture 3 & 4)', subject: 'Cloud Infrastructure' },
      { slot: '11:15 AM - 12:15 PM (Lecture 5 & 6)', subject: 'Android Programming' }
    ],
    Friday: [
      { slot: '09:00 AM - 10:00 AM (Lecture 1 & 2)', subject: 'Mobile Application Lab' },
      { slot: '10:00 AM - 11:00 AM (Lecture 3 & 4)', subject: 'AI & Machine Learning Basics' },
      { slot: '11:15 AM - 12:15 PM (Lecture 5 & 6)', subject: 'Project Lab' }
    ],
    Saturday: [
      { slot: '09:00 AM - 10:00 AM (Lecture 1 & 2)', subject: 'Industry Expert Session' },
      { slot: '10:00 AM - 11:00 AM (Lecture 3 & 4)', subject: 'Career Guidance / Aptitude' },
      { slot: '11:15 AM - 12:15 PM (Lecture 5 & 6)', subject: 'Library / Self Study' }
    ]
  }
};

function syncAdminSubjectsAndSlots() {
  const filterClassEl = document.getElementById('filterClass');
  const subjectEl = document.getElementById('filterSubject');
  const slotEl = document.getElementById('filterSlot');
  if (!filterClassEl || !subjectEl || !slotEl) return;

  const selectedClass = filterClassEl.value || '5CE-B';
  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const dayName = dayNames[selectedDate.getDay()];

  const scheduleMap =
    selectedClass === '6CE-B' || selectedClass === '6IT-B'
      ? TIMETABLE_BY_CLASS['6CE/IT-B']
      : selectedClass.includes('IT')
        ? TIMETABLE_BY_CLASS.IT
        : TIMETABLE_BY_CLASS.CE;

  const dayEntries = scheduleMap[dayName] || [];
  const allEntries = Object.values(scheduleMap).flat();
  const entries = dayEntries.length > 0 ? dayEntries : allEntries;

  const uniqueSubjects = [...new Set(entries.map((e) => e.subject))];
  const uniqueSlots = [...new Set(entries.map((e) => e.slot))];

  subjectEl.innerHTML =
    `<option value="">All Subjects (${escapeHtml(dayName)})</option>` +
    uniqueSubjects.map((subj) => `<option value="${escapeHtml(subj)}">${escapeHtml(subj)}</option>`).join('');

  slotEl.innerHTML =
    `<option value="">All Slots (${escapeHtml(dayName)})</option>` +
    uniqueSlots.map((sl) => `<option value="${escapeHtml(sl)}">${escapeHtml(sl)}</option>`).join('');
}

let selectedDate = new Date();
let calendarMonthDate = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1);

function formatYMD(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, '0');
  const d = String(dateObj.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatReadableDate(dateObj) {
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  const d = String(dateObj.getDate()).padStart(2, '0');
  return `${d} ${months[dateObj.getMonth()]} ${dateObj.getFullYear()}`;
}

document.addEventListener('DOMContentLoaded', () => {
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // Header & Footer live dates
  const now = new Date();
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const headerDateEl = document.getElementById('headerDateText');
  if (headerDateEl) {
    headerDateEl.textContent = `${days[now.getDay()]}, ${formatReadableDate(now)}`;
  }

  const footerYearEl = document.getElementById('footerYear');
  if (footerYearEl) {
    footerYearEl.textContent = now.getFullYear();
  }

  // Initialize filter date input
  const filterDateInput = document.getElementById('filterDate');
  if (filterDateInput) {
    filterDateInput.value = formatYMD(selectedDate);
  }

  // Search filter
  const tableSearch = document.getElementById('tableSearch');
  if (tableSearch) {
    tableSearch.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase();
      const rows = document.querySelectorAll('#attendanceTable tbody tr');
      rows.forEach((row) => {
        row.style.display = row.textContent.toLowerCase().includes(query) ? '' : 'none';
      });
    });
  }

  // Filter form submit
  const filterForm = document.getElementById('filterForm');
  if (filterForm) {
    filterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (filterDateInput && filterDateInput.value) {
        const [y, m, d] = filterDateInput.value.split('-').map(Number);
        selectedDate = new Date(y, m - 1, d);
        calendarMonthDate = new Date(y, m - 1, 1);
      }
      syncAdminSubjectsAndSlots();
      renderAttendanceView();
    });
  }

  if (filterDateInput) {
    filterDateInput.addEventListener('change', () => {
      if (filterDateInput.value) {
        const [y, m, d] = filterDateInput.value.split('-').map(Number);
        selectedDate = new Date(y, m - 1, d);
        calendarMonthDate = new Date(y, m - 1, 1);
        syncAdminSubjectsAndSlots();
        renderAttendanceView();
      }
    });
  }

  const filterSemType = document.getElementById('filterSemType');
  const filterSem = document.getElementById('filterSem');
  const filterClass = document.getElementById('filterClass');

  const divScope = typeof window.getPortalDivisionScope === 'function' ? window.getPortalDivisionScope() : 'B';

  function syncAdminSemesters() {
    if (!filterSemType || !filterSem) return;
    if (divScope === '6A' || divScope === '6F') {
      filterSemType.innerHTML = '<option value="Even Semester" selected>Even Semester</option>';
      filterSemType.value = 'Even Semester';
      filterSem.innerHTML = '<option value="6" selected>Sem 6 (Even)</option>';
      filterSem.value = '6';
      syncAdminClasses();
      return;
    }
    const isOdd = filterSemType.value === 'Odd Semester';
    const sems = isOdd ? [1, 3, 5, 7] : [2, 4, 6, 8];
    const tag = isOdd ? 'Odd' : 'Even';
    filterSem.innerHTML = sems
      .map((s) => `<option value="${s}">Sem ${s} (${tag})</option>`)
      .join('');
    filterSem.value = String(isOdd ? 5 : 6);
    syncAdminClasses();
  }

  function syncAdminClasses() {
    if (!filterSem || !filterClass) return;
    if (divScope === '6F') {
      filterClass.innerHTML = `
        <option value="6CE-F">6CE-F</option>
        <option value="6IT-F">6IT-F</option>
      `;
      filterClass.value = '6CE-F';
      syncAdminSubjectsAndSlots();
      return;
    }
    if (divScope === '6A') {
      filterClass.innerHTML = `
        <option value="6CE-A">6CE-A</option>
        <option value="6IT-A">6IT-A</option>
      `;
      filterClass.value = '6CE-A';
      syncAdminSubjectsAndSlots();
      return;
    }
    const sem = filterSem.value || '5';
    filterClass.innerHTML = `
      <option value="${sem}CE-B">${sem}CE-B</option>
      <option value="${sem}IT-B">${sem}IT-B</option>
      ${sem === '6' ? `
        <option value="6CE-A">6CE-A</option>
        <option value="6IT-A">6IT-A</option>
        <option value="6CE-C">6CE-C</option>
        <option value="6IT-C">6IT-C</option>
        <option value="6CE-F">6CE-F</option>
        <option value="6IT-F">6IT-F</option>
        <option value="6CE-G">6CE-G</option>
        <option value="6IT-G">6IT-G</option>
      ` : ''}
    `;
    filterClass.value = `${sem}CE-B`;
    syncAdminSubjectsAndSlots();
  }

  if (filterSemType) {
    filterSemType.addEventListener('change', () => {
      syncAdminSemesters();
      renderAttendanceView();
    });
  }
  if (filterSem) {
    filterSem.addEventListener('change', () => {
      syncAdminClasses();
      renderAttendanceView();
    });
  }
  if (filterClass) {
    filterClass.addEventListener('change', () => {
      syncAdminSubjectsAndSlots();
      renderAttendanceView();
    });
  }
  syncAdminSemesters();

  renderAttendanceView();
});

function resetFilters() {
  selectedDate = new Date();
  calendarMonthDate = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1);
  const filterDateInput = document.getElementById('filterDate');
  const filterSemType = document.getElementById('filterSemType');
  const filterSem = document.getElementById('filterSem');
  const filterClass = document.getElementById('filterClass');
  if (filterDateInput) filterDateInput.value = formatYMD(selectedDate);
  if (filterSemType) filterSemType.value = 'Odd Semester';
  if (filterSem) {
    filterSem.innerHTML = [1, 3, 5, 7].map((s) => `<option value="${s}">Sem ${s} (Odd)</option>`).join('');
    filterSem.value = '5';
  }
  if (filterClass) {
    filterClass.innerHTML = '<option value="5CE-B">5CE-B</option><option value="5IT-B">5IT-B</option>';
    filterClass.value = '5CE-B';
  }
  syncAdminSubjectsAndSlots();
  renderAttendanceView();
}

function changeCalendarMonth(delta) {
  calendarMonthDate = new Date(
    calendarMonthDate.getFullYear(),
    calendarMonthDate.getMonth() + delta,
    1
  );
  renderCalendar();
}

function renderAttendanceView() {
  const filterClassSelect = document.getElementById('filterClass');
  const selectedClass = filterClassSelect ? filterClassSelect.value : '5CE-B';
  const selectedYMD = formatYMD(selectedDate);

  const selectedDateBadge = document.getElementById('selectedDateBadge');
  if (selectedDateBadge) {
    selectedDateBadge.textContent = formatReadableDate(selectedDate);
  }

  // Merge stored attendance records from attendance_tracking.html (localStorage) if any
  let storedRecords = [];
  try {
    storedRecords = JSON.parse(localStorage.getItem('attendance_records') || '[]');
  } catch (err) {
    storedRecords = [];
  }

  const branchFallback = selectedClass.includes('IT') ? DEFAULT_STUDENTS['5IT-B'] : DEFAULT_STUDENTS['5CE-B'];
  const baseStudents = (DEFAULT_STUDENTS[selectedClass] || branchFallback).map((s) => ({
    ...s
  }));

  const classDateHasLogs = storedRecords.some((rec) => rec.class === selectedClass && rec.date === selectedYMD);

  storedRecords.forEach((rec) => {
    if (rec.class === selectedClass && rec.date === selectedYMD) {
      const existing = baseStudents.find((s) => s.roll === rec.roll);
      if (existing) {
        existing.status = rec.status;
        existing.time = rec.time || '09:30 AM';
      } else {
        baseStudents.push({
          roll: rec.roll,
          name: rec.name,
          status: rec.status,
          time: rec.time || '09:30 AM',
          remarks: '-'
        });
      }
    }
  });

  if (classDateHasLogs) {
    baseStudents.forEach((s) => {
      if (s.status === 'Not Marked') {
        s.status = 'Present';
        s.time = 'Auto';
      }
    });
  }

  // Compute metrics
  const total = baseStudents.length;
  const present = baseStudents.filter((s) => s.status === 'Present').length;
  const absent = baseStudents.filter((s) => s.status === 'Absent').length;
  const notMarked = baseStudents.filter((s) => s.status === 'Not Marked').length;

  const pct = (val) => (total > 0 ? ((val / total) * 100).toFixed(1) : '0.0');

  document.getElementById('metricTotal').textContent = total;
  document.getElementById('metricPresent').textContent = present;
  document.getElementById('metricPresentPct').textContent = `${pct(present)}%`;
  document.getElementById('metricAbsent').textContent = absent;
  document.getElementById('metricAbsentPct').textContent = `${pct(absent)}%`;
  document.getElementById('metricUnmarked').textContent = notMarked;
  document.getElementById('metricUnmarkedPct').textContent = `${pct(notMarked)}%`;

  // Render table
  const tbody = document.getElementById('attendanceTableBody');
  if (tbody) {
    if (baseStudents.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" style="text-align: center; color: var(--text-light); padding: 30px;">No students registered for class ${selectedClass}.</td></tr>`;
    } else {
      tbody.innerHTML = baseStudents
        .map((row, idx) => {
          let pill = '';
          if (row.status === 'Present') {
            pill = `<span class="status-pill present"><span class="status-dot" style="background:#10b981;"></span> Present</span>`;
          } else if (row.status === 'Absent') {
            pill = `<span class="status-pill absent"><span class="status-dot" style="background:#ef4444;"></span> Absent</span>`;
          } else {
            pill = `<span class="status-pill unmarked"><span class="status-dot" style="background:#94a3b8;"></span> Not Marked</span>`;
          }

          return `
            <tr>
              <td>${idx + 1}</td>
              <td><strong>${escapeHtml(row.roll)}</strong></td>
              <td>${escapeHtml(row.name)}</td>
              <td>${pill}</td>
              <td style="color: var(--text-muted);">${escapeHtml(row.time)}</td>
              <td style="color: var(--text-muted);">${escapeHtml(row.remarks)}</td>
            </tr>
          `;
        })
        .join('');
    }
  }

  const tableShowingText = document.getElementById('tableShowingText');
  if (tableShowingText) {
    tableShowingText.textContent = `Showing 1 to ${total} of ${total} students`;
  }

  renderCalendar();
  renderHistory(total, present);
}

function renderCalendar() {
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const year = calendarMonthDate.getFullYear();
  const month = calendarMonthDate.getMonth();

  const calTitle = document.getElementById('calMonthYear');
  if (calTitle) {
    calTitle.textContent = `${monthNames[month]} ${year}`;
  }

  const grid = document.getElementById('calendarDaysGrid');
  if (!grid) return;

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  let html = `
    <span class="cal-head">Sun</span>
    <span class="cal-head">Mon</span>
    <span class="cal-head">Tue</span>
    <span class="cal-head">Wed</span>
    <span class="cal-head">Thu</span>
    <span class="cal-head">Fri</span>
    <span class="cal-head">Sat</span>
  `;

  for (let i = 0; i < firstDay; i++) {
    html += `<span class="cal-day empty"></span>`;
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const isSelected =
      selectedDate.getFullYear() === year &&
      selectedDate.getMonth() === month &&
      selectedDate.getDate() === d;
    html += `<button type="button" class="cal-day ${isSelected ? 'selected' : ''}" onclick="selectCalendarDay(${year}, ${month}, ${d})">${d}</button>`;
  }

  grid.innerHTML = html;
}

function selectCalendarDay(y, m, d) {
  selectedDate = new Date(y, m, d);
  const filterDateInput = document.getElementById('filterDate');
  if (filterDateInput) {
    filterDateInput.value = formatYMD(selectedDate);
  }
  syncAdminSubjectsAndSlots();
  renderAttendanceView();
}

function renderHistory(total, todayPresent) {
  const listEl = document.getElementById('historyList');
  if (!listEl) return;

  const shortMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  let html = '';

  for (let i = 0; i < 5; i++) {
    const d = new Date(selectedDate);
    d.setDate(d.getDate() - i);
    const label = `${String(d.getDate()).padStart(2, '0')} ${shortMonths[d.getMonth()]} ${d.getFullYear()}`;
    const pCnt = i === 0 ? todayPresent : Math.max(0, total - ((i % 3) + 1));
    const pct = total > 0 ? Math.round((pCnt / total) * 1000) / 10 : 75;
    const barColor = pct >= 75 ? '#10b981' : '#f59e0b';

    html += `
      <li class="history-row">
        <span class="history-date">${label}</span>
        <span class="history-ratio">${pCnt} / ${total}</span>
        <div class="history-bar-wrap">
          <div class="history-bar-fill" style="width: ${Math.min(100, pct)}%; background: ${barColor};"></div>
        </div>
        <span class="history-pct">${pct}%</span>
      </li>
    `;
  }

  listEl.innerHTML = html;
}

function exportToCSV() {
  const rows = document.querySelectorAll('#attendanceTable tr');
  const csv = [];
  rows.forEach((row) => {
    const rowData = [];
    row.querySelectorAll('th, td').forEach((col) => {
      rowData.push('"' + col.innerText.trim().replace(/"/g, '""') + '"');
    });
    csv.push(rowData.join(','));
  });

  const csvContent = 'data:text/csv;charset=utf-8,' + csv.join('\n');
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', `Attendance_Report_${formatYMD(selectedDate)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
