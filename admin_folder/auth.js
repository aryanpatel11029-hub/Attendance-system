(function () {
  const isInSubFolder =
    window.location.pathname.includes('/admin_folder/') ||
    window.location.pathname.includes('/user_folder/');
  const loginPath = isInSubFolder ? '../login.html' : 'login.html';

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

  window.getPortalDivisionScope = function () {
    if (authData.divisionScope === '6A' || String(authData.user || '').toLowerCase() === 'tirthsanyaja007@gmail.com') {
      return '6A';
    }
    return 'B';
  };

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.logout-link').forEach((btn) => {
      btn.setAttribute('href', loginPath);
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        sessionStorage.removeItem('portal_auth_user');
        localStorage.removeItem('portal_auth_user');
        window.location.replace(loginPath);
      });
    });
  });
})();
