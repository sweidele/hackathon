// Main entry point for Who the AXA are you?
import Router from './router.js';
import i18n from './i18n/index.js';
import { startView } from './ui/views/start.js';
import { playView } from './ui/views/play.js';
import { highscoreView } from './ui/views/highscore.js';
import { creditsView } from './ui/views/credits.js';
import { settingsView } from './ui/views/settings.js';

// Initialize i18n
const currentLang = i18n.getCurrentLanguage();
document.documentElement.lang = currentLang;

// Initialize router
const router = new Router();

// Register routes
router.register('/start', startView);
router.register('/play', playView);
router.register('/highscore', highscoreView);
router.register('/credits', creditsView);
router.register('/settings', settingsView);

// Register service worker if supported
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/sw.js')
      .then((registration) => {
        console.log('ServiceWorker registered:', registration.scope);
      })
      .catch((error) => {
        console.log('ServiceWorker registration failed:', error);
      });
  });
}

console.log('🎮 Who the AXA are you? - Game initialized!');
