const ACCOUNT_DEFAULTS = {
  '0b086f42786fb49fac73a993c4898464e40cd435af8ec31263e8ebe57888c1a6': '5b19619429901b2ef58308f596c54de98c2c16cb21335c7ea57cc97a5cf18512',
  'f7dbdc61b6b45da6bd6c824dfbcb02a02254abc43db2cf4ebd48ce13e9915c0b': '49933fa35487ac3ec94f977e0d1ae65ffcd2fb0d6ce25e82e63d0609f47a578d'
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
  const divScope = typeof window.getPortalDivisionScope === 'function' ? window.getPortalDivisionScope() : 'B';
  const scopeLabel = divScope === '6A' ? 'Sem 6 — Division A' : 'Division B (Sem 1–8)';
  const initials = divScope === '6A' ? 'TA' : 'AP';

  document.getElementById('headerAvatar').textContent = initials;
  document.getElementById('profileAvatarLg').textContent = initials;
  document.getElementById('headerUserName').textContent = userEmail.split('@')[0];
  document.getElementById('headerUserScope').textContent = scopeLabel;
  document.getElementById('profileScopeBadge').textContent = divScope === '6A' ? '6th Sem Div-A' : 'Division B';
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
  const scopedStudents = students.filter((st) =>
    divScope === '6A' ? st.class === '6CE-A' || st.class === '6IT-A' : !String(st.class).endsWith('-A')
  );
  document.getElementById('infoStudentsCount').textContent = scopedStudents.length;

  let records = [];
  try {
    records = JSON.parse(localStorage.getItem('attendance_records') || '[]');
  } catch (e) {
    records = [];
  }
  const todayYMD = getLocalTodayYMD();
  const todayScopedAbsents = records.filter(
    (r) =>
      r.date === todayYMD &&
      r.status !== 'Present' &&
      (divScope === '6A' ? r.class === '6CE-A' || r.class === '6IT-A' : !String(r.class).endsWith('-A'))
  );
  document.getElementById('infoTodayAbsents').textContent = todayScopedAbsents.length;

  // Change Password
  const pwForm = document.getElementById('changePasswordForm');
  const pwMsg = document.getElementById('pwMessage');
  const emailHash = await sha256Hex(userEmail);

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

  // Reset Password to Default
  const resetDefaultBtn = document.getElementById('resetDefaultPwBtn');
  if (resetDefaultBtn) {
    resetDefaultBtn.addEventListener('click', () => {
      localStorage.removeItem(`portal_pw_hash_${emailHash}`);
      if (divScope === 'B') localStorage.removeItem('portal_pw_hash_override');
      showPwMsg('Password reset to your default account password.', true);
    });
  }

  // Sign Out
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      sessionStorage.removeItem('portal_auth_user');
      localStorage.removeItem('portal_auth_user');
      window.location.replace('../login.html');
    });
  }
});
