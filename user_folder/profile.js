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

function getInitials(name, fallback) {
  const parts = String(name || '').trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  if (parts.length === 1 && parts[0].length >= 2) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return fallback;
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
  const fallbackInitials = divScope === '6F' ? 'SR' : divScope === '6A' ? 'TA' : 'AP';
  const emailHash = await sha256Hex(userEmail);
  const storageKey = `portal_profile_${emailHash}`;

  const defaultProfile = {
    fullName: divScope === '6F' ? 'Sumit Rathor' : divScope === '6A' ? 'Tirth Sanyaja' : 'Aryan Patel',
    role: 'Class Representative (CR)',
    phone: '',
    department: divScope === '6F' ? 'AI/ML & Data Science' : 'Computer Engineering / IT',
    semester: divScope === '6F' ? 'Semester 6 (Div-F)' : divScope === '6A' ? 'Semester 6 (Div-A)' : 'Semester 6 (Div-B)',
    bio: divScope === '6F'
      ? 'Managing 6th Semester Division F (6AIML/DS-F) attendance, timetable, and student records.'
      : divScope === '6A'
        ? 'Managing 6th Semester Division A attendance, timetable, and student records.'
        : 'Managing Division B attendance, timetable, and student operations.',
    photoDataUrl: '',
    updatedAt: ''
  };

  function loadProfile() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || 'null');
      return saved ? { ...defaultProfile, ...saved } : { ...defaultProfile };
    } catch (e) {
      return { ...defaultProfile };
    }
  }

  // Scoped counts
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

  let records = [];
  try {
    records = JSON.parse(localStorage.getItem('attendance_records') || '[]');
  } catch (e) {
    records = [];
  }
  const todayYMD = getLocalTodayYMD();
  const scopedAbsents = records.filter(
    (r) => String(r.status || '').toLowerCase() !== 'present' && inScopeFn(r.class)
  );
  const todayScopedAbsents = scopedAbsents.filter((r) => r.date === todayYMD);

  document.getElementById('infoStudentsCount').textContent = scopedStudents.length;
  document.getElementById('infoTodayAbsents').textContent = todayScopedAbsents.length;
  document.getElementById('infoTotalAbsents').textContent = scopedAbsents.length;
  document.getElementById('infoScope').textContent = scopeLabel;
  document.getElementById('headerUserScope').textContent = scopeLabel;
  document.getElementById('profileScopeBadge').textContent =
    divScope === '6F' ? '6th Sem Div-F' : divScope === '6A' ? '6th Sem Div-A' : 'Division B';
  document.getElementById('infoSignedInAt').textContent = authData.loggedInAt
    ? new Date(authData.loggedInAt).toLocaleString()
    : 'Active Session';

  const fullNameInput = document.getElementById('fullNameInput');
  const roleInput = document.getElementById('roleInput');
  const emailInput = document.getElementById('emailInput');
  const phoneInput = document.getElementById('phoneInput');
  const departmentInput = document.getElementById('departmentInput');
  const semesterInput = document.getElementById('semesterInput');
  const bioInput = document.getElementById('bioInput');
  const profileMsg = document.getElementById('profileMsg');

  function showProfileMsg(text, isSuccess) {
    profileMsg.textContent = text;
    profileMsg.className = `status-msg ${isSuccess ? 'success' : 'error'}`;
  }

  const uploadPhotoBtn = document.getElementById('uploadPhotoBtn');
  const removePhotoBtn = document.getElementById('removePhotoBtn');
  const photoInput = document.getElementById('photoInput');

  function applyAvatarPhoto(el, photoUrl, initials) {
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
      el.textContent = initials;
      el.classList.remove('avatar-has-photo');
    }
  }

  function renderProfile(p) {
    const initials = getInitials(p.fullName, fallbackInitials);
    applyAvatarPhoto(document.getElementById('headerAvatar'), p.photoDataUrl, initials);
    applyAvatarPhoto(document.getElementById('profileAvatarXl'), p.photoDataUrl, initials);
    if (removePhotoBtn) {
      removePhotoBtn.style.display = p.photoDataUrl ? 'inline-flex' : 'none';
    }
    document.getElementById('headerUserName').textContent = p.fullName || userEmail.split('@')[0];
    document.getElementById('displayFullName').textContent = p.fullName || 'CR User';
    document.getElementById('displayRole').textContent = p.role || 'Class Representative (CR)';
    document.getElementById('displayEmail').textContent = userEmail;
    document.getElementById('infoDepartment').textContent = p.department || '-';
    document.getElementById('infoPhone').textContent = p.phone || 'Not set';
    document.getElementById('infoUpdatedAt').textContent = p.updatedAt
      ? new Date(p.updatedAt).toLocaleString()
      : 'Default';

    fullNameInput.value = p.fullName;
    roleInput.value = p.role;
    emailInput.value = userEmail;
    phoneInput.value = p.phone;
    departmentInput.value = p.department;
    semesterInput.value = p.semester;
    bioInput.value = p.bio;
  }

  renderProfile(loadProfile());

  if (uploadPhotoBtn && photoInput) {
    uploadPhotoBtn.addEventListener('click', () => photoInput.click());
    photoInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      if (!file.type.startsWith('image/')) {
        showProfileMsg('Please select a valid image file.', false);
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const maxSide = 256;
          const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
          const w = Math.max(1, Math.round(img.width * scale));
          const h = Math.max(1, Math.round(img.height * scale));
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);
          const compressed = canvas.toDataURL('image/jpeg', 0.85);
          const current = loadProfile();
          current.photoDataUrl = compressed;
          current.updatedAt = new Date().toISOString();
          localStorage.setItem(storageKey, JSON.stringify(current));
          renderProfile(current);
          showProfileMsg('Profile photo updated!', true);
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
      photoInput.value = '';
    });
  }

  if (removePhotoBtn) {
    removePhotoBtn.addEventListener('click', () => {
      const current = loadProfile();
      current.photoDataUrl = '';
      current.updatedAt = new Date().toISOString();
      localStorage.setItem(storageKey, JSON.stringify(current));
      renderProfile(current);
      showProfileMsg('Profile photo removed.', true);
    });
  }

  const profileForm = document.getElementById('profileForm');
  if (profileForm) {
    profileForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const current = loadProfile();
      const updated = {
        ...current,
        fullName: fullNameInput.value.trim() || defaultProfile.fullName,
        role: roleInput.value.trim() || defaultProfile.role,
        phone: phoneInput.value.trim(),
        department: departmentInput.value.trim() || defaultProfile.department,
        semester: semesterInput.value.trim() || defaultProfile.semester,
        bio: bioInput.value.trim(),
        updatedAt: new Date().toISOString()
      };
      localStorage.setItem(storageKey, JSON.stringify(updated));
      renderProfile(updated);
      showProfileMsg('Profile saved successfully!', true);
    });
  }

  const resetProfileBtn = document.getElementById('resetProfileBtn');
  if (resetProfileBtn) {
    resetProfileBtn.addEventListener('click', () => {
      localStorage.removeItem(storageKey);
      renderProfile({ ...defaultProfile });
      showProfileMsg('Profile reset to default values.', true);
    });
  }

  // Change Password (Firebase Auth)
  const changePwForm = document.getElementById('changePasswordForm');
  const pwMsg = document.getElementById('pwMessage');

  function showPwMsg(text, isSuccess) {
    if (!pwMsg) return;
    pwMsg.textContent = text;
    pwMsg.className = `status-msg ${isSuccess ? 'success' : 'error'}`;
  }

  if (changePwForm) {
    changePwForm.addEventListener('submit', async (e) => {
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
          showPwMsg('Firebase session not active. Please sign out and sign in with your Firebase password first.', false);
          return;
        }
        try {
          const cred = firebase.auth.EmailAuthProvider.credential(fbUser.email, currentPw);
          await fbUser.reauthenticateWithCredential(cred);
          await fbUser.updatePassword(newPw);
          localStorage.removeItem(`portal_pw_hash_${emailHash}`);
          changePwForm.reset();
          showPwMsg('Password updated in Firebase Auth successfully!', true);
        } catch (err) {
          const code = err?.code || '';
          if (code === 'auth/wrong-password' || code === 'auth/invalid-credential') {
            showPwMsg('Current password is incorrect.', false);
          } else {
            showPwMsg(err?.message || 'Failed to update password in Firebase.', false);
          }
        }
        return;
      }

      showPwMsg('Firebase Auth is not loaded on this page.', false);
    });
  }
});
