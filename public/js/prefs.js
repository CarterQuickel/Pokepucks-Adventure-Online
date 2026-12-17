(function () {
  window.ppApplySettings = function (s) {
    const root = document.documentElement;
    root.dataset.textSize = s.textSize || 'medium';
    root.classList.toggle('reduce-motion', !!s.reduceMotion);
    root.classList.toggle('high-contrast', !!s.highContrast);
  };
  try { window.ppApplySettings(JSON.parse(localStorage.getItem('pp-settings') || '{}')); } catch {}
})();
