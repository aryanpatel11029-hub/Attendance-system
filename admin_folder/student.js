function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const DOTNET_CE_SET = new Set([4, 8, 11, 12, 13, 14, 15, 16, 19, 21, 23, 24, 26, 29, 33, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 49]);
const DOTNET_IT_SET = new Set([1, 2, 4, 5, 8, 10, 11, 12, 13, 14, 15, 16, 17]);

function getStudentBatch(cls, rollNo) {
  const r = parseInt(rollNo, 10);
  if (cls === '6CE-B' && !Number.isNaN(r)) return r <= 35 ? 'PD Batch 1' : 'PD Batch 2';
  if (cls === '6IT-B') return 'PD Batch 2';
  if (cls === '6CE-A' && !Number.isNaN(r)) {
    return window.ECSD_CEA_ROLLS && window.ECSD_CEA_ROLLS.has(r)
      ? 'Energy Conservation and Sustainable Development'
      : 'Product Design';
  }
  if (cls === '6IT-A') return 'Product Design';
  if (cls === '6CE-F' || cls === '6IT-F') return 'Product Design';
  return '-';
}

function getStudentElective(cls, rollNo) {
  const r = parseInt(rollNo, 10);
  if (cls === '6CE-B' && !Number.isNaN(r)) return DOTNET_CE_SET.has(r) ? '.NET' : 'ADV. JAVA';
  if (cls === '6IT-B' && !Number.isNaN(r)) return DOTNET_IT_SET.has(r) ? '.NET' : 'ADV. JAVA';
  if (cls === '6CE-A' && !Number.isNaN(r) && window.DOTNET_CEA_ROLLS) {
    return window.DOTNET_CEA_ROLLS.has(r) ? '.NET' : 'ADV. JAVA';
  }
  if (cls === '6IT-A' && !Number.isNaN(r) && window.DOTNET_ITA_ROLLS) {
    return window.DOTNET_ITA_ROLLS.has(r) ? '.NET' : 'ADV. JAVA';
  }
  if (cls === '6CE-F' && !Number.isNaN(r) && window.DOTNET_CEF_ROLLS) {
    return window.DOTNET_CEF_ROLLS.has(r) ? '.NET' : 'ADV. JAVA';
  }
  if (cls === '6IT-F' && !Number.isNaN(r) && window.DOTNET_ITF_ROLLS) {
    return window.DOTNET_ITF_ROLLS.has(r) ? '.NET' : 'ADV. JAVA';
  }
  return '-';
}

const SEM6_DEFAULT_ROWS = (window.SEM6_STUDENTS || []).map((st, idx) => ({
  id: 100 + idx + 1,
  roll_no: st.roll,
  name: st.name,
  class: st.class,
  batch: st.batch || getStudentBatch(st.class, st.roll),
  elective: st.elective || getStudentElective(st.class, st.roll),
  attendance_pct: 90
}));

const DEFAULT_STUDENTS_DATA = [
  ...SEM6_DEFAULT_ROWS,
  { id: 1, roll_no: '2026CSE001', name: 'Aayush Sharma', class: '5CE-B', attendance_pct: 92 },
  { id: 2, roll_no: '2026CSE002', name: 'Bhumika Patel', class: '5CE-B', attendance_pct: 88 },
  { id: 3, roll_no: '2026CSE003', name: 'Chirag Mehta', class: '5CE-B', attendance_pct: 71 },
  { id: 4, roll_no: '2026CSE004', name: 'Dhruvi Joshi', class: '5CE-B', attendance_pct: 95 },
  { id: 5, roll_no: '2026CSE005', name: 'Harshil Raj', class: '5CE-B', attendance_pct: 82 },
  { id: 6, roll_no: '2026CSE006', name: 'Janvi Trivedi', class: '5CE-B', attendance_pct: 64 },
  { id: 7, roll_no: '2026IT001', name: 'Rohan Desai', class: '5IT-B', attendance_pct: 90 },
  { id: 8, roll_no: '2026IT002', name: 'Sneha Kulkarni', class: '5IT-B', attendance_pct: 85 },
  { id: 9, roll_no: '2026IT003', name: 'Tirth Patel', class: '5IT-B', attendance_pct: 48 },
  { id: 10, roll_no: '2026IT004', name: 'Urvi Nair', class: '5IT-B', attendance_pct: 94 }
];

function getStudents() {
  let list = DEFAULT_STUDENTS_DATA;
  try {
    const saved = localStorage.getItem('portal_students_v2');
    if (saved) {
      list = JSON.parse(saved);
      const existingKeys = new Set(list.map((s) => `${s.class}::${s.roll_no}`));
      const missingDivRows = SEM6_DEFAULT_ROWS.filter(
        (s) =>
          (s.class === '6CE-A' || s.class === '6IT-A' || s.class === '6CE-F' || s.class === '6IT-F') &&
          !existingKeys.has(`${s.class}::${s.roll_no}`)
      );
      if (missingDivRows.length > 0) {
        list = [...list, ...missingDivRows];
        localStorage.setItem('portal_students_v2', JSON.stringify(list));
      }
    }
  } catch (e) {
    console.error(e);
  }

  let records = [];
  try {
    records = JSON.parse(localStorage.getItem('attendance_records') || '[]');
  } catch (e) {
    records = [];
  }

  return list.map((st) => {
    const classSessions = new Set(
      records.filter((r) => r.class === st.class).map((r) => `${r.date}::${r.lecture}`)
    );
    if (classSessions.size === 0) return { ...st, attendance_pct: 100 };

    const absentSessions = new Set(
      records
        .filter((r) => r.class === st.class && String(r.roll) === String(st.roll_no) && r.status !== 'Present')
        .map((r) => `${r.date}::${r.lecture}`)
    );
    const presentCount = Math.max(0, classSessions.size - absentSessions.size);
    const pct = Math.round((presentCount / classSessions.size) * 100);
    return { ...st, attendance_pct: pct };
  });
}

function saveStudents(students) {
  localStorage.setItem('portal_students_v2', JSON.stringify(students));
}

document.addEventListener('DOMContentLoaded', () => {
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // Live header date & footer year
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

  const footerYearEl = document.getElementById('footerYear');
  if (footerYearEl) footerYearEl.textContent = now.getFullYear();

  // Search & Class filter listeners
  const searchInput = document.getElementById('studentSearch');
  const semTypeSelect = document.getElementById('semTypeFilter');
  const semSelect = document.getElementById('semFilter');
  const classSelect = document.getElementById('classFilter');

  const divScope = typeof window.getPortalDivisionScope === 'function' ? window.getPortalDivisionScope() : 'B';
  const modalClassEl = document.getElementById('modalClass');
  if (modalClassEl) {
    if (divScope === '6F') {
      modalClassEl.innerHTML = `
        <option value="6CE-F">6CE-F (Sem 6 - Even)</option>
        <option value="6IT-F">6IT-F (Sem 6 - Even)</option>
      `;
    } else if (divScope === '6A') {
      modalClassEl.innerHTML = `
        <option value="6CE-A">6CE-A (Sem 6 - Even)</option>
        <option value="6IT-A">6IT-A (Sem 6 - Even)</option>
      `;
    } else {
      const semsAll = [1, 3, 5, 7, 2, 4, 6, 8];
      modalClassEl.innerHTML =
        '<optgroup label="Odd Semesters (1, 3, 5, 7)">' +
        [1, 3, 5, 7].map((s) => `<option value="${s}CE-B">${s}CE-B (Sem ${s} - Odd)</option><option value="${s}IT-B">${s}IT-B (Sem ${s} - Odd)</option>`).join('') +
        '</optgroup><optgroup label="Even Semesters (2, 4, 6, 8)">' +
        [2, 4, 6, 8].map((s) => {
          const base = `<option value="${s}CE-B"${s === 6 ? ' selected' : ''}>${s}CE-B (Sem ${s} - Even)</option><option value="${s}IT-B">${s}IT-B (Sem ${s} - Even)</option>`;
          if (s === 6) {
            return base + `<option value="6CE-A">6CE-A (Sem 6 - Div A)</option><option value="6IT-A">6IT-A (Sem 6 - Div A)</option><option value="6CE-C">6CE-C (Sem 6 - Div C)</option><option value="6IT-C">6IT-C (Sem 6 - Div C)</option><option value="6CE-F">6CE-F (Sem 6 - Div F)</option><option value="6IT-F">6IT-F (Sem 6 - Div F)</option><option value="6CE-G">6CE-G (Sem 6 - Div G)</option><option value="6IT-G">6IT-G (Sem 6 - Div G)</option>`;
          }
          return base;
        }).join('') +
        '</optgroup>';
    }
  }

  function syncStudentSemOptions() {
    if (!semTypeSelect || !semSelect) return;
    if (divScope === '6A' || divScope === '6F') {
      semTypeSelect.innerHTML = `<option value="Even" selected>Even Sem (Sem 6)</option>`;
      semTypeSelect.value = 'Even';
      semSelect.innerHTML = '<option value="6" selected>Sem 6 (Even)</option>';
      semSelect.value = '6';
      syncStudentClassOptions();
      return;
    }
    const type = semTypeSelect.value;
    const sems = type === 'Odd' ? [1, 3, 5, 7] : type === 'Even' ? [2, 4, 6, 8] : [1, 2, 3, 4, 5, 6, 7, 8];
    semSelect.innerHTML =
      '<option value="All">All Semesters (1-8)</option>' +
      sems.map((s) => `<option value="${s}">Sem ${s} (${s % 2 === 1 ? 'Odd' : 'Even'})</option>`).join('');
    syncStudentClassOptions();
  }

  function syncStudentClassOptions() {
    if (!semSelect || !classSelect) return;
    if (divScope === '6F') {
      classSelect.innerHTML = '<option value="All">All Classes (6 Div-F)</option><option value="6CE-F">6CE-F</option><option value="6IT-F">6IT-F</option>';
      return;
    }
    if (divScope === '6A') {
      classSelect.innerHTML = '<option value="All">All Classes (6 Div-A)</option><option value="6CE-A">6CE-A</option><option value="6IT-A">6IT-A</option>';
      return;
    }
    const semVal = semSelect.value;
    const type = semTypeSelect ? semTypeSelect.value : 'All';
    const sems =
      semVal !== 'All'
        ? [Number(semVal)]
        : type === 'Odd'
          ? [1, 3, 5, 7]
          : type === 'Even'
            ? [2, 4, 6, 8]
            : [1, 2, 3, 4, 5, 6, 7, 8];

    classSelect.innerHTML =
      '<option value="All">All Classes</option>' +
      sems
        .map((s) => {
          const base = `<option value="${s}CE-B">${s}CE-B</option><option value="${s}IT-B">${s}IT-B</option>`;
          if (s === 6) {
            return base + `<option value="6CE-A">6CE-A</option><option value="6IT-A">6IT-A</option><option value="6CE-C">6CE-C</option><option value="6IT-C">6IT-C</option><option value="6CE-F">6CE-F</option><option value="6IT-F">6IT-F</option><option value="6CE-G">6CE-G</option><option value="6IT-G">6IT-G</option>`;
          }
          return base;
        })
        .join('');
  }

  if (searchInput) searchInput.addEventListener('input', renderStudentsTable);
  if (semTypeSelect) {
    semTypeSelect.addEventListener('change', () => {
      syncStudentSemOptions();
      renderStudentsTable();
    });
  }
  if (semSelect) {
    semSelect.addEventListener('change', () => {
      syncStudentClassOptions();
      renderStudentsTable();
    });
  }
  if (classSelect) classSelect.addEventListener('change', renderStudentsTable);
  const batchSelect = document.getElementById('batchFilter');
  if (batchSelect) batchSelect.addEventListener('change', renderStudentsTable);
  syncStudentSemOptions();

  // Add Student Form
  const addForm = document.getElementById('addStudentForm');
  if (addForm) {
    addForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const cls = document.getElementById('modalClass').value;
      const roll = document.getElementById('modalRoll').value.trim();
      const name = document.getElementById('modalName').value.trim();
      if (!cls || !roll || !name) return;

      const allStudents = getStudents();
      const existing = allStudents.find((s) => s.class === cls && s.roll_no === roll);
      if (existing) {
        existing.name = name;
      } else {
        allStudents.push({
          id: Date.now(),
          roll_no: roll,
          name,
          class: cls,
          attendance_pct: 100
        });
      }
      saveStudents(allStudents);
      addForm.reset();
      closeStudentModal();
      renderStudentsTable();
    });
  }

  renderStudentsTable();
});

function resetStudentFilters() {
  const searchInput = document.getElementById('studentSearch');
  const semTypeSelect = document.getElementById('semTypeFilter');
  const semSelect = document.getElementById('semFilter');
  const classSelect = document.getElementById('classFilter');
  const batchSelect = document.getElementById('batchFilter');
  if (searchInput) searchInput.value = '';
  if (semTypeSelect) semTypeSelect.value = 'All';
  if (semSelect) semSelect.value = 'All';
  if (classSelect) classSelect.value = 'All';
  if (batchSelect) batchSelect.value = 'All';
  renderStudentsTable();
}

function deleteStudent(id, name) {
  if (!confirm(`Remove student ${name}?`)) return;
  const students = getStudents().filter((s) => s.id !== id);
  saveStudents(students);
  renderStudentsTable();
}

function renderStudentsTable() {
  const divScope = typeof window.getPortalDivisionScope === 'function' ? window.getPortalDivisionScope() : 'B';
  const students = getStudents().filter((st) =>
    typeof window.isClassInPortalScope === 'function'
      ? window.isClassInPortalScope(st.class)
      : (divScope === '6F' ? st.class === '6CE-F' || st.class === '6AIML/DS-F' : divScope === '6A' ? st.class === '6CE-A' || st.class === '6IT-A' : !String(st.class).endsWith('-A') && !String(st.class).endsWith('-F'))
  );
  const query = (document.getElementById('studentSearch')?.value || '').toLowerCase();
  const semType = document.getElementById('semTypeFilter')?.value || 'All';
  const semVal = document.getElementById('semFilter')?.value || 'All';
  const selectedClass = document.getElementById('classFilter')?.value || 'All';
  const selectedBatch = document.getElementById('batchFilter')?.value || 'All';

  const resetBtn = document.getElementById('resetFilterBtn');
  if (resetBtn) {
    resetBtn.style.display = query || semType !== 'All' || semVal !== 'All' || selectedClass !== 'All' || selectedBatch !== 'All' ? 'inline-block' : 'none';
  }

  const filtered = students.filter((st) => {
    const semMatch = st.class.match(/^([1-8])/);
    const stSem = semMatch ? Number(semMatch[1]) : 5;
    const stBatch = st.batch || getStudentBatch(st.class, st.roll_no);
    const stElective = st.elective || getStudentElective(st.class, st.roll_no);
    const matchesSemType = semType === 'All' || (semType === 'Odd' ? stSem % 2 === 1 : stSem % 2 === 0);
    const matchesSem = semVal === 'All' || stSem === Number(semVal);
    const matchesClass = selectedClass === 'All' || st.class === selectedClass;
    const matchesBatch = selectedBatch === 'All' || stBatch === selectedBatch || stElective === selectedBatch;
    const matchesQuery =
      !query ||
      st.name.toLowerCase().includes(query) ||
      st.roll_no.toLowerCase().includes(query);
    return matchesSemType && matchesSem && matchesClass && matchesBatch && matchesQuery;
  });

  // Update summary cards
  const totalCount = filtered.length;
  const avgAtt =
    totalCount > 0
      ? Math.round(filtered.reduce((acc, s) => acc + s.attendance_pct, 0) / totalCount)
      : 85;
  const uniqueClasses = new Set(students.map((s) => s.class)).size;

  document.getElementById('statTotalStudents').textContent = totalCount;
  document.getElementById('statAvgAtt').textContent = `${avgAtt}%`;
  document.getElementById('statDivisions').textContent = uniqueClasses;

  const tbody = document.getElementById('studentsTableBody');
  if (!tbody) return;

  if (filtered.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="6" style="text-align: center; color: var(--text-muted); padding: 30px;">
          No students found matching your filters.
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = filtered
    .map((st, idx) => {
      const pct = Math.max(0, Math.min(100, Number(st.attendance_pct) || 0));
      const color = pct >= 75 ? '#10b981' : pct >= 50 ? '#f59e0b' : '#ef4444';

      return `
        <tr>
          <td>${idx + 1}</td>
          <td><strong>${escapeHtml(st.roll_no)}</strong></td>
          <td>${escapeHtml(st.name)}</td>
          <td><span class="class-badge">${escapeHtml(st.class)}</span>${getStudentBatch(st.class, st.roll_no) !== '-' ? ` <span class="class-badge" style="background:#ede9fe;color:#5b21b6;">${escapeHtml(getStudentBatch(st.class, st.roll_no))}</span>` : ''}${getStudentElective(st.class, st.roll_no) !== '-' ? ` <span class="class-badge" style="background:#dcfce7;color:#166534;">${escapeHtml(getStudentElective(st.class, st.roll_no))}</span>` : ''}</td>
          <td>
            <div class="pct-bar-wrap">
              <div class="pct-bar-fill" style="width: ${pct}%; background: ${color};"></div>
            </div>
            <span style="font-weight: 700; font-size: 12px; color: ${color};">${pct}%</span>
          </td>
          <td style="text-align: right;">
            <button type="button" class="delete-btn" title="Delete Student" data-id="${Number(st.id)}" data-name="${escapeHtml(st.name)}" onclick="deleteStudent(Number(this.dataset.id), this.dataset.name)">
              <i data-lucide="trash-2" style="width: 16px; height: 16px;"></i>
            </button>
          </td>
        </tr>
      `;
    })
    .join('');

  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

function openStudentModal() {
  document.getElementById('studentModal').style.display = 'flex';
}

function closeStudentModal() {
  document.getElementById('studentModal').style.display = 'none';
}

window.onclick = function (e) {
  const modal = document.getElementById('studentModal');
  if (e.target === modal) closeStudentModal();
};
