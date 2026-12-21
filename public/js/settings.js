(function () {
  const form = document.getElementById('settings-form');
  if (!form) return;
  const status = document.getElementById('settings-status');
  const defaults = { textSize: 'medium', reduceMotion: false, highContrast: false, confirmCart: true };
  let saved;
  try { saved = Object.assign({}, defaults, JSON.parse(localStorage.getItem('pp-settings') || '{}')); }
  catch { saved = Object.assign({}, defaults); }

  function apply(values) {
    for (const [k, v] of Object.entries(values)) {
      const el = form.elements[k];
      if (!el) continue;
      if (el.type === 'checkbox') el.checked = !!v; else el.value = v;
    }
    window.ppApplySettings && window.ppApplySettings(values);
  }
  function read() {
    return {
      textSize: form.elements.textSize.value,
      reduceMotion: form.elements.reduceMotion.checked,
      highContrast: form.elements.highContrast.checked,
      confirmCart: form.elements.confirmCart.checked,
    };
  }
  function save(values) {
    localStorage.setItem('pp-settings', JSON.stringify(values));
    window.ppApplySettings && window.ppApplySettings(values);
    status.textContent = 'Saved';
  }
  apply(saved);
  form.addEventListener('change', () => save(read()));
  document.getElementById('settings-reset').addEventListener('click', () => { apply(defaults); save(defaults); });
})();
