(function () {
  const SESSION_DURATION_MS = 8 * 60 * 60 * 1000; // 8 hours per user session
  const isInSubFolder =
    window.location.pathname.includes('/admin_folder/') ||
    window.location.pathname.includes('/user_folder/');
  const loginPath = isInSubFolder ? '../login.html' : 'login.html';

  function clearPortalSession() {
    sessionStorage.removeItem('portal_auth_user');
    localStorage.removeItem('portal_auth_user');
  }

  const authRaw = sessionStorage.getItem('portal_auth_user') || localStorage.getItem('portal_auth_user');
  if (!authRaw) {
    window.location.replace(loginPath);
    return;
  }

  let authData = {};
  try {
    authData = JSON.parse(authRaw) || {};
  } catch (e) {
    authData = {};
  }

  const expiresAt = Number(authData.expiresAt) || (authData.loggedInAt ? Number(authData.loggedInAt) + SESSION_DURATION_MS : 0);
  if (!authData.user || !expiresAt || Date.now() >= expiresAt) {
    clearPortalSession();
    if (typeof firebase !== 'undefined' && firebase.auth) {
      try { firebase.auth().signOut(); } catch (e) {}
    }
    window.location.replace(loginPath);
    return;
  }

  const remainingMs = expiresAt - Date.now();
  setTimeout(() => {
    clearPortalSession();
    if (typeof firebase !== 'undefined' && firebase.auth) {
      try { firebase.auth().signOut(); } catch (e) {}
    }
    window.location.replace(loginPath);
  }, remainingMs);

  const authEmail = String(authData.user || '').toLowerCase();
  const isUserRole =
    authData.role === 'user' ||
    authEmail === 'tirthsanyaja007@gmail.com' ||
    authEmail === 'rathorsumit501@gmail.com';
  const portalRole = isUserRole ? 'user' : 'admin';

  const adminOnlyPages = ['timetable_upload.html'];
  const currentPath = window.location.pathname.toLowerCase();
  if (portalRole === 'user' && currentPath.includes('attendance_admin.html')) {
    const crAttendancePath = isInSubFolder ? '../user_folder/attendance_Cr.html' : 'user_folder/attendance_Cr.html';
    window.location.replace(crAttendancePath);
    return;
  }
  if (portalRole === 'user' && adminOnlyPages.some((p) => currentPath.includes(p))) {
    const userPanelPath = isInSubFolder ? '../user_folder/user_panel.html' : 'user_folder/user_panel.html';
    window.location.replace(userPanelPath);
    return;
  }

  window.getPortalUserRole = function () {
    return portalRole;
  };

  window.getPortalDivisionScope = function () {
    const email = String(authData.user || '').toLowerCase();
    if (authData.divisionScope === '6F' || email === 'rathorsumit501@gmail.com') {
      return '6F';
    }
    if (authData.divisionScope === '6A' || email === 'tirthsanyaja007@gmail.com') {
      return '6A';
    }
    return 'B';
  };

  window.isClassInPortalScope = function (cls) {
    if (portalRole === 'admin') return true;
    const scope = window.getPortalDivisionScope();
    const c = String(cls || '');
    if (scope === '6F') return c === '6CE-F' || c === '6IT-F' || c === '6AIML/DS-F';
    if (scope === '6A') return c === '6CE-A' || c === '6IT-A';
    return !c.endsWith('-A') && !c.endsWith('-F') && c !== '6AIML/DS-F';
  };

  window.getPortalSessionExpiresAt = function () {
    return expiresAt;
  };

  async function syncGlobalUserHeader() {
    const email = String(authData.user || '').toLowerCase();
    const scope = window.getPortalDivisionScope();
    const role = window.getPortalUserRole();
    const fallbackName = scope === '6F'
      ? 'Sumit Rathor'
      : scope === '6A'
        ? 'Tirth Sanyaja'
        : email.startsWith('mrpatelgaming07')
          ? 'Mr Patel'
          : 'Aryan Patel';
    const fallbackScope = role === 'admin'
      ? 'Admin — All Divisions'
      : scope === '6F'
        ? 'Sem 6 — Division F'
        : scope === '6A'
          ? 'Sem 6 — Division A'
          : 'Division B (Sem 1–8)';

    let savedProfile = null;
    try {
      if (window.crypto && crypto.subtle && email) {
        const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(email));
        const hash = Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
        savedProfile = JSON.parse(localStorage.getItem(`portal_profile_${hash}`) || 'null');
      }
    } catch (e) {
      savedProfile = null;
    }

    const displayName = (savedProfile && savedProfile.fullName) ? savedProfile.fullName : fallbackName;
    const parts = displayName.trim().split(/\s+/).filter(Boolean);
    const initials = parts.length >= 2
      ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
      : displayName.slice(0, 2).toUpperCase();
    const photoUrl = savedProfile && savedProfile.photoDataUrl ? savedProfile.photoDataUrl : '';

    document.querySelectorAll('.user-profile').forEach((box) => {
      const av = box.querySelector('.user-avatar');
      const nm = box.querySelector('.user-name');
      const rl = box.querySelector('.user-role');
      if (av) {
        av.textContent = '';
        if (photoUrl) {
          const img = document.createElement('img');
          img.src = photoUrl;
          img.alt = displayName;
          img.style.width = '100%';
          img.style.height = '100%';
          img.style.objectFit = 'cover';
          img.style.borderRadius = '50%';
          img.style.display = 'block';
          av.appendChild(img);
          av.style.background = 'transparent';
          av.style.overflow = 'hidden';
        } else {
          av.textContent = initials;
        }
      }
      if (nm) nm.textContent = displayName;
      if (rl) rl.textContent = fallbackScope;
    });

    const greetingEl = document.getElementById('greetingHeading');
    if (greetingEl) {
      const hr = new Date().getHours();
      const firstName = parts[0] || 'CR';
      if (hr >= 5 && hr < 12) {
        greetingEl.textContent = `Good morning, ${firstName}! 👋`;
      } else if (hr >= 12 && hr < 17) {
        greetingEl.textContent = `Good afternoon, ${firstName}! ☀️`;
      } else if (hr >= 17 && hr < 21) {
        greetingEl.textContent = `Good evening, ${firstName}! 🌆`;
      } else {
        greetingEl.textContent = `Good night, ${firstName}! 🌙`;
      }
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    syncGlobalUserHeader();
    if (portalRole === 'user') {
      const crHref = window.location.pathname.includes('/user_folder/')
        ? 'attendance_Cr.html'
        : isInSubFolder
          ? '../user_folder/attendance_Cr.html'
          : 'user_folder/attendance_Cr.html';

      document.querySelectorAll('.nav-links a').forEach((link) => {
        const href = (link.getAttribute('href') || '').toLowerCase();
        if (adminOnlyPages.some((p) => href.includes(p))) {
          link.closest('li')?.remove();
        } else if (href.includes('attendance_admin.html')) {
          link.setAttribute('href', crHref);
        }
      });
    }

    document.querySelectorAll('.logout-link').forEach((btn) => {
      btn.setAttribute('href', loginPath);
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        clearPortalSession();
        if (typeof firebase !== 'undefined' && firebase.auth) {
          try { firebase.auth().signOut(); } catch (err) {}
        }
        window.location.replace(loginPath);
      });
    });
  });
})();
