import i18n from '../../i18n/index.js';

export function settingsView() {
  const t = i18n.t.bind(i18n);
  const currentLang = i18n.getCurrentLanguage();
  const settings = loadSettings();

  return `
    <div class="view">
      <h1>${t('settings.title')}</h1>

      <div class="settings-section">
        <h2>${t('settings.language')}</h2>
        <div class="setting-item">
          <label>${t('settings.language')}</label>
          <select id="language-select">
            <option value="de" ${currentLang === 'de' ? 'selected' : ''}>${t('settings.german')}</option>
            <option value="en" ${currentLang === 'en' ? 'selected' : ''}>${t('settings.english')}</option>
          </select>
        </div>
      </div>

      <div class="settings-section">
        <h2>${t('settings.audio')}</h2>
        <div class="setting-item">
          <label>${t('settings.soundEffects')}</label>
          <div class="toggle ${settings.audio ? 'active' : ''}" id="audio-toggle"></div>
        </div>
      </div>

      <div class="settings-section">
        <h2>Accessibility</h2>
        <div class="setting-item">
          <label>${t('settings.highContrast')}</label>
          <div class="toggle ${settings.highContrast ? 'active' : ''}" id="contrast-toggle"></div>
        </div>
        <div class="setting-item">
          <label>${t('settings.reducedMotion')}</label>
          <div class="toggle ${settings.reducedMotion ? 'active' : ''}" id="motion-toggle"></div>
        </div>
      </div>

      <div class="button-grid">
        <button class="primary" id="save-settings">${t('settings.save')}</button>
        <button onclick="window.location.hash = '/start'">${t('settings.back')}</button>
      </div>
    </div>
  `;
}

function loadSettings() {
  try {
    const settings = localStorage.getItem('wtc.settings');
    return settings
      ? JSON.parse(settings)
      : {
          audio: false,
          highContrast: false,
          reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        };
  } catch {
    return {
      audio: false,
      highContrast: false,
      reducedMotion: false
    };
  }
}

function saveSettings(settings) {
  localStorage.setItem('wtc.settings', JSON.stringify(settings));
  applySettings(settings);
}

function applySettings(settings) {
  if (settings.highContrast) {
    document.body.classList.add('high-contrast');
  } else {
    document.body.classList.remove('high-contrast');
  }

  if (settings.reducedMotion) {
    document.body.classList.add('reduced-motion');
  } else {
    document.body.classList.remove('reduced-motion');
  }
}

// Initialize event listeners when view loads
window.addEventListener('viewLoaded', (e) => {
  if (e.detail.route === '/settings') {
    initializeSettingsView();
  }
});

function initializeSettingsView() {
  const settings = loadSettings();

  // Language selector
  const langSelect = document.getElementById('language-select');
  if (langSelect) {
    langSelect.addEventListener('change', (e) => {
      i18n.setLanguage(e.target.value);
    });
  }

  // Toggle switches
  const audioToggle = document.getElementById('audio-toggle');
  const contrastToggle = document.getElementById('contrast-toggle');
  const motionToggle = document.getElementById('motion-toggle');

  if (audioToggle) {
    audioToggle.addEventListener('click', () => {
      settings.audio = !settings.audio;
      audioToggle.classList.toggle('active');
    });
  }

  if (contrastToggle) {
    contrastToggle.addEventListener('click', () => {
      settings.highContrast = !settings.highContrast;
      contrastToggle.classList.toggle('active');
    });
  }

  if (motionToggle) {
    motionToggle.addEventListener('click', () => {
      settings.reducedMotion = !settings.reducedMotion;
      motionToggle.classList.toggle('active');
    });
  }

  // Save button
  const saveBtn = document.getElementById('save-settings');
  if (saveBtn) {
    saveBtn.addEventListener('click', () => {
      saveSettings(settings);
      alert('Settings saved!');
      window.location.hash = '/start';
    });
  }

  // Apply current settings
  applySettings(settings);
}
