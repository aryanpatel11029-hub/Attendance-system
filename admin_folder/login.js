const DEFAULT_PW_HASH = '5b19619429901b2ef58308f596c54de98c2c16cb21335c7ea57cc97a5cf18512';
const EXPECTED_EMAIL_HASH = '0b086f42786fb49fac73a993c4898464e40cd435af8ec31263e8ebe57888c1a6';

// Optional: Configure EmailJS (free at emailjs.com) to send real OTP emails from GitHub Pages
const EMAILJS_CONFIG = {
  serviceId: 'service_aqj082y',
  templateId: 'template_01xo3cc',
  publicKey: 'CbRq-uVL7aMfsPjQQ'
};

let activeResetOtp = null;
let activeResetExpiry = 0;

function getExpectedPasswordHash() {
  return localStorage.getItem('portal_pw_hash_override') || DEFAULT_PW_HASH;
}

async function sha256Hex(text) {
  const data = new TextEncoder().encode(text);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function generateSixDigitOtp() {
  const arr = new Uint32Array(1);
  crypto.getRandomValues(arr);
  return String(100000 + (arr[0] % 900000));
}

document.addEventListener('DOMContentLoaded', () => {
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  if (sessionStorage.getItem('portal_auth_user') || localStorage.getItem('portal_auth_user')) {
    window.location.replace('index.html');
    return;
  }

  const togglePwBtn = document.getElementById('togglePwBtn');
  const passwordInput = document.getElementById('password');
  if (togglePwBtn && passwordInput) {
    togglePwBtn.addEventListener('click', () => {
      passwordInput.type = passwordInput.type === 'password' ? 'text' : 'password';
    });
  }

  const loginForm = document.getElementById('loginForm');
  const forgotPipeline = document.getElementById('forgotPipeline');
  const errorEl = document.getElementById('loginError');
  const successEl = document.getElementById('loginSuccess');

  const step1Form = document.getElementById('forgotStep1Form');
  const step2Form = document.getElementById('forgotStep2Form');
  const step3Form = document.getElementById('forgotStep3Form');
  const pill1 = document.getElementById('stepPill1');
  const pill2 = document.getElementById('stepPill2');
  const pill3 = document.getElementById('stepPill3');

  function showError(msg) {
    if (successEl) successEl.style.display = 'none';
    if (errorEl) {
      errorEl.textContent = msg;
      errorEl.style.display = 'block';
    }
  }

  function showSuccess(msg) {
    if (errorEl) errorEl.style.display = 'none';
    if (successEl) {
      successEl.textContent = msg;
      successEl.style.display = 'block';
    }
  }

  function clearAlerts() {
    if (errorEl) errorEl.style.display = 'none';
    if (successEl) successEl.style.display = 'none';
  }

  function setPipelineStep(step) {
    step1Form.style.display = step === 1 ? 'flex' : 'none';
    step2Form.style.display = step === 2 ? 'flex' : 'none';
    step3Form.style.display = step === 3 ? 'flex' : 'none';
    pill1.className = `step-pill ${step === 1 ? 'active' : 'done'}`;
    pill2.className = `step-pill ${step === 2 ? 'active' : step > 2 ? 'done' : ''}`;
    pill3.className = `step-pill ${step === 3 ? 'active' : ''}`;
  }

  const forgotBtn = document.getElementById('forgotPwBtn');
  if (forgotBtn) {
    forgotBtn.addEventListener('click', () => {
      clearAlerts();
      loginForm.style.display = 'none';
      forgotPipeline.style.display = 'block';
      setPipelineStep(1);
    });
  }

  const backBtn = document.getElementById('backToLoginBtn');
  if (backBtn) {
    backBtn.addEventListener('click', () => {
      clearAlerts();
      forgotPipeline.style.display = 'none';
      loginForm.style.display = 'flex';
    });
  }

  // Sign In submit
  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearAlerts();

      const email = document.getElementById('userEmail').value.trim().toLowerCase();
      const password = passwordInput.value;
      const remember = document.getElementById('rememberMe')?.checked;

      const [emailHash, enteredHash] = await Promise.all([sha256Hex(email), sha256Hex(password)]);
      if (emailHash === EXPECTED_EMAIL_HASH && enteredHash === getExpectedPasswordHash()) {
        const sessionPayload = JSON.stringify({ user: email, loggedInAt: Date.now() });
        sessionStorage.setItem('portal_auth_user', sessionPayload);
        if (remember) {
          localStorage.setItem('portal_auth_user', sessionPayload);
        } else {
          localStorage.removeItem('portal_auth_user');
        }
        window.location.replace('index.html');
      } else {
        showError('Invalid Email ID or Password. Please try again.');
      }
    });
  }

  // Step 1: Verify Email ID
  if (step1Form) {
    step1Form.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearAlerts();
      const email = document.getElementById('resetEmail').value.trim().toLowerCase();
      const emailHash = await sha256Hex(email);

      if (emailHash === EXPECTED_EMAIL_HASH) {
        activeResetOtp = generateSixDigitOtp();
        activeResetExpiry = Date.now() + 5 * 60 * 1000;
        const otpNotice = document.getElementById('otpNotice');

        // 1) Try EmailJS (for static GitHub Pages) if configured
        let sentViaMail = false;
        let mailErrorDetail = '';
        if (EMAILJS_CONFIG.serviceId && EMAILJS_CONFIG.templateId && EMAILJS_CONFIG.publicKey) {
          try {
            const ejRes = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                service_id: EMAILJS_CONFIG.serviceId,
                template_id: EMAILJS_CONFIG.templateId,
                user_id: EMAILJS_CONFIG.publicKey,
                template_params: {
                  email: email,
                  to_email: email,
                  passcode: activeResetOtp,
                  otp_code: activeResetOtp,
                  time: new Date(activeResetExpiry).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                }
              })
            });
            if (ejRes.ok) {
              sentViaMail = true;
            } else {
              const errBody = await ejRes.text();
              mailErrorDetail = `EmailJS (${ejRes.status}): ${errBody}`;
            }
          } catch (err) {
            sentViaMail = false;
            mailErrorDetail = `EmailJS network error: ${err.message}`;
          }
        }

        // 2) Otherwise try backend PHP mailer (Laragon / PHP server)
        if (!sentViaMail) {
          try {
            const res = await fetch('mailer/send_otp.php', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ email, otp: activeResetOtp })
            });
            if (res.ok) {
              const data = await res.json();
              if (data && data.success) sentViaMail = true;
            }
          } catch (err) {
            sentViaMail = false;
          }
        }

        if (sentViaMail) {
          if (otpNotice) {
            otpNotice.textContent = `6-digit OTP sent to ${email}. Check your inbox (valid for 5 mins).`;
          }
          setPipelineStep(2);
        } else {
          activeResetOtp = null;
          activeResetExpiry = 0;
          showError(
            mailErrorDetail ||
              'Could not send OTP email. Run on a PHP server with mailer/send_otp.php (.env) or configure EmailJS.'
          );
        }
      } else {
        showError('Invalid Email ID.');
      }
    });
  }

  // Step 2: Verify 6-digit OTP
  if (step2Form) {
    step2Form.addEventListener('submit', (e) => {
      e.preventDefault();
      clearAlerts();
      const enteredOtp = document.getElementById('otpInput').value.trim();
      if (!activeResetOtp || Date.now() > activeResetExpiry) {
        showError('Verification code expired. Please restart password reset.');
        setPipelineStep(1);
        return;
      }
      if (enteredOtp === activeResetOtp) {
        activeResetOtp = null;
        setPipelineStep(3);
      } else {
        showError('Incorrect 6-digit verification code.');
      }
    });
  }

  // Step 3: Save New Password (hashed with SHA-256)
  if (step3Form) {
    step3Form.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearAlerts();
      const newPw = document.getElementById('newPassword').value;
      const confirmPw = document.getElementById('confirmPassword').value;

      if (newPw.length < 8) {
        showError('Password must be at least 8 characters long.');
        return;
      }
      if (newPw !== confirmPw) {
        showError('Passwords do not match.');
        return;
      }

      const newHash = await sha256Hex(newPw);
      localStorage.setItem('portal_pw_hash_override', newHash);
      sessionStorage.removeItem('portal_auth_user');
      localStorage.removeItem('portal_auth_user');

      step1Form.reset();
      step2Form.reset();
      step3Form.reset();
      forgotPipeline.style.display = 'none';
      loginForm.style.display = 'flex';
      showSuccess('Password updated successfully! Sign in with your new password.');
    });
  }
});
