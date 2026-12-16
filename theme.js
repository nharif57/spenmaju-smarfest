/**
 * =========================================================================
 * LOGIKA TEMA TERANG/GELAP — SPENMAJU SMARTFEST
 * =========================================================================
 * Pilihan tema disimpan di localStorage PERANGKAT MASING-MASING (bukan di
 * Firebase), karena ini preferensi tampilan pribadi, bukan data acara —
 * jadi admin bisa pakai mode terang sementara juri pakai mode gelap, tanpa
 * saling memengaruhi.
 * =========================================================================
 */
(function () {
  const KEY = 'smartfestTheme';

  function resolve(pref) {
    if (pref === 'system') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return pref;
  }

  function apply(pref) {
    document.documentElement.setAttribute('data-theme', resolve(pref));
    localStorage.setItem(KEY, pref);
    document.querySelectorAll('.theme-toggle-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.themeOption === pref);
    });
  }

  function mount(containerId) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML =
      '<div class="theme-toggle-group">' +
      '<button type="button" class="theme-toggle-btn" data-theme-option="dark" title="Mode Gelap" onclick="SmartfestTheme.set(\'dark\')">🌙</button>' +
      '<button type="button" class="theme-toggle-btn" data-theme-option="light" title="Mode Terang" onclick="SmartfestTheme.set(\'light\')">☀️</button>' +
      '<button type="button" class="theme-toggle-btn" data-theme-option="system" title="Ikuti Sistem Perangkat" onclick="SmartfestTheme.set(\'system\')">🖥️</button>' +
      '</div>';
    const saved = localStorage.getItem(KEY) || 'dark';
    el.querySelectorAll('.theme-toggle-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.themeOption === saved));
  }

  window.SmartfestTheme = {
    init: function () {
      const saved = localStorage.getItem(KEY) || 'dark';
      apply(saved);
      if (window.matchMedia) {
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
          if ((localStorage.getItem(KEY) || 'dark') === 'system') apply('system');
        });
      }
    },
    set: apply,
    mount: mount
  };

  window.SmartfestTheme.init();
})();
