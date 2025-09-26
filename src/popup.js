document.addEventListener('DOMContentLoaded', function() {
  function loadAttempts() {
    chrome.storage.local.get(['attempts'], function(result) {
      const attempts = result.attempts || [];
      const listElement = document.getElementById('attemptsList');

      if (attempts.length === 0) {
        listElement.innerHTML = '<div class="empty">No attempts recorded yet</div>';
      } else {
        const recentAttempts = attempts.slice(-5).reverse();
        listElement.innerHTML = recentAttempts.map(attempt => {
          const date = new Date(attempt.timestamp);
          const timeString = date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
          return `
            <div class="attempt-item">
              <strong>${attempt.site}</strong><br>
              ${timeString}<br>
              "${attempt.elementText.substring(0, 30)}..."
            </div>
          `;
        }).join('');
      }
    });
  }

  document.getElementById('clearAttempts').addEventListener('click', function() {
    chrome.storage.local.set({ attempts: [] }, function() {
      loadAttempts();
    });
  });

  loadAttempts();
});