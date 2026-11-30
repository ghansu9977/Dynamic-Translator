/**
 * RozgarTools - Universal Theme Controller
 * System Auto Default: Follows user's OS/browser theme by default.
 * Remembers manual choice in localStorage if user toggles.
 */
(function() {
  function getPreferredTheme() {
    try {
      var saved = localStorage.getItem('site-theme');
      if (saved === 'dark' || saved === 'light') return saved;
    } catch (e) {}
    // If no manual preference, automatically match OS / Browser setting
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light'; // Default to clean light mode for daytime/standard users
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    var icons = document.querySelectorAll('#theme-icon, .theme-icon');
    icons.forEach(function(icon) {
      icon.textContent = theme === 'light' ? '🌙' : '☀️';
      icon.setAttribute('aria-label', theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode');
    });
  }

  // 1. Apply immediately to avoid any flash of unstyled theme
  var currentTheme = getPreferredTheme();
  applyTheme(currentTheme);

  // 2. Listen to system theme changes in real-time if user hasn't explicitly set one
  if (window.matchMedia) {
    try {
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function(e) {
        var saved = null;
        try { saved = localStorage.getItem('site-theme'); } catch (err) {}
        if (!saved) {
          applyTheme(e.matches ? 'dark' : 'light');
        }
      });
    } catch (e) {}
  }

  // 3. Bind toggle button(s) when DOM is ready
  document.addEventListener('DOMContentLoaded', function() {
    applyTheme(getPreferredTheme());

    var toggleBtns = document.querySelectorAll('#theme-toggle, #theme-toggle-btn, .theme-toggle-btn');
    toggleBtns.forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        e.preventDefault();
        var current = document.documentElement.getAttribute('data-theme') || 'light';
        var next = current === 'dark' ? 'light' : 'dark';
        try { localStorage.setItem('site-theme', next); } catch (err) {}
        applyTheme(next);
        if (typeof showToast === 'function') {
          showToast(next === 'dark' ? '🌙 Dark Mode Activated' : '☀️ Light Mode Activated');
        }
      });
    });
  });
})();
