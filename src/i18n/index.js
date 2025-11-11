import de from './de.js';
import en from './en.js';

const translations = { de, en };

class I18n {
  constructor() {
    this.currentLang = this.loadLanguage();
  }

  loadLanguage() {
    const saved = localStorage.getItem('wtc.language');
    return saved || 'de';
  }

  setLanguage(lang) {
    if (translations[lang]) {
      this.currentLang = lang;
      localStorage.setItem('wtc.language', lang);
      document.documentElement.lang = lang;
      return true;
    }
    return false;
  }

  t(key) {
    const keys = key.split('.');
    let value = translations[this.currentLang];

    for (const k of keys) {
      if (value && typeof value === 'object') {
        value = value[k];
      } else {
        return key;
      }
    }

    return value || key;
  }

  getCurrentLanguage() {
    return this.currentLang;
  }
}

export default new I18n();
