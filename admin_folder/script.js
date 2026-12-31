function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const DASH_TIMETABLES = {
  '6CE/IT-B': {
    Monday: [
      { slot: '08:00 AM - 08:55 AM', type: 'Lecture 1', room: '6CE/IT-B (LL1 / LL2)', subject: '.NET (BD) / ADV. JAVA (NC)' },
      { slot: '08:55 AM - 09:45 AM', type: 'Lecture 2', room: '6CE/IT-B (LL1 / LL2)', subject: '.NET (BD) / ADV. JAVA (NC)' },
      { slot: '10:00 AM - 10:50 AM', type: 'Lecture 3', room: '6CE/IT-B (LL3 / Labs)', subject: 'PD / DM / EC' },
      { slot: '10:50 AM - 11:40 AM', type: 'Lecture 4', room: '6CE/IT-B (LL3 / Labs)', subject: 'TOC (MS)' },
      { slot: '12:30 PM - 01:20 PM', type: 'Lecture 5', room: '6CE/IT-B (LL1)', subject: 'AIML (CP)' },
      { slot: '01:20 PM - 02:10 PM', type: 'Lecture 6', room: '6CE/IT-B (LL1)', subject: 'AIML (CP)' }
    ],
    Tuesday: [
      { slot: '08:00 AM - 08:55 AM', type: 'Lecture 1', room: '6CE/IT-B (LL1)', subject: 'AIML (CP)' },
      { slot: '08:55 AM - 09:45 AM', type: 'Lecture 2', room: '6CE/IT-B (LL1)', subject: 'AIML (CP)' },
      { slot: '10:00 AM - 10:50 AM', type: 'Lecture 3', room: '6CE/IT-B (LL3 / Labs)', subject: 'PD / DM / EC' },
      { slot: '10:50 AM - 11:40 AM', type: 'Lecture 4', room: '6CE/IT-B (LL3 / Labs)', subject: 'PD / DM / EC' },
      { slot: '12:30 PM - 01:20 PM', type: 'Lecture 5', room: '6CE/IT-B (LL10)', subject: 'PD / DM / EC (Library)' },
      { slot: '01:20 PM - 02:10 PM', type: 'Lecture 6', room: '6CE/IT-B (LL10)', subject: 'CCT (T&P Department)' }
    ],
    Wednesday: [
      { slot: '08:00 AM - 08:55 AM', type: 'Lecture 1', room: '6CE/IT-B (LL3)', subject: 'PD / DM / EC (Library)' },
      { slot: '08:55 AM - 09:45 AM', type: 'Lecture 2', room: '6CE/IT-B (LL3)', subject: 'PD / DM / EC (Library)' },
      { slot: '10:00 AM - 10:50 AM', type: 'Lecture 3', room: '6CE/IT-B (LL1 / LL2)', subject: '.NET (PJT) / ADV. JAVA (NC)' },
      { slot: '10:50 AM - 11:40 AM', type: 'Lecture 4', room: '6CE/IT-B (LL1 / LL2)', subject: '.NET (PJT) / ADV. JAVA (NC)' },
      { slot: '12:30 PM - 01:20 PM', type: 'Lecture 5', room: '6CE/IT-B (LL2)', subject: 'React (JMK)' },
      { slot: '01:20 PM - 02:10 PM', type: 'Lecture 6', room: '6CE/IT-B (LL2)', subject: 'React (JMK)' }
    ],
    Thursday: [
      { slot: '08:00 AM - 08:55 AM', type: 'Lecture 1', room: '6CE/IT-B (LL1)', subject: 'AIML (HS)' },
      { slot: '08:55 AM - 09:45 AM', type: 'Lecture 2', room: '6CE/IT-B (LL1)', subject: 'AIML (HS)' },
      { slot: '10:00 AM - 10:50 AM', type: 'Lecture 3', room: '6CE/IT-B (LL2)', subject: 'React (SMS)' },
      { slot: '10:50 AM - 11:40 AM', type: 'Lecture 4', room: '6CE/IT-B (LL2)', subject: 'React (SMS)' },
      { slot: '12:30 PM - 01:20 PM', type: 'Lecture 5', room: '6CE/IT-B (LL1 / LL2)', subject: '.NET (BD) / ADV. JAVA (NC)' },
      { slot: '01:20 PM - 02:10 PM', type: 'Lecture 6', room: '6CE/IT-B (LL1 / LL2)', subject: '.NET (BD) / ADV. JAVA (NC)' }
    ],
    Friday: [
      { slot: '08:00 AM - 08:55 AM', type: 'Lecture 1', room: '6CE/IT-B (LL2)', subject: 'React (SMS)' },
      { slot: '08:55 AM - 09:45 AM', type: 'Lecture 2', room: '6CE/IT-B (LL2)', subject: 'React (SMS)' },
      { slot: '10:00 AM - 10:50 AM', type: 'Lecture 3', room: '6CE/IT-B (220)', subject: 'TOC (MS)' },
      { slot: '10:50 AM - 11:40 AM', type: 'Lecture 4', room: '6CE/IT-B (220)', subject: 'TOC (MS)' },
      { slot: '12:30 PM - 01:20 PM', type: 'Lecture 5', room: '6CE/IT-B (LL10)', subject: 'CCT (T&P Department)' },
      { slot: '01:20 PM - 02:10 PM', type: 'Lecture 6', room: '6CE/IT-B (LL10)', subject: 'CCT (T&P Department)' }
    ]
  },
  CE: {
    Monday: [
      { slot: '09:00 AM - 10:00 AM', type: 'Lecture 1 & 2', subject: 'Web Development' },
      { slot: '10:00 AM - 11:00 AM', type: 'Lecture 3 & 4', subject: 'Database Management' },
      { slot: '11:15 AM - 12:15 PM', type: 'Lecture 5 & 6', subject: 'Computer Networks' }
    ],
    Tuesday: [
      { slot: '09:00 AM - 10:00 AM', type: 'Lecture 1 & 2', subject: 'Software Engineering' },
      { slot: '10:00 AM - 11:00 AM', type: 'Lecture 3 & 4', subject: 'Operating Systems' },
      { slot: '11:15 AM - 12:15 PM', type: 'Lecture 5 & 6', subject: 'Web Development Lab' }
    ],
    Wednesday: [
      { slot: '09:00 AM - 10:00 AM', type: 'Lecture 1 & 2', subject: 'Design & Analysis of Algorithms' },
      { slot: '10:00 AM - 11:00 AM', type: 'Lecture 3 & 4', subject: 'Computer Networks' },
      { slot: '11:15 AM - 12:15 PM', type: 'Lecture 5 & 6', subject: 'Database Management' }
    ],
    Thursday: [
      { slot: '09:00 AM - 10:00 AM', type: 'Lecture 1 & 2', subject: 'Theory of Computation' },
      { slot: '10:00 AM - 11:00 AM', type: 'Lecture 3 & 4', subject: 'Web Development' },
      { slot: '11:15 AM - 12:15 PM', type: 'Lecture 5 & 6', subject: 'Software Engineering' }
    ],
    Friday: [
      { slot: '09:00 AM - 10:00 AM', type: 'Lecture 1 & 2', subject: 'Operating Systems' },
      { slot: '10:00 AM - 11:00 AM', type: 'Lecture 3 & 4', subject: 'Cyber Security Essentials' },
      { slot: '11:15 AM - 12:15 PM', type: 'Lecture 5 & 6', subject: 'Mini Project Discussion' }
    ],
    Saturday: [
      { slot: '09:00 AM - 10:00 AM', type: 'Lecture 1 & 2', subject: 'Database Management Lab' },
      { slot: '10:00 AM - 11:00 AM', type: 'Lecture 3 & 4', subject: 'Technical Communication' },
      { slot: '11:15 AM - 12:15 PM', type: 'Lecture 5 & 6', subject: 'Seminar / Presentation' }
    ]
  },
  IT: {
    Monday: [
      { slot: '09:00 AM - 10:00 AM', type: 'Lecture 1 & 2', subject: 'Cloud Computing' },
      { slot: '10:00 AM - 11:00 AM', type: 'Lecture 3 & 4', subject: 'Java Enterprise Technologies' },
      { slot: '11:15 AM - 12:15 PM', type: 'Lecture 5 & 6', subject: 'Information Security' }
    ],
    Tuesday: [
      { slot: '09:00 AM - 10:00 AM', type: 'Lecture 1 & 2', subject: 'Data Mining & BI' },
      { slot: '10:00 AM - 11:00 AM', type: 'Lecture 3 & 4', subject: 'Cloud Computing Lab' },
      { slot: '11:15 AM - 12:15 PM', type: 'Lecture 5 & 6', subject: 'Web Programming' }
    ],
    Wednesday: [
      { slot: '09:00 AM - 10:00 AM', type: 'Lecture 1 & 2', subject: 'Enterprise Java Lab' },
      { slot: '10:00 AM - 11:00 AM', type: 'Lecture 3 & 4', subject: 'Mobile Application Development' },
      { slot: '11:15 AM - 12:15 PM', type: 'Lecture 5 & 6', subject: 'Data Mining' }
    ],
    Thursday: [
      { slot: '09:00 AM - 10:00 AM', type: 'Lecture 1 & 2', subject: 'Information Security' },
      { slot: '10:00 AM - 11:00 AM', type: 'Lecture 3 & 4', subject: 'Cloud Infrastructure' },
      { slot: '11:15 AM - 12:15 PM', type: 'Lecture 5 & 6', subject: 'Android Programming' }
    ],
    Friday: [
      { slot: '09:00 AM - 10:00 AM', type: 'Lecture 1 & 2', subject: 'Mobile Application Lab' },
      { slot: '10:00 AM - 11:00 AM', type: 'Lecture 3 & 4', subject: 'AI & Machine Learning Basics' },
      { slot: '11:15 AM - 12:15 PM', type: 'Lecture 5 & 6', subject: 'Project Lab' }
    ],
    Saturday: [
      { slot: '09:00 AM - 10:00 AM', type: 'Lecture 1 & 2', subject: 'Industry Expert Session' },
      { slot: '10:00 AM - 11:00 AM', type: 'Lecture 3 & 4', subject: 'Career Guidance / Aptitude' },
      { slot: '11:15 AM - 12:15 PM', type: 'Lecture 5 & 6', subject: 'Library / Self Study' }
    ]
  }
};

function parseTimeToMinutes(timeStr) {
  const match = timeStr.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return 0;
  let hours = parseInt(match[1], 10);
  const mins = parseInt(match[2], 10);
  const meridiem = match[3].toUpperCase();
  if (meridiem === 'PM' && hours !== 12) hours += 12;
  if (meridiem === 'AM' && hours === 12) hours = 0;
  return hours * 60 + mins;
}

function parseSlotRange(slotStr) {
  const parts = slotStr.split(/[-–]/);
  const startMin = parseTimeToMinutes(parts[0] || '');
  const endMin = parts[1] ? parseTimeToMinutes(parts[1]) : startMin + 55;
  return { startMin, endMin };
}

function getSlotStatus(slotStr, nowMinutes) {
  const { startMin, endMin } = parseSlotRange(slotStr);
  if (nowMinutes >= endMin) return { label: 'Completed', cls: 'completed', startMin };
  if (nowMinutes >= startMin && nowMinutes < endMin) return { label: 'Ongoing', cls: 'ongoing', startMin };
  return { label: 'Upcoming', cls: 'upcoming', startMin };
}

function getLocalTodayYMD() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function getDynamicDashboardData() {
  const divScope = typeof window.getPortalDivisionScope === 'function' ? window.getPortalDivisionScope() : 'B';

  let students = [];
  try {
    const savedStudents = localStorage.getItem('portal_students_v2');
    if (savedStudents) {
      students = JSON.parse(savedStudents);
    } else if (Array.isArray(window.SEM6_STUDENTS)) {
      students = window.SEM6_STUDENTS;
    }
  } catch (e) {
    students = Array.isArray(window.SEM6_STUDENTS) ? window.SEM6_STUDENTS : [];
  }
  const inScopeFn = (cls) =>
    typeof window.isClassInPortalScope === 'function'
      ? window.isClassInPortalScope(cls)
      : (divScope === '6F' ? cls === '6CE-F' || cls === '6AIML/DS-F' : divScope === '6A' ? cls === '6CE-A' || cls === '6IT-A' : !String(cls).endsWith('-A') && !String(cls).endsWith('-F'));

  students = students.filter((st) => inScopeFn(st.class));

  let records = [];
  try {
    records = JSON.parse(localStorage.getItem('attendance_records') || '[]');
  } catch (e) {
    records = [];
  }
  records = records.filter((r) => inScopeFn(r.class));

  const todayYMD = getLocalTodayYMD();
  const todayRecords = records.filter((r) => r.date === todayYMD);
  const todayAbsentRolls = new Set();
  const todayPresentRolls = new Set();

  todayRecords.forEach((r) => {
    const key = `${r.class}::${r.roll}`;
    if (r.status === 'Present') {
      todayPresentRolls.add(key);
    } else {
      todayAbsentRolls.add(key);
    }
  });

  const totalStudents = students.length;
  const todayAbsent = todayAbsentRolls.size;
  const explicitPresent = todayPresentRolls.size;
  const todayPresent = explicitPresent === 0 && todayAbsent > 0
    ? Math.max(0, totalStudents - todayAbsent)
    : explicitPresent;

  const statStudentsEl = document.getElementById('statStudents');
  const statAbsentEl = document.getElementById('statAbsent');
  const statPresentEl = document.getElementById('statPresent');
  if (statStudentsEl) statStudentsEl.textContent = totalStudents;
  if (statAbsentEl) statAbsentEl.textContent = todayAbsent;
  if (statPresentEl) statPresentEl.textContent = todayPresent;

  return { totalStudents, todayPresent, todayAbsent, explicitPresent, todayRecords, records };
}

function renderSlotBreakdown(todayRecords, totalStudents) {
  const container = document.getElementById('slotBreakdown');
  if (!container) return;

  const comboMap = {
    'Lecture 1': 'Lecture 1 & 2',
    'Lecture 2': 'Lecture 1 & 2',
    'Lecture 3': 'Lecture 3 & 4',
    'Lecture 4': 'Lecture 3 & 4',
    'Lecture 5': 'Lecture 5 & 6',
    'Lecture 6': 'Lecture 5 & 6'
  };

  const slots = ['Lecture 1', 'Lecture 2', 'Lecture 3', 'Lecture 4', 'Lecture 5', 'Lecture 6'];
  const rowsHtml = slots
    .map((slotName) => {
      const matching = todayRecords.filter((r) => {
        const parts = String(r.lecture || '').split(',').map((x) => x.trim());
        return parts.includes(slotName) || parts.includes(comboMap[slotName]);
      });
      const explicitP = matching.filter((r) => r.status === 'Present').length;
      const a = matching.filter((r) => r.status !== 'Present').length;
      const p = explicitP === 0 && a > 0 ? Math.max(0, totalStudents - a) : explicitP;
      return `
        <div class="slot-breakdown-row">
          <span>${escapeHtml(slotName)}</span>
          <span class="slot-breakdown-counts">
            <span class="slot-cnt-p">P: ${p}</span>
            <span class="slot-cnt-a">A: ${a}</span>
          </span>
        </div>
      `;
    })
    .join('');

  container.innerHTML = `
    <div class="slot-breakdown-title">All Day Slots (Today)</div>
    ${rowsHtml}
  `;
}

function renderRecentActivity(records) {
  const listEl = document.getElementById('recentActivityList');
  if (!listEl || !Array.isArray(records) || records.length === 0) return;

  const latest = records.slice(0, 4);
  listEl.innerHTML = latest
    .map((r) => {
      const isPresent = r.status === 'Present';
      const bgColor = isPresent ? '#10b981' : '#ef4444';
      const icon = isPresent ? 'check' : 'user-x';
      const title = isPresent ? 'Student marked Present' : 'Attendance recorded';
      const subtitle = `${escapeHtml(r.class)} - Roll ${escapeHtml(r.roll)} (${escapeHtml(r.name)})`;
      const timeLabel = escapeHtml(r.date || 'Today');
      return `
        <li class="activity-item">
          <div class="act-left">
            <div class="act-badge-icon" style="background: ${bgColor};">
              <i data-lucide="${icon}" style="width: 16px; height: 16px;"></i>
            </div>
            <div class="act-detail">
              <h5>${title}</h5>
              <p>${subtitle}</p>
            </div>
          </div>
          <span class="act-time">${timeLabel}</span>
        </li>
      `;
    })
    .join('');

  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  const now = new Date();
  const greetingEl = document.getElementById('greetingHeading');
  if (greetingEl) {
    const hr = now.getHours();
    if (hr >= 5 && hr < 12) {
      greetingEl.textContent = 'Good morning, CR! 👋';
    } else if (hr >= 12 && hr < 17) {
      greetingEl.textContent = 'Good afternoon, CR! ☀️';
    } else if (hr >= 17 && hr < 21) {
      greetingEl.textContent = 'Good evening, CR! 🌆';
    } else {
      greetingEl.textContent = 'Good night, CR! 🌙';
    }
  }
  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const dayAbbrs = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const dayName = dayNames[now.getDay()];
  const dayAbbr = dayAbbrs[now.getDay()];
  const dayNum = String(now.getDate()).padStart(2, '0');
  const monthName = monthNames[now.getMonth()];
  const year = now.getFullYear();
  const fullDateStr = `${dayNum} ${monthName} ${year}`;

  const headerDateEl = document.getElementById('headerDateText');
  if (headerDateEl) headerDateEl.textContent = `${dayName}, ${fullDateStr}`;

  const bannerDayAbbrEl = document.getElementById('bannerDayAbbr');
  if (bannerDayAbbrEl) bannerDayAbbrEl.textContent = dayAbbr;

  const bannerDayNumEl = document.getElementById('bannerDayNum');
  if (bannerDayNumEl) bannerDayNumEl.textContent = dayNum;

  const bannerMonthYearEl = document.getElementById('bannerMonthYear');
  if (bannerMonthYearEl) bannerMonthYearEl.textContent = `${monthName} ${year}`;

  const slotsDaySubEl = document.getElementById('slotsDaySub');
  if (slotsDaySubEl) slotsDaySubEl.textContent = `Scheduled for ${dayName}`;

  const scheduleDayTitleEl = document.getElementById('scheduleDayTitle');
  if (scheduleDayTitleEl) scheduleDayTitleEl.textContent = dayName;

  const footerYearEl = document.getElementById('footerYear');
  if (footerYearEl) footerYearEl.textContent = year;

  const dashData = getDynamicDashboardData();
  updateAttendanceGauge();
  renderSlotBreakdown(dashData.todayRecords, dashData.totalStudents);
  renderRecentActivity(dashData.records);

  const dashSemType = document.getElementById('dashSemType');
  const dashSem = document.getElementById('dashSem');

  function syncDashSemOptions() {
    if (!dashSemType || !dashSem) return;
    const divScope = typeof window.getPortalDivisionScope === 'function' ? window.getPortalDivisionScope() : 'B';
    if (divScope === '6A') {
      dashSemType.innerHTML = '<option value="Even" selected>Even Sem (Sem 6)</option>';
      dashSemType.value = 'Even';
      dashSem.innerHTML = '<option value="6" selected>Sem 6 (Div-A)</option>';
      dashSem.value = '6';
      return;
    }
    const type = dashSemType.value;
    const sems = type === 'Odd' ? [1, 3, 5, 7] : type === 'Even' ? [2, 4, 6, 8] : [1, 2, 3, 4, 5, 6, 7, 8];
    dashSem.innerHTML =
      '<option value="All">All Sem</option>' +
      sems.map((s) => `<option value="${s}">Sem ${s} (${s % 2 === 1 ? 'Odd' : 'Even'})</option>`).join('');
    if (type === 'Even') dashSem.value = '6';
    else if (type === 'Odd') dashSem.value = '5';
  }

  if (dashSemType) {
    dashSemType.addEventListener('change', () => {
      syncDashSemOptions();
      renderTodaySchedule();
    });
  }
  if (dashSem) {
    dashSem.addEventListener('change', renderTodaySchedule);
  }
  syncDashSemOptions();
  renderTodaySchedule();
  setInterval(renderTodaySchedule, 60000);

  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase();
      const rows = document.querySelectorAll('.schedule-table tbody tr');
      rows.forEach((row) => {
        row.style.display = row.textContent.toLowerCase().includes(query) ? '' : 'none';
      });
    });
  }
});

function renderTodaySchedule() {
  const tbody = document.getElementById('todayScheduleBody');
  if (!tbody) return;

  const now = new Date();
  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const dayName = dayNames[now.getDay()];
  const nowMinutes = now.getHours() * 60 + now.getMinutes();

  const semType = document.getElementById('dashSemType')?.value || 'All';
  const semVal = document.getElementById('dashSem')?.value || 'All';
  const sems =
    semVal !== 'All'
      ? [Number(semVal)]
      : semType === 'Odd'
        ? [1, 3, 5, 7]
        : semType === 'Even'
          ? [2, 4, 6, 8]
          : [1, 2, 3, 4, 5, 6, 7, 8];

  const divScope = typeof window.getPortalDivisionScope === 'function' ? window.getPortalDivisionScope() : 'B';
  const rows = [];
  sems.forEach((sem) => {
    if (sem === 6) {
      const slots = DASH_TIMETABLES['6CE/IT-B'][dayName] || [];
      slots.forEach((s) => {
        const statusInfo = getSlotStatus(s.slot, nowMinutes);
        rows.push({
          slot: s.slot,
          subject: s.subject,
          room: divScope === '6A' ? s.room.replace('6CE/IT-B', '6CE/IT-A') : s.room,
          type: s.type,
          ...statusInfo
        });
      });
    } else if (divScope !== '6A') {
      (DASH_TIMETABLES.CE[dayName] || []).forEach((s) => {
        const statusInfo = getSlotStatus(s.slot, nowMinutes);
        rows.push({
          slot: s.slot,
          subject: s.subject,
          room: `${sem}CE-B`,
          type: s.type,
          ...statusInfo
        });
      });
      (DASH_TIMETABLES.IT[dayName] || []).forEach((s) => {
        const statusInfo = getSlotStatus(s.slot, nowMinutes);
        rows.push({
          slot: s.slot,
          subject: s.subject,
          room: `${sem}IT-B`,
          type: s.type,
          ...statusInfo
        });
      });
    }
  });

  rows.sort((a, b) => a.startMin - b.startMin);

  const statSlotsEl = document.getElementById('statSlots');
  if (statSlotsEl) statSlotsEl.textContent = rows.length;

  if (rows.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; color: var(--text-muted); padding: 20px;">No lectures scheduled for ${escapeHtml(dayName)}.</td></tr>`;
    return;
  }

  tbody.innerHTML = rows
    .map(
      (r) => `
      <tr>
        <td>${escapeHtml(r.slot)}</td>
        <td><strong>${escapeHtml(r.subject)}</strong></td>
        <td>${escapeHtml(r.room)}</td>
        <td>${escapeHtml(r.type)}</td>
        <td><span class="status-badge ${r.cls}">${r.label}</span></td>
      </tr>
    `
    )
    .join('');
}

function updateAttendanceGauge() {
  const presentEl = document.getElementById('statPresent');
  const absentEl = document.getElementById('statAbsent');
  const unmarkedEl = document.getElementById('legendUnmarked');
  const gaugeEl = document.getElementById('attendanceGauge');
  const pctEl = document.getElementById('attendancePct');
  const notePctEl = document.getElementById('noteAttendancePct');

  if (!presentEl || !absentEl || !gaugeEl || !pctEl) return;

  const present = parseInt(presentEl.textContent.replace(/,/g, ''), 10) || 0;
  const absent = parseInt(absentEl.textContent.replace(/,/g, ''), 10) || 0;
  const marked = present + absent;
  const pct = marked > 0 ? Math.round((present / marked) * 100) : 0;

  gaugeEl.style.background = `conic-gradient(#4f46e5 0% ${pct}%, #e2e8f0 ${pct}% 100%)`;
  pctEl.textContent = `${pct}%`;
  if (notePctEl) notePctEl.textContent = `${pct}%`;

  const legendPresent = document.getElementById('legendPresent');
  const legendAbsent = document.getElementById('legendAbsent');
  if (legendPresent) legendPresent.textContent = present;
  if (legendAbsent) legendAbsent.textContent = absent;

  if (unmarkedEl) {
    const totalStudentsEl = document.getElementById('statStudents');
    const totalStudents = totalStudentsEl
      ? parseInt(totalStudentsEl.textContent.replace(/,/g, ''), 10) || 0
      : 0;
    unmarkedEl.textContent = Math.max(0, totalStudents - marked);
  }
}

function copyPortalWhatsApp() {
  const headerDateEl = document.getElementById('headerDateText');
  const totalStudentsEl = document.getElementById('statStudents');
  const presentEl = document.getElementById('statPresent');
  const absentEl = document.getElementById('statAbsent');
  const unmarkedEl = document.getElementById('legendUnmarked');
  const pctEl = document.getElementById('attendancePct');
  const scheduleDayTitleEl = document.getElementById('scheduleDayTitle');
  const scheduleRows = document.querySelectorAll('.schedule-table tbody tr');

  const dateText = headerDateEl ? headerDateEl.textContent : new Date().toDateString();
  const totalStudents = totalStudentsEl ? totalStudentsEl.textContent : '0';
  const attendancePct = pctEl ? pctEl.textContent : '80%';
  const present = presentEl ? presentEl.textContent : '0';
  const absent = absentEl ? absentEl.textContent : '0';
  const unmarked = unmarkedEl ? unmarkedEl.textContent : '0';
  const dayName = scheduleDayTitleEl ? scheduleDayTitleEl.textContent : '';
  const slotCount = scheduleRows.length;

  const summaryText =
    `📊 *Daily Academic Summary (${dateText})*\n\n` +
    `• Total Registered Students: ${totalStudents}\n` +
    `• Today's Attendance: ${attendancePct}\n` +
    `  - Present: ${present}\n` +
    `  - Absent: ${absent}\n` +
    `  - Unmarked: ${unmarked}\n\n` +
    `• Day: ${dayName}\n` +
    `• Timetable Slots: ${slotCount}`;

  navigator.clipboard
    .writeText(summaryText)
    .then(() => {
      if (confirm('Daily summary report copied to clipboard! Open WhatsApp to send it now?')) {
        window.open(`https://wa.me/?text=${encodeURIComponent(summaryText)}`, '_blank', 'noopener');
      }
    })
    .catch(() => {
      window.open(`https://wa.me/?text=${encodeURIComponent(summaryText)}`, '_blank', 'noopener');
    });
}
