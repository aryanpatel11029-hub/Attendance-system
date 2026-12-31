const ACCOUNT_DEFAULTS = {
  '0b086f42786fb49fac73a993c4898464e40cd435af8ec31263e8ebe57888c1a6': '5b19619429901b2ef58308f596c54de98c2c16cb21335c7ea57cc97a5cf18512',
  'f7dbdc61b6b45da6bd6c824dfbcb02a02254abc43db2cf4ebd48ce13e9915c0b': '49933fa35487ac3ec94f977e0d1ae65ffcd2fb0d6ce25e82e63d0609f47a578d',
  '9fa6247eea61a12bbb0190b00285f263800620fa063d90da359ece49cc211d0f': '427b7861738843ee29a241f286bf19d6cc880a0e4afb6afc0100a37bfea8e877'
};

async function sha256Hex(text) {
  const data = new TextEncoder().encode(text);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function getLocalTodayYMD() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

document.addEventListener('DOMContentLoaded', async () => {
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
  const footerYearEl = document.getElementById('footerYear');
  if (footerYearEl) footerYearEl.textContent = now.getFullYear();

  const authRaw = sessionStorage.getItem('portal_auth_user') || localStorage.getItem('portal_auth_user');
  let authData = {};
  try {
    authData = JSON.parse(authRaw || '{}');
  } catch (e) {
    authData = {};
  }

  const userEmail = String(authData.user || 'aryanpatel11029@gmail.com').toLowerCase();
  const userRole = typeof window.getPortalUserRole === 'function'
    ? window.getPortalUserRole()
    : (authData.role === 'user' || userEmail === 'tirthsanyaja007@gmail.com' ? 'user' : 'admin');
  const divScope = typeof window.getPortalDivisionScope === 'function' ? window.getPortalDivisionScope() : 'B';
  const scopeLabel = divScope === '6F'
    ? 'Sem 6 — Division F'
    : divScope === '6A'
      ? 'Sem 6 — Division A'
      : 'Division B (Sem 1–8)';
  const initials = divScope === '6F' ? 'SR' : divScope === '6A' ? 'TA' : 'AP';

  if (userRole === 'user') {
    const roleTextEl = document.getElementById('profileRoleText');
    if (roleTextEl) {
      roleTextEl.textContent = divScope === '6F' ? 'Division F CR (Sem 6)' : 'Division A User (Sem 6)';
    }
  }

  const emailHash = await sha256Hex(userEmail);
  let savedProfile = null;
  try {
    savedProfile = JSON.parse(localStorage.getItem(`portal_profile_${emailHash}`) || 'null');
  } catch (e) {
    savedProfile = null;
  }

  function applyPanelAvatar(el, photoUrl, fallbackText) {
    if (!el) return;
    el.textContent = '';
    if (photoUrl) {
      const img = document.createElement('img');
      img.src = photoUrl;
      img.alt = 'Profile Photo';
      img.className = 'avatar-img';
      el.appendChild(img);
      el.classList.add('avatar-has-photo');
    } else {
      el.textContent = fallbackText;
      el.classList.remove('avatar-has-photo');
    }
  }

  const photoUrl = savedProfile && savedProfile.photoDataUrl ? savedProfile.photoDataUrl : '';
  applyPanelAvatar(document.getElementById('headerAvatar'), photoUrl, initials);
  applyPanelAvatar(document.getElementById('profileAvatarLg'), photoUrl, initials);
  document.getElementById('headerUserName').textContent = (savedProfile && savedProfile.fullName) || userEmail.split('@')[0];
  document.getElementById('headerUserScope').textContent = scopeLabel;
  document.getElementById('profileScopeBadge').textContent =
    divScope === '6F' ? '6th Sem Div-F' : divScope === '6A' ? '6th Sem Div-A' : 'Division B';
  document.getElementById('profileEmail').textContent = userEmail;
  document.getElementById('infoAssignedScope').textContent = scopeLabel;
  document.getElementById('infoSignedInAt').textContent = authData.loggedInAt
    ? new Date(authData.loggedInAt).toLocaleString()
    : 'Active Session';

  // Scoped student & today absent counts
  let students = [];
  try {
    const savedStudents = localStorage.getItem('portal_students_v2');
    students = savedStudents ? JSON.parse(savedStudents) : (window.SEM6_STUDENTS || []);
  } catch (e) {
    students = window.SEM6_STUDENTS || [];
  }
  const inScopeFn = (cls) =>
    typeof window.isClassInPortalScope === 'function'
      ? window.isClassInPortalScope(cls)
      : (divScope === '6F' ? cls === '6CE-F' || cls === '6AIML/DS-F' : divScope === '6A' ? cls === '6CE-A' || cls === '6IT-A' : !String(cls).endsWith('-A') && !String(cls).endsWith('-F'));

  const scopedStudents = students.filter((st) => inScopeFn(st.class));
  document.getElementById('infoStudentsCount').textContent = scopedStudents.length;

  let records = [];
  try {
    records = JSON.parse(localStorage.getItem('attendance_records') || '[]');
  } catch (e) {
    records = [];
  }
  const todayYMD = getLocalTodayYMD();
  const todayScopedAbsents = records.filter(
    (r) => r.date === todayYMD && r.status !== 'Present' && inScopeFn(r.class)
  );
  document.getElementById('infoTodayAbsents').textContent = todayScopedAbsents.length;

  // Student Absent List History (scoped to user's division)
  const absentHistoryBody = document.getElementById('absentHistoryBody');
  const absentSearchInput = document.getElementById('absentSearchInput');
  const absentClassFilter = document.getElementById('absentClassFilter');
  const absentDateFilter = document.getElementById('absentDateFilter');
  const clearAbsentFiltersBtn = document.getElementById('clearAbsentFiltersBtn');
  const exportAbsentCsvBtn = document.getElementById('exportAbsentCsvBtn');
  const absentTotalCountEl = document.getElementById('absentTotalCount');
  const absentUniqueCountEl = document.getElementById('absentUniqueCount');

  const scopedAbsentRecords = records
    .filter((r) => {
      const isAbsent = String(r.status || '').toLowerCase() !== 'present';
      return isAbsent && inScopeFn(r.class);
    })
    .sort((a, b) => {
      const dateCmp = String(b.date || '').localeCompare(String(a.date || ''));
      if (dateCmp !== 0) return dateCmp;
      const classCmp = String(a.class || '').localeCompare(String(b.class || ''));
      if (classCmp !== 0) return classCmp;
      return String(a.roll || '').localeCompare(String(b.roll || ''), undefined, { numeric: true });
    });

  if (absentClassFilter) {
    const uniqueClasses = Array.from(
      new Set(
        scopedAbsentRecords
          .map((r) => r.class)
          .concat(scopedStudents.map((s) => s.class))
          .filter(Boolean)
      )
    ).sort();
    uniqueClasses.forEach((cls) => {
      const opt = document.createElement('option');
      opt.value = cls;
      opt.textContent = cls;
      absentClassFilter.appendChild(opt);
    });
  }

  function getFilteredAbsents() {
    const q = (absentSearchInput ? absentSearchInput.value : '').trim().toLowerCase();
    const cls = absentClassFilter ? absentClassFilter.value : 'ALL';
    const dt = absentDateFilter ? absentDateFilter.value : '';

    return scopedAbsentRecords.filter((r) => {
      if (cls !== 'ALL' && r.class !== cls) return false;
      if (dt && r.date !== dt) return false;
      if (q) {
        const hay = `${r.name || ''} ${r.roll || ''} ${r.lecture || ''} ${r.class || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderAbsentHistory() {
    if (!absentHistoryBody) return;
    const list = getFilteredAbsents();

    if (absentTotalCountEl) absentTotalCountEl.textContent = list.length;
    if (absentUniqueCountEl) {
      const uniq = new Set(list.map((r) => `${r.class || ''}::${r.roll || ''}::${r.name || ''}`));
      absentUniqueCountEl.textContent = uniq.size;
    }

    absentHistoryBody.textContent = '';
    if (list.length === 0) {
      const tr = document.createElement('tr');
      const td = document.createElement('td');
      td.colSpan = 6;
      td.className = 'empty-history-cell';
      td.textContent = 'No absent records found for the selected filters.';
      tr.appendChild(td);
      absentHistoryBody.appendChild(tr);
      return;
    }

    list.forEach((r) => {
      const tr = document.createElement('tr');

      const tdDate = document.createElement('td');
      tdDate.textContent = r.date || '-';

      const tdClass = document.createElement('td');
      const clsSpan = document.createElement('span');
      clsSpan.className = 'badge-class';
      clsSpan.textContent = r.class || '-';
      tdClass.appendChild(clsSpan);

      const tdRoll = document.createElement('td');
      tdRoll.textContent = r.roll || '-';

      const tdName = document.createElement('td');
      tdName.textContent = r.name || 'Unknown';

      const tdLecture = document.createElement('td');
      tdLecture.textContent = r.lecture || '-';

      const tdStatus = document.createElement('td');
      const stSpan = document.createElement('span');
      stSpan.className = 'badge-absent';
      stSpan.textContent = r.status || 'Absent';
      tdStatus.appendChild(stSpan);

      tr.append(tdDate, tdClass, tdRoll, tdName, tdLecture, tdStatus);
      absentHistoryBody.appendChild(tr);
    });
  }

  if (absentSearchInput) absentSearchInput.addEventListener('input', renderAbsentHistory);
  if (absentClassFilter) absentClassFilter.addEventListener('change', renderAbsentHistory);
  if (absentDateFilter) absentDateFilter.addEventListener('change', renderAbsentHistory);
  if (clearAbsentFiltersBtn) {
    clearAbsentFiltersBtn.addEventListener('click', () => {
      if (absentSearchInput) absentSearchInput.value = '';
      if (absentClassFilter) absentClassFilter.value = 'ALL';
      if (absentDateFilter) absentDateFilter.value = '';
      renderAbsentHistory();
    });
  }

  if (exportAbsentCsvBtn) {
    exportAbsentCsvBtn.addEventListener('click', () => {
      const list = getFilteredAbsents();
      const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
      const rows = [['Date', 'Class', 'Roll No', 'Student Name', 'Lecture', 'Status']];
      list.forEach((r) => {
        rows.push([r.date || '', r.class || '', r.roll || '', r.name || '', r.lecture || '', r.status || 'Absent']);
      });
      const csv = rows.map((row) => row.map(esc).join(',')).join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `absent_history_${divScope}_${todayYMD}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });
  }

  renderAbsentHistory();

  // Change Password
  const pwForm = document.getElementById('changePasswordForm');
  const pwMsg = document.getElementById('pwMessage');

  function showPwMsg(text, isSuccess) {
    pwMsg.textContent = text;
    pwMsg.className = `status-msg ${isSuccess ? 'success' : 'error'}`;
  }

  if (pwForm) {
    pwForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const currentPw = document.getElementById('currentPw').value;
      const newPw = document.getElementById('newPw').value;
      const confirmPw = document.getElementById('confirmPw').value;

      if (newPw.length < 8) {
        showPwMsg('New password must be at least 8 characters.', false);
        return;
      }
      if (newPw !== confirmPw) {
        showPwMsg('New passwords do not match.', false);
        return;
      }

      if (typeof firebase !== 'undefined' && firebase.auth) {
        const fbUser = firebase.auth().currentUser;
        if (!fbUser) {
          showPwMsg('Firebase session expired. Please sign out and sign in again.', false);
          return;
        }
        try {
          const cred = firebase.auth.EmailAuthProvider.credential(fbUser.email, currentPw);
          await fbUser.reauthenticateWithCredential(cred);
          await fbUser.updatePassword(newPw);
          pwForm.reset();
          showPwMsg('Password updated in Firebase successfully!', true);
        } catch (err) {
          const code = err?.code || '';
          if (code === 'auth/wrong-password' || code === 'auth/invalid-credential') {
            showPwMsg('Current password is incorrect.', false);
          } else {
            showPwMsg(err?.message || 'Failed to update password.', false);
          }
        }
        return;
      }

      const expectedHash =
        localStorage.getItem(`portal_pw_hash_${emailHash}`) ||
        (divScope === 'B' ? localStorage.getItem('portal_pw_hash_override') : null) ||
        ACCOUNT_DEFAULTS[emailHash];

      const currentHash = await sha256Hex(currentPw);
      if (currentHash !== expectedHash) {
        showPwMsg('Current password is incorrect.', false);
        return;
      }

      const newHash = await sha256Hex(newPw);
      localStorage.setItem(`portal_pw_hash_${emailHash}`, newHash);
      pwForm.reset();
      showPwMsg('Password updated successfully!', true);
    });
  }

  // Export JSON Backup
  const exportBtn = document.getElementById('exportBackupBtn');
  if (exportBtn) {
    exportBtn.addEventListener('click', () => {
      const backup = {
        exportedAt: new Date().toISOString(),
        user: userEmail,
        scope: divScope,
        students: JSON.parse(localStorage.getItem('portal_students_v2') || '[]'),
        attendance_records: JSON.parse(localStorage.getItem('attendance_records') || '[]'),
        faculty_whatsapp_contacts: JSON.parse(localStorage.getItem('faculty_whatsapp_contacts') || '[]')
      };
      const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `portal_backup_${todayYMD}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });
  }

  // Reset Password (Firebase email or local default)
  const resetDefaultBtn = document.getElementById('resetDefaultPwBtn');
  if (resetDefaultBtn) {
    resetDefaultBtn.addEventListener('click', async () => {
      if (typeof firebase !== 'undefined' && firebase.auth) {
        try {
          await firebase.auth().sendPasswordResetEmail(userEmail);
          showPwMsg(`Password reset email sent to ${userEmail}.`, true);
        } catch (err) {
          showPwMsg(err?.message || 'Could not send reset email.', false);
        }
        return;
      }
      localStorage.removeItem(`portal_pw_hash_${emailHash}`);
      if (divScope === 'B') localStorage.removeItem('portal_pw_hash_override');
      showPwMsg('Password reset to your default account password.', true);
    });
  }

  // Sign Out
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', async () => {
      if (typeof firebase !== 'undefined' && firebase.auth) {
        try { await firebase.auth().signOut(); } catch (e) {}
      }
      sessionStorage.removeItem('portal_auth_user');
      localStorage.removeItem('portal_auth_user');
      window.location.replace('../login.html');
    });
  }
});
