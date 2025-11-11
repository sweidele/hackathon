import i18n from '../../i18n/index.js';

export function creditsView() {
  const t = i18n.t.bind(i18n);

  return `
    <div class="view">
      <h1>${t('credits.title')}</h1>

      <div class="settings-section">
        <h2>${t('credits.team')}</h2>
        <p>${t('credits.teamMembers')}</p>
      </div>

      <div class="settings-section">
        <h2>${t('credits.rules')}</h2>
        <p>${t('credits.rulesText')}</p>
      </div>

      <div class="settings-section">
        <h2>${t('credits.privacy')}</h2>
        <p>${t('credits.privacyText')}</p>
      </div>

      <div class="settings-section">
        <h2>${t('credits.licenses')}</h2>
        <p>${t('credits.licensesText')}</p>
      </div>

      <div class="button-grid">
        <button onclick="window.location.hash = '/start'">${t('credits.back')}</button>
      </div>
    </div>
  `;
}
