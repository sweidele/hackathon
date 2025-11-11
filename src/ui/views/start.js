import i18n from '../../i18n/index.js';

export function startView() {
  const t = i18n.t.bind(i18n);

  return `
    <div class="view">
      <h1>${t('start.title')}</h1>
      <p style="text-align: center; margin-bottom: 40px;">${t('start.subtitle')}</p>

      <div class="button-grid">
        <button class="primary" onclick="window.location.hash = '/play'">${t('start.play')}</button>
        <button onclick="window.location.hash = '/highscore'">${t('start.highscore')}</button>
        <button onclick="window.location.hash = '/credits'">${t('start.credits')}</button>
        <button onclick="window.location.hash = '/settings'">${t('start.settings')}</button>
      </div>
    </div>
  `;
}
