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

  document.addEventListener('DOMContentLoaded', () => {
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
