(function() {
  const passwordResetPatterns = [
    // Original patterns
    'forgot password',
    'reset password',
    'forgotten password',
    'can\'t sign in',
    'can\'t access',
    'trouble signing in',
    'trouble logging in',
    'recover password',
    'recovery email',
    'reset your password',
    'forgot your password',
    'forgotten your password',
    'need help',
    'having trouble',
    'can\'t remember',
    'lost password',
    'change password',
    'unlock account',

    // Expanded variations
    'password help',
    'password assistance',
    'password recovery',
    'password reset',
    'account recovery',
    'account help',
    'sign in help',
    'sign-in help',
    'signin help',
    'login help',
    'login assistance',
    'log in help',
    'log-in help',

    // Question formats
    'forgot?',
    'forgotten?',
    'can\'t log in?',
    'can\'t login?',
    'can\'t get in?',
    'locked out?',
    'need access?',
    'forgot my password',
    'forgot username',
    'forgot email',
    'forgot your username',
    'forgot my username',
    'forgot your email',

    // Action phrases
    'get new password',
    'request new password',
    'request password',
    'send password',
    'email password',
    'email me my password',
    'send me my password',
    'send reset link',
    'send recovery link',
    'send verification',
    'resend password',
    'resend verification',

    // Account related
    'unlock your account',
    'unlock my account',
    'reactivate account',
    'restore account',
    'restore access',
    'regain access',
    'get back in',
    'get access',
    'access your account',
    'access my account',
    'retrieve account',
    'retrieve password',

    // Security related
    'security help',
    'security assistance',
    'verification help',
    'verify identity',
    'verify account',
    'confirm identity',
    'authentication help',
    'authentication issue',
    '2fa help',
    'two-factor help',
    'two factor help',

    // Informal variations
    'can\'t remember password',
    'don\'t remember password',
    'don\'t know password',
    'don\'t know my password',
    'what\'s my password',
    'what is my password',
    'lost access',
    'lost my password',
    'lost your password',
    'no access',
    'cannot access',
    'cannot sign in',
    'cannot log in',
    'cannot login',
    'unable to sign in',
    'unable to log in',
    'unable to login',
    'unable to access',

    // Link text variations
    'click here to reset',
    'click here to recover',
    'click to reset',
    'click to recover',
    'tap here to reset',
    'tap to reset',
    'press here to reset',

    // Support related
    'contact support',
    'contact us about your password',
    'support for password',
    'help with password',
    'help with account',
    'help with login',
    'help with sign in',
    'help logging in',
    'help signing in',
    'assist with password',
    'assistance with login',

    // Alternative wordings
    'set new password',
    'create new password',
    'make new password',
    'generate new password',
    'new password',
    'update password',
    'modify password',
    'alter password',
    'renew password',
    'refresh password',
    'replace password',

    // Mobile/SMS related
    'text me a code',
    'sms code',
    'sms verification',
    'text verification',
    'send code',
    'send verification code',
    'send otp',
    'send one-time',
    'get code',
    'get verification',

    // Email related
    'email me a link',
    'email reset link',
    'email verification',
    'check your email',
    'sent to email',
    'recovery email',
    'backup email',

    // Specific platforms might use
    'password manager help',
    'credential help',
    'credential recovery',
    'login recovery',
    'signin recovery',
    'account locked',
    'account suspended',
    'account disabled',
    'enable account',
    're-enable account',
    'reenable account'
  ];

  const urlPatterns = [
    // Original patterns
    '/forgot',
    '/reset',
    '/recover',
    '/password-reset',
    '/password_reset',
    '/account-recovery',
    '/forgotpassword',
    '/forgot-password',
    '/resetpassword',

    // Expanded URL patterns
    '/forgot_password',
    '/forgotten',
    '/forgotten-password',
    '/forgotten_password',
    '/lostpassword',
    '/lost-password',
    '/lost_password',
    '/recovery',
    '/account_recovery',
    '/account/recover',
    '/account/reset',
    '/account/forgot',
    '/auth/forgot',
    '/auth/reset',
    '/auth/recover',
    '/authentication/forgot',
    '/login/forgot',
    '/login/reset',
    '/login/recover',
    '/signin/forgot',
    '/signin/reset',
    '/signin/recover',
    '/users/password',
    '/user/password',
    '/password/forgot',
    '/password/reset',
    '/password/recover',
    '/password/new',
    '/passwordreset',
    '/pwd-reset',
    '/pwd_reset',
    '/pwdreset',
    '/pw-reset',
    '/pw_reset',
    '/pwreset',
    '/help/password',
    '/help/login',
    '/help/signin',
    '/help/account',
    '/support/password',
    '/support/account',
    '/unlock',
    '/unlock-account',
    '/unlock_account',
    '/reactivate',
    '/sendpassword',
    '/send-password',
    '/send_password',
    '/newpassword',
    '/new-password',
    '/new_password',
    '/change-password',
    '/change_password',
    '/changepassword',
    '/update-password',
    '/update_password',
    '/updatepassword'
  ];

  function isPasswordResetElement(element) {
    if (!element) return false;

    const elementText = element.textContent.toLowerCase().trim();
    for (const pattern of passwordResetPatterns) {
      if (elementText.includes(pattern)) {
        return true;
      }
    }

    if (element.href) {
      const href = element.href.toLowerCase();
      for (const pattern of urlPatterns) {
        if (href.includes(pattern)) {
          return true;
        }
      }
    }

    const ariaLabel = (element.getAttribute('aria-label') || '').toLowerCase();
    const title = (element.getAttribute('title') || '').toLowerCase();
    for (const pattern of passwordResetPatterns) {
      if (ariaLabel.includes(pattern) || title.includes(pattern)) {
        return true;
      }
    }

    return false;
  }

  function showWarning(event) {
    // Check for override combination: Ctrl+Shift+Click (or Cmd+Shift+Click on Mac)
    if (event.ctrlKey && event.shiftKey || event.metaKey && event.shiftKey) {
      // Allow the click to proceed normally
      console.log('Password Reset Blocker: Override activated - allowing action');
      return;
    }

    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();

    const overlay = document.createElement('div');
    overlay.className = 'password-reset-blocker-overlay';

    const messageBox = document.createElement('div');
    messageBox.className = 'password-reset-blocker-message';
    messageBox.innerHTML = `
      <h2>⚠️ Please Stop</h2>
      <p>Please don't try to reset your password.</p>
      <p><strong>Talk to David instead!</strong></p>
      <p>He will help you with your password.</p>
      <button id="prb-close">OK, I understand</button>
      <p style="font-size: 11px; color: #888; margin-top: 15px;">Emergency override: Ctrl+Shift+Click (or Cmd+Shift+Click)</p>
    `;

    overlay.appendChild(messageBox);
    document.body.appendChild(overlay);

    chrome.storage.local.get(['attempts'], function(result) {
      const attempts = result.attempts || [];
      attempts.push({
        site: window.location.hostname,
        timestamp: new Date().toISOString(),
        elementText: event.target.textContent.trim()
      });
      if (attempts.length > 50) {
        attempts.shift();
      }
      chrome.storage.local.set({ attempts: attempts });
    });

    document.getElementById('prb-close').addEventListener('click', function() {
      overlay.remove();
    });

    overlay.addEventListener('click', function(e) {
      if (e.target === overlay) {
        overlay.remove();
      }
    });

    return false;
  }

  function processElements() {
    const elements = document.querySelectorAll('a, button, input[type="button"], input[type="submit"], [role="button"], [role="link"]');

    elements.forEach(element => {
      if (element.dataset.prbProcessed) return;

      if (isPasswordResetElement(element)) {
        element.dataset.prbProcessed = 'true';
        element.classList.add('password-reset-blocked');
        element.addEventListener('click', showWarning, true);
        element.addEventListener('mousedown', showWarning, true);
        element.addEventListener('touchstart', showWarning, true);

        if (element.tagName === 'BUTTON' || element.tagName === 'INPUT') {
          element.style.opacity = '0.5';
        }
      }
    });
  }

  processElements();

  const observer = new MutationObserver(function(mutations) {
    clearTimeout(window.prbTimeout);
    window.prbTimeout = setTimeout(processElements, 500);
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['href']
  });

  let lastUrl = location.href;
  new MutationObserver(() => {
    const url = location.href;
    if (url !== lastUrl) {
      lastUrl = url;
      setTimeout(processElements, 1000);
    }
  }).observe(document, { subtree: true, childList: true });

})();