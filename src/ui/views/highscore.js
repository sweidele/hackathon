import i18n from '../../i18n/index.js';
import { loadScores, clearScores, exportScores, importScores } from '../../game/highscore.js';

export function highscoreView() {
  const t = i18n.t.bind(i18n);
  const scores = loadScores();

  const scoresTable =
    scores.length > 0
      ? `
    <table class="highscore-table">
      <thead>
        <tr>
          <th>${t('highscore.rank')}</th>
          <th>${t('highscore.initials')}</th>
          <th>${t('highscore.score')}</th>
          <th>${t('highscore.date')}</th>
        </tr>
      </thead>
      <tbody>
        ${scores
          .slice(0, 10)
          .map(
            (score, index) => `
          <tr class="rank-${index + 1}">
            <td>#${index + 1}</td>
            <td>${score.initials}</td>
            <td>${score.score}</td>
            <td>${new Date(score.date).toLocaleDateString()}</td>
          </tr>
        `
          )
          .join('')}
      </tbody>
    </table>
  `
      : `<p style="text-align: center; margin: 40px 0;">${t('highscore.noScores')}</p>`;

  return `
    <div class="view">
      <h1>${t('highscore.title')}</h1>

      ${scoresTable}

      <div class="button-grid">
        <button onclick="handleExportScores()">${t('highscore.export')}</button>
        <button onclick="handleImportScores()">${t('highscore.import')}</button>
        ${
          scores.length > 0
            ? `<button onclick="handleClearScores()">${t('highscore.clear')}</button>`
            : ''
        }
        <button onclick="window.location.hash = '/start'">${t('highscore.back')}</button>
      </div>

      <input type="file" id="import-file" accept=".json" style="display: none;" />
    </div>
  `;
}

// Global handlers for highscore actions
window.handleExportScores = function () {
  exportScores();
};

window.handleImportScores = function () {
  const fileInput = document.getElementById('import-file');
  if (fileInput) {
    fileInput.click();
  }
};

window.handleClearScores = function () {
  if (confirm('Are you sure you want to clear all highscores? This cannot be undone.')) {
    clearScores();
    window.location.reload();
  }
};

// Initialize event listeners when view loads
window.addEventListener('viewLoaded', (e) => {
  if (e.detail.route === '/highscore') {
    initializeHighscoreView();
  }
});

function initializeHighscoreView() {
  const fileInput = document.getElementById('import-file');
  if (fileInput) {
    fileInput.addEventListener('change', async (e) => {
      const file = e.target.files[0];
      if (file) {
        try {
          const count = await importScores(file);
          alert(`Successfully imported ${count} scores!`);
          window.location.reload();
        } catch (error) {
          alert(`Failed to import scores: ${error.message}`);
        }
      }
    });
  }
}
