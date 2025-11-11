import i18n from '../../i18n/index.js';
import { GameEngine, loadPeople } from '../../game/engine.js';
import { saveScore } from '../../game/highscore.js';

let gameEngine = null;
let currentQuestion = null;
let waitingForNext = false;

export async function playView() {
  const t = i18n.t.bind(i18n);

  try {
    const people = await loadPeople();

    if (!gameEngine || gameEngine.isGameOver) {
      gameEngine = new GameEngine(people);
    }

    currentQuestion = gameEngine.nextRound();

    if (!currentQuestion) {
      return gameOverView();
    }

    const state = gameEngine.getState();

    return `
      <div class="view">
        <div class="hud">
          <div class="hud-item">
            <span class="hud-label">${t('game.lives')}</span>
            <div class="lives">
              ${Array(3)
                .fill(0)
                .map((_, i) => `<div class="life ${i >= state.lives ? 'lost' : ''}"></div>`)
                .join('')}
            </div>
          </div>
          <div class="hud-item">
            <span class="hud-label">${t('game.score')}</span>
            <span class="hud-value">${state.score}</span>
          </div>
          <div class="hud-item">
            <span class="hud-label">${t('game.round')}</span>
            <span class="hud-value">${state.round}</span>
          </div>
        </div>

        <h2 style="text-align: center;">${t('game.whoIs')}</h2>

        <div class="game-photo-container">
          <img src="${currentQuestion.image}" alt="Employee" class="game-photo" id="game-photo" />
        </div>

        <div class="answer-options" id="answer-options">
          ${currentQuestion.options
            .map(
              (person) => `
            <button class="answer-btn" data-userid="${person.UserID}">
              ${person.Vorname} ${person.Nachname}
            </button>
          `
            )
            .join('')}
        </div>
      </div>
    `;
  } catch (error) {
    return `
      <div class="view">
        <h1>ERROR</h1>
        <p>Failed to load game: ${error.message}</p>
        <button onclick="window.location.hash = '/start'">${t('game.backToMenu')}</button>
      </div>
    `;
  }
}

function gameOverView() {
  const t = i18n.t.bind(i18n);
  const state = gameEngine.getState();

  return `
    <div class="view game-over">
      <h1>${t('game.gameOver')}</h1>
      <div class="final-score">${t('game.finalScore')}: ${state.score}</div>

      <div style="text-align: center; margin: 30px 0;">
        <label for="initials-input" style="display: block; margin-bottom: 15px;">
          ${t('game.enterInitials')}
        </label>
        <input
          type="text"
          id="initials-input"
          maxlength="3"
          style="text-transform: uppercase; text-align: center; margin: 0 auto; display: block;"
          placeholder="ABC"
        />
      </div>

      <div class="button-grid">
        <button class="primary" id="submit-score">${t('game.submit')}</button>
        <button onclick="window.location.hash = '/play'">${t('game.playAgain')}</button>
        <button onclick="window.location.hash = '/start'">${t('game.backToMenu')}</button>
      </div>
    </div>
  `;
}

// Initialize event listeners when view loads
window.addEventListener('viewLoaded', (e) => {
  if (e.detail.route === '/play') {
    initializePlayView();
  }
});

function initializePlayView() {
  const answerButtons = document.querySelectorAll('.answer-btn');

  answerButtons.forEach((btn) => {
    btn.addEventListener('click', handleAnswer);
  });

  const submitBtn = document.getElementById('submit-score');
  if (submitBtn) {
    submitBtn.addEventListener('click', handleSubmitScore);
  }

  const initialsInput = document.getElementById('initials-input');
  if (initialsInput) {
    initialsInput.addEventListener('input', (e) => {
      e.target.value = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
    });

    initialsInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        handleSubmitScore();
      }
    });
  }
}

async function handleAnswer(e) {
  if (waitingForNext) return;

  const button = e.currentTarget;
  const selectedUserID = button.dataset.userid;

  const result = gameEngine.submitAnswer(selectedUserID);

  if (!result.valid) return;

  waitingForNext = true;

  // Visual feedback
  if (result.correct) {
    button.classList.add('correct');
  } else {
    button.classList.add('wrong');

    // Highlight correct answer
    const correctBtn = document.querySelector(`[data-userid="${result.correctPerson.UserID}"]`);
    if (correctBtn) {
      correctBtn.classList.add('correct');
    }
  }

  // Disable all buttons
  document.querySelectorAll('.answer-btn').forEach((btn) => {
    btn.disabled = true;
  });

  // Wait 1.5 seconds then continue
  await new Promise((resolve) => setTimeout(resolve, 1500));

  waitingForNext = false;

  if (result.gameOver) {
    window.location.hash = '/play';
  } else {
    window.location.hash = '/play';
  }
}

function handleSubmitScore() {
  const input = document.getElementById('initials-input');
  const initials = input.value.trim().toUpperCase();

  if (!/^[A-Z0-9]{3}$/.test(initials)) {
    alert('Please enter exactly 3 characters (A-Z, 0-9)');
    return;
  }

  const state = gameEngine.getState();

  const success = saveScore({
    initials: initials,
    score: state.score
  });

  if (success) {
    window.location.hash = '/highscore';
  } else {
    alert('Failed to save score. Please try again.');
  }
}
