const EXPECTED_USER_ID = 'cr_aryan_2026';
const EXPECTED_PW_HASH = '5b19619429901b2ef58308f596c54de98c2c16cb21335c7ea57cc97a5cf18512';

async function sha256Hex(text) {
  const data = new TextEncoder().encode(text);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

document.addEventListener('DOMContentLoaded', () => {
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // If already logged in, go to Dashboard
  if (sessionStorage.getItem('portal_auth_user') || localStorage.getItem('portal_auth_user')) {
    window.location.replace('index.html');
    return;
  }

  const togglePwBtn = document.getElementById('togglePwBtn');
  const passwordInput = document.getElementById('password');
  if (togglePwBtn && passwordInput) {
    togglePwBtn.addEventListener('click', () => {
      const isPassword = passwordInput.type === 'password';
      passwordInput.type = isPassword ? 'text' : 'password';
    });
  }

  const loginForm = document.getElementById('loginForm');
  const errorEl = document.getElementById('loginError');

  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (errorEl) errorEl.style.display = 'none';

      const userId = document.getElementById('userId').value.trim();
      const password = passwordInput.value;
      const remember = document.getElementById('rememberMe')?.checked;

      const enteredHash = await sha256Hex(password);
      if (userId === EXPECTED_USER_ID && enteredHash === EXPECTED_PW_HASH) {
        const sessionPayload = JSON.stringify({ user: userId, loggedInAt: Date.now() });
        sessionStorage.setItem('portal_auth_user', sessionPayload);
        if (remember) {
          localStorage.setItem('portal_auth_user', sessionPayload);
        } else {
          localStorage.removeItem('portal_auth_user');
        }
        window.location.replace('index.html');
      } else {
        if (errorEl) {
          errorEl.textContent = 'Invalid User ID or Password. Please try again.';
          errorEl.style.display = 'block';
        }
      }
    });
  }
});
