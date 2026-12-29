// Dark mode, shared by every page. Load in <head> so the page never flashes white.
(function () {
  var KEY = 'darkMode';
  var root = document.documentElement;

  function saved() {
    try { return localStorage.getItem(KEY) === 'true'; } catch (e) { return false; }
  }
  root.classList.toggle('dark', saved());

  // Keep pages reached with Back/Forward, and other open tabs, in step.
  window.addEventListener('pageshow', function () { root.classList.toggle('dark', saved()); });
  window.addEventListener('storage', function () { root.classList.toggle('dark', saved()); });

  document.addEventListener('DOMContentLoaded', function () {
    var menuButton = document.getElementById('navToggle');
    if (!menuButton) return;
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'dark-mode-toggle';
    button.id = 'darkModeToggle';
    button.title = 'Toggle dark mode';
    button.setAttribute('aria-label', 'Toggle dark mode');
    button.innerHTML = '<span class="dm-icon dm-icon-light">🌙</span><span class="dm-icon dm-icon-dark">☀️</span><span class="dm-label">Dark Mode</span>';
    button.addEventListener('click', function () {
      var on = root.classList.toggle('dark');
      try { localStorage.setItem(KEY, on); } catch (e) {}
    });
    var wrap = document.createElement('div');
    wrap.className = 'header-right';
    menuButton.parentNode.insertBefore(wrap, menuButton);
    wrap.appendChild(button);
    wrap.appendChild(menuButton);
  });
})();
