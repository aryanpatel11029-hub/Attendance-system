function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const STUDENT_LOOKUP = {
  '5CE-B': {
    '1': 'Aayush Sharma',
    '2': 'Bhumika Patel',
    '3': 'Chirag Mehta',
    '4': 'Dhruvi Joshi',
    '5': 'Harshil Raj',
    '12': 'Janvi Trivedi',
    '15': 'Keval Parmar',
    '20': 'Maitri Shah',
    '2026CSE001': 'Aayush Sharma',
    '2026CSE002': 'Bhumika Patel',
    '2026CSE003': 'Chirag Mehta'
  },
  '5IT-B': {
    '1': 'Rohan Desai',
    '2': 'Sneha Kulkarni',
    '3': 'Tirth Patel',
    '4': 'Urvi Nair',
    '5': 'Varun Bhatt',
    '2026IT001': 'Rohan Desai',
    '2026IT002': 'Sneha Kulkarni'
  },
  '6CE-B': {
    '1': 'KANJARIYA VAISHALIBEN BHIKHABHAI',
    '2': 'KAPADIYA PARTHIV JAYESHBHAI',
    '3': 'LILA SARTHAK PANKAJBHAI',
    '4': 'MAGARA DHAVAL VINODBHAI',
    '5': 'NAGVADIYA BRIJ BHAVESHBHAI',
    '6': 'NANDANIYA JINAL JAGABHAI',
    '7': 'PANCHOTIYA DHRUVKUMAR BIPINBHAI',
    '8': 'PATEL ARYAKUMAR SUBODHKUMAR',
    '9': 'SIDPARA OM MITESHBHAI',
    '10': 'TILARA DISHANT SHAILESHBHAI',
    '11': 'GODVANI MAHEK HASHMUKHBHAI',
    '12': 'KOTHIVAR ARJUN NATVARBHAI',
    '13': 'NAKUM DIVYA SHAILESHBHAI',
    '14': 'SOLANKI KINJALBEN SANJAYBHAI',
    '15': 'VAGHELA SHAKTISINH KIRITSINH',
    '16': 'VINCHHI YASH HEMENDRABHAI',
    '17': 'KAPADIYA JENISH PRAVINBHAI',
    '18': 'SOLANKI RAHIL AMITBHAI',
    '19': 'UGAREJIYA MILAN RAMESBHAI',
    '20': 'ICHCHHA UPADHYAY',
    '21': 'RAVISHANKARKUMAR',
    '22': 'SINGH RITIKKUMAR RANJAY',
    '23': 'BARAIYA RUDRA KISHORBHAI',
    '24': 'RASHDIYA KULDIPKUMAR NILESHBHAI',
    '25': 'SANTOKI ARYAN MUKESHBHAI',
    '26': 'GORASIYA DEEPKUMAR JAYESHBHAI',
    '27': 'DOBARIYA HARSHAL JAGDISHBHAI',
    '28': 'BAGDA MAHEK DILIPBHAI',
    '29': 'FENIL PIPROTAR',
    '30': 'HATHILA LAXMI SURESHBHAI',
    '31': 'MER PIYUSH BIPINBHAI',
    '32': 'MORADIYA MOKSH MEHULKUMAR',
    '33': 'DUDHAGARA BHARGAV KANTIBHAI',
    '34': 'GARCHAR KARANBHAI DILIPBHAI',
    '35': 'KATESHIYA PRIYANSHU BHAVESHBHAI',
    '36': 'TANK VIVEK ANILBHAI',
    '37': 'BHADARKA PARTH BHAYABHAI',
    '38': 'BHARADWA PRITESH PRAVINBHAI',
    '39': 'DOBARIYA KHUSH ASHOKBHAI',
    '40': 'GOHEL DHRUV VIMALBHAI',
    '41': 'HINGARAJIA HARSH RAJESHKUMAR',
    '42': 'JETPARIYA KHUSHI JITENDRABHAI',
    '43': 'KALARIYA MARMIK SANJAYBHAI',
    '44': 'KOTAK TIRTH MAHESH',
    '45': 'MEHTA ANSH SHAILESHBHAI',
    '46': 'PARMAR DARSHAN ASHOKBHAI',
    '47': 'RAICHURA PRATHAM MANISHBHAI',
    '48': 'THAKKAR KEVAL HITESHBHAI',
    '49': 'VAJA VIRAJ ALPESHBHAI',
    '50': 'MALAVIYA PRIYANK ASHVINBHAI'
  },
  '6IT-B': {
    '1': 'KAIDA MOHMADREHAN SIRAJBHAI',
    '2': 'PARASARA MUFIZ JAHIDABBAS',
    '3': 'PATALIYA NILESH MANOJBHAI',
    '4': 'VINZUDA VISHAL DHANJIBHAI',
    '5': 'NANERA MILAN',
    '6': 'ANTALA ARVI RATIBHAI',
    '7': 'DEVALIYA RIDDHIBEN RASIKLAL',
    '8': 'MAKVANA VIVEKBHAI SANJAYBHAI',
    '9': 'MER NENSI MANJIBHAI',
    '10': 'CHAUHAN DEV NILESHBHAI',
    '11': 'GANGAJALIYA KHUSHIBEN DIPAKBHAI',
    '12': 'JADAV PRAGTI SHAILESHBEN',
    '13': 'JETHVA KRUSHIKA KALPESHBHAI',
    '14': 'KATHIRIYA MEETKUMAR VALLABHBHAI',
    '15': 'PANCHASARA KRISHNA DHIRUBHAI',
    '16': 'VAJA RAJ KAMLESHBHAI',
    '17': 'VAMJA KHUSHAL KISHORBHAI'
  }
};

if (Array.isArray(window.SEM6_STUDENTS)) {
  window.SEM6_STUDENTS.forEach((st) => {
    if (!STUDENT_LOOKUP[st.class]) STUDENT_LOOKUP[st.class] = {};
    STUDENT_LOOKUP[st.class][st.roll] = st.name;
    if (st.enrollment) STUDENT_LOOKUP[st.class][st.enrollment] = st.name;
  });
}

function resolveStudentName(cls, roll, fallbackName) {
  if (STUDENT_LOOKUP[cls] && STUDENT_LOOKUP[cls][roll]) {
    return STUDENT_LOOKUP[cls][roll];
  }
  if (cls !== '6CE-B' && cls !== '6IT-B') {
    const branchKey = cls.includes('IT') ? '5IT-B' : '5CE-B';
    if (STUDENT_LOOKUP[branchKey] && STUDENT_LOOKUP[branchKey][roll]) {
      return STUDENT_LOOKUP[branchKey][roll];
    }
  }
  return fallbackName || `Student ${roll}`;
}

function getLocalTodayYMD() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getPdBatchLabel(cls, roll) {
  const r = parseInt(roll, 10);
  if (cls === '6CE-B' && !Number.isNaN(r)) {
    return r <= 35 ? 'PD Batch 1' : 'PD Batch 2';
  }
  if (cls === '6IT-B') {
    return 'PD Batch 2';
  }
  return '';
}

function getEligibleStudentsForSelection(cls) {
  let baseList = [];
  try {
    const saved = JSON.parse(localStorage.getItem('portal_students_v2') || 'null');
    if (Array.isArray(saved) && saved.length > 0) {
      baseList = saved.map((s) => ({
        class: s.class,
        roll: String(s.roll_no ?? s.roll ?? ''),
        name: s.name
      }));
    }
  } catch (e) {
    baseList = [];
  }
  if (baseList.length === 0 && Array.isArray(window.SEM6_STUDENTS)) {
    baseList = window.SEM6_STUDENTS.map((s) => ({
      class: s.class,
      roll: String(s.roll),
      name: s.name
    }));
  }

  if (cls === 'PD Batch 1') {
    return baseList.filter((s) => s.class === '6CE-B' && getPdBatchLabel(s.class, s.roll) === 'PD Batch 1');
  }
  if (cls === 'PD Batch 2') {
    return baseList.filter((s) => (s.class === '6CE-B' || s.class === '6IT-B') && getPdBatchLabel(s.class, s.roll) === 'PD Batch 2');
  }
  if (cls.startsWith('.NET - ')) {
    const targetCls = cls.replace('.NET - ', '');
    return baseList.filter((s) => s.class === targetCls && getElectiveLabel(targetCls, s.roll) === '.NET');
  }
  if (cls.startsWith('ADV. JAVA - ')) {
    const targetCls = cls.replace('ADV. JAVA - ', '');
    return baseList.filter((s) => s.class === targetCls && getElectiveLabel(targetCls, s.roll) === 'ADV. JAVA');
  }

  const direct = baseList.filter((s) => s.class === cls);
  if (direct.length > 0) return direct;

  if (STUDENT_LOOKUP[cls]) {
    return Object.entries(STUDENT_LOOKUP[cls])
      .filter(([k]) => /^\d+$/.test(k) || !k.includes('SOE'))
      .map(([roll, name]) => ({ class: cls, roll, name }));
  }
  return [];
}

function getElectiveLabel(cls, roll) {
  const r = parseInt(roll, 10);
  const ceSet = window.DOTNET_CE_ROLLS || new Set([4, 8, 11, 12, 13, 14, 15, 16, 19, 21, 23, 24, 26, 29, 33, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 49]);
  const itSet = window.DOTNET_IT_ROLLS || new Set([1, 2, 4, 5, 8, 10, 11, 12, 13, 14, 15, 16, 17]);
  if (cls === '6CE-B' && !Number.isNaN(r)) return ceSet.has(r) ? '.NET' : 'ADV. JAVA';
  if (cls === '6IT-B' && !Number.isNaN(r)) return itSet.has(r) ? '.NET' : 'ADV. JAVA';
  const ceaSet = window.DOTNET_CEA_ROLLS || new Set([1, 2, 4, 6, 7, 9, 12, 18, 21, 24, 26, 31, 40, 41, 42, 43]);
  const itaSet = window.DOTNET_ITA_ROLLS || new Set([2, 3, 4, 5, 8, 10, 11, 12, 13, 15]);
  if (cls === '6CE-A' && !Number.isNaN(r)) return ceaSet.has(r) ? '.NET' : 'ADV. JAVA';
  if (cls === '6IT-A' && !Number.isNaN(r)) return itaSet.has(r) ? '.NET' : 'ADV. JAVA';
  const cefSet = window.DOTNET_CEF_ROLLS || new Set([4, 6, 7, 9, 12, 13, 16, 19, 21, 22, 23, 24, 25, 26, 27, 28]);
  const itfSet = window.DOTNET_ITF_ROLLS || new Set([1, 3, 6, 7, 8, 9, 10, 11, 13, 14]);
  if (cls === '6CE-F' && !Number.isNaN(r)) return cefSet.has(r) ? '.NET' : 'ADV. JAVA';
  if (cls === '6IT-F' && !Number.isNaN(r)) return itfSet.has(r) ? '.NET' : 'ADV. JAVA';
  return '';
}

const DEFAULT_FACULTY_CONTACTS = [
  { code: 'Counselor', label: 'Dr. Chhaya Patel', phone: '' },
  { code: 'HS', label: 'AIML (HS)', phone: '' },
  { code: 'CP', label: 'AIML (CP)', phone: '' },
  { code: 'SMS', label: 'React (SMS)', phone: '' },
  { code: 'JMK', label: 'React (JMK)', phone: '' },
  { code: 'BD', label: '.NET (BD)', phone: '' },
  { code: 'PJT', label: '.NET (PJT)', phone: '' },
  { code: 'NC', label: 'ADV. Java (NC)', phone: '' },
  { code: 'BNK', label: 'PD (BNK)', phone: '' },
  { code: 'MS', label: 'TOC (MS)', phone: '' },
  { code: 'T&P', label: 'CCT (T&P Dept)', phone: '' }
];

const FACULTY_SCHEDULE_MAP = {
  Monday: {
    'Lecture 1': 'BD',
    'Lecture 2': 'BD',
    'Lecture 1 & 2': 'BD',
    'Lecture 3': 'BNK',
    'Lecture 4': 'MS',
    'Lecture 3 & 4': 'BNK',
    'Lecture 5': 'CP',
    'Lecture 6': 'CP',
    'Lecture 5 & 6': 'CP'
  },
  Tuesday: {
    'Lecture 1': 'CP',
    'Lecture 2': 'CP',
    'Lecture 1 & 2': 'CP',
    'Lecture 3': 'BNK',
    'Lecture 4': 'BNK',
    'Lecture 3 & 4': 'BNK',
    'Lecture 5': 'BNK',
    'Lecture 6': 'T&P',
    'Lecture 5 & 6': 'T&P'
  },
  Wednesday: {
    'Lecture 1': 'BNK',
    'Lecture 2': 'BNK',
    'Lecture 1 & 2': 'BNK',
    'Lecture 3': 'PJT',
    'Lecture 4': 'PJT',
    'Lecture 3 & 4': 'PJT',
    'Lecture 5': 'JMK',
    'Lecture 6': 'JMK',
    'Lecture 5 & 6': 'JMK'
  },
  Thursday: {
    'Lecture 1': 'HS',
    'Lecture 2': 'HS',
    'Lecture 1 & 2': 'HS',
    'Lecture 3': 'SMS',
    'Lecture 4': 'SMS',
    'Lecture 3 & 4': 'SMS',
    'Lecture 5': 'BD',
    'Lecture 6': 'BD',
    'Lecture 5 & 6': 'BD'
  },
  Friday: {
    'Lecture 1': 'SMS',
    'Lecture 2': 'SMS',
    'Lecture 1 & 2': 'SMS',
    'Lecture 3': 'MS',
    'Lecture 4': 'MS',
    'Lecture 3 & 4': 'MS',
    'Lecture 5': 'T&P',
    'Lecture 6': 'T&P',
    'Lecture 5 & 6': 'T&P'
  }
};

function getFacultyContacts() {
  try {
    const saved = localStorage.getItem('faculty_whatsapp_contacts');
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.error(e);
  }
  return DEFAULT_FACULTY_CONTACTS;
}

function saveFacultyContacts(list) {
  localStorage.setItem('faculty_whatsapp_contacts', JSON.stringify(list));
}

function renderFacultyControls() {
  const selectEl = document.getElementById('facultySelect');
  const gridEl = document.getElementById('facultyContactsGrid');
  const contacts = getFacultyContacts();

  if (selectEl) {
    const prevVal = selectEl.value;
    selectEl.innerHTML =
      '<option value="">Select Faculty (Auto)</option>' +
      contacts
        .map(
          (f) =>
            `<option value="${escapeHtml(f.code)}">${escapeHtml(f.label)}${f.phone ? ` (${escapeHtml(f.phone)})` : ''}</option>`
        )
        .join('');
    if (prevVal && contacts.some((f) => f.code === prevVal)) {
      selectEl.value = prevVal;
    }
  }

  if (gridEl) {
    gridEl.innerHTML = contacts
      .map(
        (f, idx) => `
        <div class="faculty-item">
          <span><strong>${escapeHtml(f.code)}</strong> <small style="color:#64748b;">${escapeHtml(f.label)}</small></span>
          <input type="text" value="${escapeHtml(f.phone)}" placeholder="91..." data-idx="${idx}" class="faculty-phone-input">
        </div>
      `
      )
      .join('');

    gridEl.querySelectorAll('.faculty-phone-input').forEach((inp) => {
      inp.addEventListener('input', (e) => {
        const i = Number(e.target.dataset.idx);
        const updated = getFacultyContacts();
        if (updated[i]) {
          updated[i].phone = e.target.value.replace(/\D/g, '');
          saveFacultyContacts(updated);
          syncPhoneFromSelectedFaculty();
        }
      });
    });
  }
}

function syncPhoneFromSelectedFaculty() {
  const selectEl = document.getElementById('facultySelect');
  const phoneInput = document.getElementById('whatsappPhone');
  if (!selectEl || !phoneInput) return;

  const code = selectEl.value;
  if (!code) return;
  const contact = getFacultyContacts().find((f) => f.code === code);
  if (contact) {
    phoneInput.value = contact.phone || '';
    localStorage.setItem('whatsapp_report_phone', phoneInput.value);
  }
}

function autoSelectFacultyForContext() {
  const selectEl = document.getElementById('facultySelect');
  if (!selectEl) return;

  const cls = document.getElementById('classSelect')?.value || '';
  const checkedRadio = document.querySelector('input[name="lectures"]:checked');
  const lec = checkedRadio ? checkedRadio.value : 'Lecture 1';
  const dayName = getDayNameFromYMD(getLocalTodayYMD());

  let code = (FACULTY_SCHEDULE_MAP[dayName] && FACULTY_SCHEDULE_MAP[dayName][lec]) || 'Counselor';
  if (cls.includes('ADV. JAVA') && (code === 'BD' || code === 'PJT')) {
    code = 'NC';
  } else if (cls.includes('.NET') && code === 'NC') {
    code = dayName === 'Wednesday' ? 'PJT' : 'BD';
  }

  selectEl.value = code;
  syncPhoneFromSelectedFaculty();
}

function toggleFacultyPanel() {
  const panel = document.getElementById('facultyManagerPanel');
  if (!panel) return;
  panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
}

function getRecords() {
  try {
    const saved = localStorage.getItem('attendance_records');
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.error(e);
  }
  const today = new Date().toISOString().split('T')[0];
  return [
    { id: 1, class: '5CE-B', status: 'Absent', date: today, lecture: 'Lecture 1 & 2', roll: '2026CSE003', name: 'Chirag Mehta' },
    { id: 2, class: '5CE-B', status: 'Absent', date: today, lecture: 'Lecture 1 & 2', roll: '2026CSE006', name: 'Janvi Trivedi' }
  ];
}

function saveRecords(records) {
  localStorage.setItem('attendance_records', JSON.stringify(records));
}

function showAlert(msg, isSuccess = false) {
  const alertEl = document.getElementById('alertBox');
  if (!alertEl) return;
  alertEl.textContent = msg;
  alertEl.className = isSuccess ? 'alert success' : 'alert';
  alertEl.style.display = 'block';
}

document.addEventListener('DOMContentLoaded', () => {
  const now = new Date();
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  const dateEl = document.getElementById('currentDateLabel');
  if (dateEl) dateEl.textContent = now.toLocaleDateString('en-US', options);

  const dateInput = document.getElementById('attendanceDate');
  if (dateInput) {
    dateInput.value = getLocalTodayYMD();
  }

  const waPhoneInput = document.getElementById('whatsappPhone');
  if (waPhoneInput) {
    waPhoneInput.value = localStorage.getItem('whatsapp_report_phone') || '';
    waPhoneInput.addEventListener('input', () => {
      const clean = waPhoneInput.value.replace(/\D/g, '');
      localStorage.setItem('whatsapp_report_phone', clean);
      const selectedCode = document.getElementById('facultySelect')?.value;
      if (selectedCode) {
        const list = getFacultyContacts();
        const found = list.find((f) => f.code === selectedCode);
        if (found) {
          found.phone = clean;
          saveFacultyContacts(list);
        }
      }
    });
  }

  const semesterTypeSelect = document.getElementById('semesterTypeSelect');
  const semesterSelect = document.getElementById('semesterSelect');
  const classSelect = document.getElementById('classSelect');

  renderFacultyControls();
  autoSelectFacultyForContext();

  const facultySelect = document.getElementById('facultySelect');
  if (facultySelect) {
    facultySelect.addEventListener('change', syncPhoneFromSelectedFaculty);
  }
  if (classSelect) {
    classSelect.addEventListener('change', autoSelectFacultyForContext);
  }
  document.querySelectorAll('input[name="lectures"]').forEach((radio) => {
    radio.addEventListener('change', autoSelectFacultyForContext);
  });

  const addFacultyForm = document.getElementById('addFacultyForm');
  if (addFacultyForm) {
    addFacultyForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const code = document.getElementById('newFacultyCode').value.trim();
      const label = document.getElementById('newFacultyLabel').value.trim();
      const phone = document.getElementById('newFacultyPhone').value.replace(/\D/g, '');
      if (!code || !label) return;
      const list = getFacultyContacts();
      list.push({ code, label, phone });
      saveFacultyContacts(list);
      addFacultyForm.reset();
      renderFacultyControls();
    });
  }

  const divScope = typeof window.getPortalDivisionScope === 'function' ? window.getPortalDivisionScope() : 'B';

  function syncTrackerSemesters() {
    if (!semesterTypeSelect || !semesterSelect) return;
    if (divScope === '6A' || divScope === '6F') {
      semesterTypeSelect.innerHTML = '<option value="Even Semester" selected>Even Semester (Sem 6)</option>';
      semesterTypeSelect.value = 'Even Semester';
      semesterSelect.innerHTML = '<option value="6" selected>Semester 6 (Even)</option>';
      semesterSelect.value = '6';
      syncTrackerClasses();
      return;
    }
    const isOdd = semesterTypeSelect.value === 'Odd Semester';
    const sems = isOdd ? [1, 3, 5, 7] : [2, 4, 6, 8];
    const tag = isOdd ? 'Odd' : 'Even';
    semesterSelect.innerHTML = sems
      .map((s) => `<option value="${s}">Semester ${s} (${tag})</option>`)
      .join('');
    semesterSelect.value = String(isOdd ? 5 : 6);
    syncTrackerClasses();
  }

  function syncTrackerClasses() {
    if (!semesterSelect || !classSelect) return;
    if (divScope === '6F') {
      classSelect.innerHTML = `
        <option value="" disabled selected>Select Class</option>
        <option value="6CE-F">6CE-F</option>
        <option value="6IT-F">6IT-F</option>
        <option value=".NET - 6CE-F">.NET — 6CE-F</option>
        <option value=".NET - 6IT-F">.NET — 6IT-F</option>
        <option value="ADV. JAVA - 6CE-F">ADV. JAVA — 6CE-F</option>
        <option value="ADV. JAVA - 6IT-F">ADV. JAVA — 6IT-F</option>
      `;
      return;
    }
    if (divScope === '6A') {
      classSelect.innerHTML = `
        <option value="" disabled selected>Select Class</option>
        <option value="6CE-A">6CE-A</option>
        <option value="6IT-A">6IT-A</option>
        <option value=".NET - 6CE-A">.NET — 6CE-A</option>
        <option value=".NET - 6IT-A">.NET — 6IT-A</option>
        <option value="ADV. JAVA - 6CE-A">ADV. JAVA — 6CE-A</option>
        <option value="ADV. JAVA - 6IT-A">ADV. JAVA — 6IT-A</option>
      `;
      return;
    }
    const sem = semesterSelect.value || '5';
    classSelect.innerHTML = `
      <option value="" disabled selected>Select Class</option>
      <option value="${sem}CE-B">${sem}CE-B</option>
      <option value="${sem}IT-B">${sem}IT-B</option>
      ${sem === '6' ? `
        <option value="6CE-A">6CE-A</option>
        <option value="6IT-A">6IT-A</option>
        <option value="6CE-F">6CE-F</option>
        <option value="6IT-F">6IT-F</option>
        <option value="PD Batch 1">PD Batch 1 (6CE-B: 1-35)</option>
        <option value="PD Batch 2">PD Batch 2 (6CE-B: 36-50 &amp; 6IT-B: 1-17)</option>
        <option value=".NET - 6CE-B">.NET — 6CE-B</option>
        <option value=".NET - 6IT-B">.NET — 6IT-B</option>
        <option value="ADV. JAVA - 6CE-B">ADV. JAVA — 6CE-B</option>
        <option value="ADV. JAVA - 6IT-B">ADV. JAVA — 6IT-B</option>
        <option value=".NET - 6CE-A">.NET — 6CE-A</option>
        <option value=".NET - 6IT-A">.NET — 6IT-A</option>
        <option value="ADV. JAVA - 6CE-A">ADV. JAVA — 6CE-A</option>
        <option value="ADV. JAVA - 6IT-A">ADV. JAVA — 6IT-A</option>
        <option value=".NET - 6CE-F">.NET — 6CE-F</option>
        <option value=".NET - 6IT-F">.NET — 6IT-F</option>
        <option value="ADV. JAVA - 6CE-F">ADV. JAVA — 6CE-F</option>
        <option value="ADV. JAVA - 6IT-F">ADV. JAVA — 6IT-F</option>
      ` : ''}
    `;
  }

  if (semesterTypeSelect) semesterTypeSelect.addEventListener('change', syncTrackerSemesters);
  if (semesterSelect) semesterSelect.addEventListener('change', syncTrackerClasses);
  syncTrackerSemesters();

  const form = document.getElementById('attendanceForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const cls = document.getElementById('classSelect').value;
      const status = document.getElementById('statusSelect').value;
      const attDate = document.getElementById('attendanceDate').value;
      const rawRolls = document.getElementById('rollNosInput').value.trim();
      const checkedLectures = Array.from(document.querySelectorAll('input[name="lectures"]:checked')).map((cb) => cb.value);

      if (!cls || checkedLectures.length === 0 || !rawRolls) {
        showAlert('Please select a class, status, date, at least one lecture, and enter roll number(s).');
        return;
      }

      const lectureStr = checkedLectures.join(', ');
      const rolls = [...new Set(rawRolls.split(/[\s,]+/).map((r) => r.trim()).filter(Boolean))];
      let records = getRecords();
      let addedCount = 0;
      const skippedElective = [];

      rolls.forEach((roll) => {
        let targetClass = cls;
        if (cls.startsWith('.NET - ') || cls.startsWith('ADV. JAVA - ')) {
          targetClass = cls.replace(/^(\.NET|ADV\. JAVA) - /, '');
        } else if (cls === 'PD Batch 1') {
          targetClass = '6CE-B';
        } else if (cls === 'PD Batch 2') {
          const rNum = parseInt(roll, 10);
          targetClass = !Number.isNaN(rNum) && rNum >= 36 && rNum <= 50 ? '6CE-B' : '6IT-B';
        }

        if (cls.startsWith('.NET - ') && getElectiveLabel(targetClass, roll) !== '.NET') {
          skippedElective.push(roll);
          return;
        }
        if (cls.startsWith('ADV. JAVA - ') && getElectiveLabel(targetClass, roll) !== 'ADV. JAVA') {
          skippedElective.push(roll);
          return;
        }

        const studentName = resolveStudentName(targetClass, roll);

        if (status === 'Present') {
          records = records.filter(
            (r) => !(r.class === targetClass && r.lecture === lectureStr && r.roll === roll && r.status === 'Absent' && r.date === attDate)
          );
        }

        const exists = records.some(
          (r) => r.class === targetClass && r.lecture === lectureStr && r.roll === roll && r.status === status && r.date === attDate
        );

        if (!exists) {
          records.unshift({
            id: Date.now() + Math.floor(Math.random() * 10000),
            class: targetClass,
            status,
            date: attDate,
            lecture: lectureStr,
            roll,
            name: studentName
          });
          addedCount++;
        }
      });

      let autoAbsentCount = 0;
      if (status === 'Present') {
        const presentSet = new Set(rolls.map((r) => String(r).trim()));
        const eligible = getEligibleStudentsForSelection(cls);
        eligible.forEach((st) => {
          const rStr = String(st.roll).trim();
          if (!rStr || presentSet.has(rStr)) return;

          records = records.filter(
            (rec) => !(rec.class === st.class && rec.lecture === lectureStr && String(rec.roll) === rStr && rec.status === 'Present' && rec.date === attDate)
          );
          const alreadyAbsent = records.some(
            (rec) => rec.class === st.class && rec.lecture === lectureStr && String(rec.roll) === rStr && rec.status === 'Absent' && rec.date === attDate
          );
          if (!alreadyAbsent) {
            records.unshift({
              id: Date.now() + Math.floor(Math.random() * 100000),
              class: st.class,
              status: 'Absent',
              date: attDate,
              lecture: lectureStr,
              roll: rStr,
              name: st.name || resolveStudentName(st.class, rStr)
            });
            autoAbsentCount++;
          }
        });
      }

      saveRecords(records);
      renderAll();
      document.getElementById('rollNosInput').value = '';
      if (skippedElective.length > 0) {
        showAlert(`${addedCount} student(s) marked as ${status}${autoAbsentCount > 0 ? `, ${autoAbsentCount} auto-marked Absent` : ''}. Skipped (not in ${cls}): ${skippedElective.join(', ')}`, addedCount > 0);
      } else if (status === 'Present' && autoAbsentCount > 0) {
        showAlert(`${addedCount} student(s) marked Present and ${autoAbsentCount} remaining student(s) automatically marked Absent for ${attDate}.`, true);
      } else {
        showAlert(`${addedCount} student(s) marked as ${status} for ${attDate} successfully.`, true);
      }
    });
  }

  renderAll();
});

function removeRecord(id) {
  const records = getRecords().filter((r) => r.id !== id);
  saveRecords(records);
  renderAll();
}

function clearAllRecords() {
  if (!confirm('Are you sure you want to clear all records?')) return;
  saveRecords([]);
  renderAll();
}

function filterRecordsByScope(list) {
  if (typeof window.isClassInPortalScope === 'function') {
    return list.filter((r) => window.isClassInPortalScope(r.class));
  }
  const scope = typeof window.getPortalDivisionScope === 'function' ? window.getPortalDivisionScope() : 'B';
  if (scope === '6F') {
    return list.filter((r) => r.class === '6CE-F' || r.class === '6AIML/DS-F');
  }
  if (scope === '6A') {
    return list.filter((r) => r.class === '6CE-A' || r.class === '6IT-A');
  }
  return list.filter((r) => !String(r.class).endsWith('-A') && !String(r.class).endsWith('-F'));
}

function renderAll() {
  const records = filterRecordsByScope(getRecords());
  const tbody = document.getElementById('recordsTableBody');
  const totalCountEl = document.getElementById('totalRecordsCount');
  const clearBtn = document.getElementById('clearAllBtn');

  const presentCount = records.filter((r) => r.status === 'Present').length;
  const absentCount = records.filter((r) => r.status === 'Absent' || !r.status).length;
  if (totalCountEl) totalCountEl.textContent = `Total Records: ${records.length} | Present: ${presentCount} | Absent: ${absentCount}`;
  if (clearBtn) clearBtn.style.display = records.length > 0 ? 'inline-block' : 'none';

  if (tbody) {
    if (records.length === 0) {
      tbody.innerHTML = '<tr><td colspan="8" class="empty-state">No attendance records recorded yet.</td></tr>';
    } else {
      tbody.innerHTML = records
        .map(
          (row, idx) => `
          <tr>
            <td>${idx + 1}</td>
            <td><span class="class-tag">${escapeHtml(row.class)}</span></td>
            <td><span class="${row.status === 'Present' ? 'badge-present' : 'badge-absent'}">${escapeHtml(row.status)}</span></td>
            <td><span style="font-size: 12px; color: #64748b;">${escapeHtml(row.date)}</span></td>
            <td><span class="lecture-text">${escapeHtml(row.lecture)}</span></td>
            <td><strong>${escapeHtml(row.roll)}</strong></td>
            <td>${escapeHtml(resolveStudentName(row.class, row.roll, row.name))}</td>
            <td style="text-align: right;">
              <button type="button" class="delete-btn" onclick="removeRecord(${Number(row.id)})">Remove</button>
            </td>
          </tr>
        `
        )
        .join('');
    }
  }

  renderAbsentReport(records);
}

const DAILY_REPORT_SECTIONS = {
  Monday: [
    { title: 'Lectures 1, 2 — .NET (Faculty: BD)', lectures: ['Lecture 1', 'Lecture 2', 'Lecture 1 & 2'], filter: 'NET' },
    { title: 'Lectures 1, 2 — ADV. Java (Faculty: NC)', lectures: ['Lecture 1', 'Lecture 2', 'Lecture 1 & 2'], filter: 'JAVA' },
    { title: 'Lecture 3 — PD Batch 1 (Faculty: BNK)', lectures: ['Lecture 3', 'Lecture 3 & 4'], filter: 'PD1' },
    { title: 'Lecture 3 — PD Batch 2 / DM / EC', lectures: ['Lecture 3', 'Lecture 3 & 4'], filter: 'PD2' },
    { title: 'Lecture 4 — TOC (Faculty: MS)', lectures: ['Lecture 4', 'Lecture 3 & 4'], filter: 'ALL' },
    { title: 'Lectures 5, 6 — AIML (Faculty: CP)', lectures: ['Lecture 5', 'Lecture 6', 'Lecture 5 & 6'], filter: 'ALL' }
  ],
  Tuesday: [
    { title: 'Lectures 1, 2 — AIML (Faculty: CP)', lectures: ['Lecture 1', 'Lecture 2', 'Lecture 1 & 2'], filter: 'ALL' },
    { title: 'Lectures 3, 4 — PD Batch 1 (Faculty: BNK)', lectures: ['Lecture 3', 'Lecture 4', 'Lecture 3 & 4'], filter: 'PD1' },
    { title: 'Lectures 3, 4 — PD Batch 2 / DM / EC', lectures: ['Lecture 3', 'Lecture 4', 'Lecture 3 & 4'], filter: 'PD2' },
    { title: 'Lecture 5 — PD Batch 1 (Library) / PD Batch 2 (BNK) / DM / EC', lectures: ['Lecture 5', 'Lecture 5 & 6'], filter: 'ALL' },
    { title: 'Lecture 6 — CCT (Faculty: T&P Department)', lectures: ['Lecture 6', 'Lecture 5 & 6'], filter: 'ALL' }
  ],
  Wednesday: [
    { title: 'Lectures 1, 2 — PD (Faculty: BNK)', lectures: ['Lecture 1', 'Lecture 2', 'Lecture 1 & 2'], filter: 'ALL' },
    { title: 'Lectures 3, 4 — .NET (Faculty: PJT)', lectures: ['Lecture 3', 'Lecture 4', 'Lecture 3 & 4'], filter: 'NET' },
    { title: 'Lectures 3, 4 — ADV. Java (Faculty: NC)', lectures: ['Lecture 3', 'Lecture 4', 'Lecture 3 & 4'], filter: 'JAVA' },
    { title: 'Lectures 5, 6 — React (Faculty: JMK)', lectures: ['Lecture 5', 'Lecture 6', 'Lecture 5 & 6'], filter: 'ALL' }
  ],
  Thursday: [
    { title: 'Lectures 1, 2 — AIML (Faculty: HS)', lectures: ['Lecture 1', 'Lecture 2', 'Lecture 1 & 2'], filter: 'ALL' },
    { title: 'Lectures 3, 4 — React (Faculty: SMS)', lectures: ['Lecture 3', 'Lecture 4', 'Lecture 3 & 4'], filter: 'ALL' },
    { title: 'Lectures 5, 6 — .NET (Faculty: BD)', lectures: ['Lecture 5', 'Lecture 6', 'Lecture 5 & 6'], filter: 'NET' },
    { title: 'Lectures 5, 6 — ADV. Java (Faculty: NC)', lectures: ['Lecture 5', 'Lecture 6', 'Lecture 5 & 6'], filter: 'JAVA' }
  ],
  Friday: [
    { title: 'Lectures 1, 2 — React (Faculty: SMS)', lectures: ['Lecture 1', 'Lecture 2', 'Lecture 1 & 2'], filter: 'ALL' },
    { title: 'Lectures 3, 4 — TOC (Faculty: MS)', lectures: ['Lecture 3', 'Lecture 4', 'Lecture 3 & 4'], filter: 'ALL' },
    { title: 'Lectures 5, 6 — CCT (Faculty: T&P Department)', lectures: ['Lecture 5', 'Lecture 6', 'Lecture 5 & 6'], filter: 'ALL' }
  ],
  Saturday: [
    { title: 'Lectures 1, 2', lectures: ['Lecture 1', 'Lecture 2', 'Lecture 1 & 2'], filter: 'ALL' },
    { title: 'Lectures 3, 4', lectures: ['Lecture 3', 'Lecture 4', 'Lecture 3 & 4'], filter: 'ALL' },
    { title: 'Lectures 5, 6', lectures: ['Lecture 5', 'Lecture 6', 'Lecture 5 & 6'], filter: 'ALL' }
  ],
  Sunday: [
    { title: 'Lectures 1, 2', lectures: ['Lecture 1', 'Lecture 2', 'Lecture 1 & 2'], filter: 'ALL' },
    { title: 'Lectures 3, 4', lectures: ['Lecture 3', 'Lecture 4', 'Lecture 3 & 4'], filter: 'ALL' },
    { title: 'Lectures 5, 6', lectures: ['Lecture 5', 'Lecture 6', 'Lecture 5 & 6'], filter: 'ALL' }
  ]
};

const DAILY_REPORT_SECTIONS_A = {
  Monday: [
    { title: 'Lecture 1 — .NET (Faculty: BD)', lectures: ['Lecture 1', 'Lecture 1 & 2'], filter: 'NET' },
    { title: 'Lecture 2 — ADV. JAVA (Faculty: NC)', lectures: ['Lecture 2', 'Lecture 1 & 2'], filter: 'JAVA' },
    { title: 'Lecture 3 — PD (BNK) / DM (VB) / EC (RKI)', lectures: ['Lecture 3', 'Lecture 3 & 4'], filter: 'ALL' },
    { title: 'Lecture 4 — Library', lectures: ['Lecture 4', 'Lecture 3 & 4'], filter: 'ALL' },
    { title: 'Lectures 5, 6 — CCT (Faculty: T&P Department)', lectures: ['Lecture 5', 'Lecture 6', 'Lecture 5 & 6'], filter: 'ALL' }
  ],
  Tuesday: [
    { title: 'Lecture 1 — TOC (Faculty: MS)', lectures: ['Lecture 1', 'Lecture 1 & 2'], filter: 'ALL' },
    { title: 'Lecture 2 — AIML (Faculty: CP)', lectures: ['Lecture 2', 'Lecture 1 & 2'], filter: 'ALL' },
    { title: 'Lecture 3 — PD (BNK) / DM (VB) / EC (RKI)', lectures: ['Lecture 3', 'Lecture 3 & 4'], filter: 'ALL' },
    { title: 'Lecture 4 — .NET (Faculty: PJT)', lectures: ['Lecture 4', 'Lecture 3 & 4'], filter: 'NET' },
    { title: 'Lecture 4 — ADV. JAVA (Faculty: NC)', lectures: ['Lecture 4', 'Lecture 3 & 4'], filter: 'JAVA' },
    { title: 'Lecture 5 — CCT (Faculty: T&P Department)', lectures: ['Lecture 5', 'Lecture 5 & 6'], filter: 'ALL' },
    { title: 'Lecture 6 — React (Faculty: JMK)', lectures: ['Lecture 6', 'Lecture 5 & 6'], filter: 'ALL' }
  ],
  Wednesday: [
    { title: 'Lecture 1 — TOC (Faculty: MS)', lectures: ['Lecture 1', 'Lecture 1 & 2'], filter: 'ALL' },
    { title: 'Lecture 2 — PD (BNK) / DM (VB) / EC (RKI)', lectures: ['Lecture 2', 'Lecture 1 & 2'], filter: 'ALL' },
    { title: 'Lecture 3 — CCT (Faculty: T&P Department)', lectures: ['Lecture 3', 'Lecture 3 & 4'], filter: 'ALL' }
  ],
  Thursday: [
    { title: 'Lectures 1, 2 — React (Faculty: SMS)', lectures: ['Lecture 1', 'Lecture 2', 'Lecture 1 & 2'], filter: 'ALL' },
    { title: 'Lecture 3 — AIML (Faculty: CP)', lectures: ['Lecture 3', 'Lecture 3 & 4'], filter: 'ALL' },
    { title: 'Lecture 4 — .NET (Faculty: BD)', lectures: ['Lecture 4', 'Lecture 3 & 4'], filter: 'NET' },
    { title: 'Lecture 4 — ADV. JAVA (Faculty: NC)', lectures: ['Lecture 4', 'Lecture 3 & 4'], filter: 'JAVA' }
  ],
  Friday: [
    { title: 'Lecture 1 — TOC (Faculty: MS)', lectures: ['Lecture 1', 'Lecture 1 & 2'], filter: 'ALL' },
    { title: 'Lecture 2 — Library', lectures: ['Lecture 2', 'Lecture 1 & 2'], filter: 'ALL' },
    { title: 'Lectures 3, 4 — React (Faculty: SMS)', lectures: ['Lecture 3', 'Lecture 4', 'Lecture 3 & 4'], filter: 'ALL' },
    { title: 'Lecture 5 — AIML (Faculty: HS)', lectures: ['Lecture 5', 'Lecture 5 & 6'], filter: 'ALL' }
  ],
  Saturday: [
    { title: 'Lectures 1, 2', lectures: ['Lecture 1', 'Lecture 2', 'Lecture 1 & 2'], filter: 'ALL' },
    { title: 'Lectures 3, 4', lectures: ['Lecture 3', 'Lecture 4', 'Lecture 3 & 4'], filter: 'ALL' },
    { title: 'Lectures 5, 6', lectures: ['Lecture 5', 'Lecture 6', 'Lecture 5 & 6'], filter: 'ALL' }
  ],
  Sunday: [
    { title: 'Lectures 1, 2', lectures: ['Lecture 1', 'Lecture 2', 'Lecture 1 & 2'], filter: 'ALL' },
    { title: 'Lectures 3, 4', lectures: ['Lecture 3', 'Lecture 4', 'Lecture 3 & 4'], filter: 'ALL' },
    { title: 'Lectures 5, 6', lectures: ['Lecture 5', 'Lecture 6', 'Lecture 5 & 6'], filter: 'ALL' }
  ]
};

const DAILY_REPORT_SECTIONS_F = {
  Monday: [
    { title: 'Lectures 1, 2 — .NET (BD) / ADV. JAVA (NC)', lectures: ['Lecture 1', 'Lecture 2', 'Lecture 1 & 2'], filter: 'ALL' },
    { title: 'Lecture 3 — PD (Library) / DM (VB) / EC (RKI)', lectures: ['Lecture 3', 'Lecture 3 & 4'], filter: 'ALL' },
    { title: 'Lecture 4 — LIBRARY', lectures: ['Lecture 4', 'Lecture 3 & 4'], filter: 'ALL' },
    { title: 'Lecture 5 — AI/ML (Faculty: CP)', lectures: ['Lecture 5', 'Lecture 5 & 6'], filter: 'ALL' }
  ],
  Tuesday: [
    { title: 'Lecture 1 — AI/ML (Faculty: CP)', lectures: ['Lecture 1', 'Lecture 1 & 2'], filter: 'ALL' },
    { title: 'Lectures 2, 3 — PD (Library) / DM (VB) / EC (RKI)', lectures: ['Lecture 2', 'Lecture 3', 'Lecture 3 & 4'], filter: 'ALL' },
    { title: 'Lectures 4, 5 — React (Faculty: BP)', lectures: ['Lecture 4', 'Lecture 5', 'Lecture 5 & 6'], filter: 'ALL' }
  ],
  Wednesday: [
    { title: 'Lecture 1 — React (Faculty: JMK)', lectures: ['Lecture 1', 'Lecture 1 & 2'], filter: 'ALL' },
    { title: 'Lecture 2 — .NET (PJT) / ADV. JAVA (NC)', lectures: ['Lecture 2', 'Lecture 1 & 2'], filter: 'ALL' },
    { title: 'Lectures 3, 4 — TOC (Faculty: MS)', lectures: ['Lecture 3', 'Lecture 4', 'Lecture 3 & 4'], filter: 'ALL' }
  ],
  Thursday: [
    { title: 'Lecture 1 — AI/ML (Faculty: HS)', lectures: ['Lecture 1', 'Lecture 1 & 2'], filter: 'ALL' },
    { title: 'Lecture 2 — PD (BNK) / DM (Library) / EC (Library)', lectures: ['Lecture 2', 'Lecture 1 & 2'], filter: 'ALL' },
    { title: 'Lecture 3 — Library', lectures: ['Lecture 3', 'Lecture 3 & 4'], filter: 'ALL' },
    { title: 'Lecture 4 — .NET (BD) / ADV. JAVA (NC)', lectures: ['Lecture 4', 'Lecture 3 & 4'], filter: 'ALL' }
  ],
  Friday: [
    { title: 'Lecture 1 — Library', lectures: ['Lecture 1', 'Lecture 1 & 2'], filter: 'ALL' },
    { title: 'Lecture 2 — TOC (Faculty: MS)', lectures: ['Lecture 2', 'Lecture 1 & 2'], filter: 'ALL' },
    { title: 'Lectures 3, 4 — PD (BNK) / DM (Library) / EC (Library)', lectures: ['Lecture 3', 'Lecture 4', 'Lecture 3 & 4'], filter: 'ALL' },
    { title: 'Lecture 5 — React (Faculty: JMK)', lectures: ['Lecture 5', 'Lecture 5 & 6'], filter: 'ALL' }
  ],
  Saturday: [
    { title: 'Lectures 1, 2', lectures: ['Lecture 1', 'Lecture 2', 'Lecture 1 & 2'], filter: 'ALL' },
    { title: 'Lectures 3, 4', lectures: ['Lecture 3', 'Lecture 4', 'Lecture 3 & 4'], filter: 'ALL' },
    { title: 'Lectures 5, 6', lectures: ['Lecture 5', 'Lecture 6', 'Lecture 5 & 6'], filter: 'ALL' }
  ],
  Sunday: [
    { title: 'Lectures 1, 2', lectures: ['Lecture 1', 'Lecture 2', 'Lecture 1 & 2'], filter: 'ALL' },
    { title: 'Lectures 3, 4', lectures: ['Lecture 3', 'Lecture 4', 'Lecture 3 & 4'], filter: 'ALL' },
    { title: 'Lectures 5, 6', lectures: ['Lecture 5', 'Lecture 6', 'Lecture 5 & 6'], filter: 'ALL' }
  ]
};

function matchesSectionFilter(row, filterType) {
  if (filterType === 'NET') return getElectiveLabel(row.class, row.roll) === '.NET';
  if (filterType === 'JAVA') return getElectiveLabel(row.class, row.roll) === 'ADV. JAVA';
  if (filterType === 'PD1') return getPdBatchLabel(row.class, row.roll) === 'PD Batch 1';
  if (filterType === 'PD2') return getPdBatchLabel(row.class, row.roll) === 'PD Batch 2';
  return true;
}

function getDayNameFromYMD(ymd) {
  const parts = String(ymd).split('-').map(Number);
  if (parts.length !== 3) return 'Wednesday';
  const d = new Date(parts[0], parts[1] - 1, parts[2]);
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  return days[d.getDay()] || 'Monday';
}

function renderAbsentReport(records) {
  const reportEl = document.getElementById('reportContent');
  if (!reportEl) return;

  const divScope = typeof window.getPortalDivisionScope === 'function' ? window.getPortalDivisionScope() : 'B';
  const activeDate = getLocalTodayYMD();
  const absents = filterRecordsByScope(records).filter((r) => r.status === 'Absent' || !r.status);
  const dayName = getDayNameFromYMD(activeDate);
  const sectionMap = divScope === '6F'
    ? DAILY_REPORT_SECTIONS_F
    : divScope === '6A'
      ? DAILY_REPORT_SECTIONS_A
      : DAILY_REPORT_SECTIONS;
  const sections = sectionMap[dayName] || sectionMap.Monday;

  let output = `📅 Date: ${activeDate} (${dayName})\n`;

  sections.forEach((sec) => {
    output += `=== ${sec.title} ===\n`;

    const seen = new Set();
    const matching = absents.filter((r) => {
      if (r.date !== activeDate) return false;
      const parts = String(r.lecture || '').split(',').map((x) => x.trim());
      if (!parts.some((p) => sec.lectures.includes(p))) return false;
      if (!matchesSectionFilter(r, sec.filter)) return false;
      const uniq = `${r.class}::${r.roll}`;
      if (seen.has(uniq)) return false;
      seen.add(uniq);
      return true;
    });

    const ceRows = matching
      .filter((r) => String(r.class).includes('CE'))
      .sort((a, b) => (parseInt(a.roll, 10) || 0) - (parseInt(b.roll, 10) || 0));
    const itRows = matching
      .filter((r) => String(r.class).includes('IT'))
      .sort((a, b) => (parseInt(a.roll, 10) || 0) - (parseInt(b.roll, 10) || 0));

    output += `CE (${ceRows.length} Absent)\n`;
    if (ceRows.length === 0) {
      output += `    (Empty)\n`;
    } else {
      ceRows.forEach((s) => {
        output += `    ${s.roll}: ${resolveStudentName(s.class, s.roll, s.name)}\n`;
      });
    }

    output += `  IT (${itRows.length} Absent)\n`;
    if (itRows.length === 0) {
      output += `    (Empty)\n`;
    } else {
      itRows.forEach((s) => {
        output += `    ${s.roll}: ${resolveStudentName(s.class, s.roll, s.name)}\n`;
      });
    }
    output += '\n';
  });

  reportEl.textContent = output.trimEnd();
}

function copyAttendanceList() {
  const records = getRecords();
  if (records.length === 0) {
    alert('The list is empty. Nothing to copy.');
    return;
  }

  const lines = records.map(
    (r) => `${r.date} | ${r.class} | ${r.status} | ${r.lecture} | Roll ${r.roll}: ${resolveStudentName(r.class, r.roll, r.name)}`
  );
  const text = `📋 Attendance List Report\n\n${lines.join('\n')}`;

  navigator.clipboard
    .writeText(text)
    .then(() => alert('Attendance list copied to clipboard!'))
    .catch(() => alert('Failed to copy text.'));
}

function copyReportText() {
  const reportText = document.getElementById('reportContent').innerText;
  if (!reportText || reportText.trim() === 'No absent records to format yet.') {
    alert('There is no formatted report text to copy.');
    return;
  }

  navigator.clipboard
    .writeText(reportText)
    .then(() => alert('Formatted absent report copied to clipboard successfully!'))
    .catch(() => alert('Failed to copy text.'));
}

function sendReportWhatsApp() {
  const reportText = document.getElementById('reportContent').innerText;
  if (!reportText || reportText.trim() === 'No absent records to format yet.') {
    alert('There is no formatted report text to send.');
    return;
  }

  const rawPhone = document.getElementById('whatsappPhone')?.value || '';
  const cleanPhone = rawPhone.replace(/\D/g, '');
  const baseUrl = cleanPhone ? `https://wa.me/${cleanPhone}` : 'https://wa.me/';
  window.open(`${baseUrl}?text=${encodeURIComponent(reportText)}`, '_blank', 'noopener');
}
