(function () {
  const isInAdminFolder = window.location.pathname.includes('/admin_folder/');
  const loginPath = isInAdminFolder ? '../login.html' : 'login.html';

  const authSession = sessionStorage.getItem('portal_auth_user') || localStorage.getItem('portal_auth_user');
  if (!authSession) {
    window.location.replace(loginPath);
    return;
  }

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
