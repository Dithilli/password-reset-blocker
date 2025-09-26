(function() {
  const passwordResetPatterns = [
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
    'unlock account'
  ];

  const urlPatterns = [
    '/forgot',
    '/reset',
    '/recover',
    '/password-reset',
    '/password_reset',
    '/account-recovery',
    '/forgotpassword',
    '/forgot-password',
    '/resetpassword'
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