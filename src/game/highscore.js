// Highscore management
const STORAGE_KEY = 'wtc.highscores';

export function makeInitials(person, taken = new Set()) {
  const { Vorname = '', Nachname = '', UserID = '' } = person;

  // Try first letter of first name + first two of last name
  let initials = (Vorname[0] || '') + (Nachname.slice(0, 2) || '');
  initials = initials.toUpperCase();

  if (initials.length === 3 && !taken.has(initials)) {
    return initials;
  }

  // Try first three letters of last name
  initials = Nachname.slice(0, 3).toUpperCase();
  if (initials.length === 3 && !taken.has(initials)) {
    return initials;
  }

  // Try last three characters of UserID
  initials = UserID.slice(-3).toUpperCase();
  if (initials.length === 3 && !taken.has(initials)) {
    return initials;
  }

  // Generate random
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  do {
    initials = Array(3)
      .fill(0)
      .map(() => chars[Math.floor(Math.random() * chars.length)])
      .join('');
  } while (taken.has(initials));

  return initials;
}

export function saveScore(scoreObj) {
  try {
    const scores = loadScores();

    // Validate initials
    if (!/^[A-Z0-9]{3}$/.test(scoreObj.initials)) {
      throw new Error('Invalid initials format');
    }

    const newScore = {
      initials: scoreObj.initials.toUpperCase(),
      score: parseInt(scoreObj.score, 10) || 0,
      date: new Date().toISOString(),
      timestamp: Date.now()
    };

    scores.push(newScore);

    // Sort by score (desc), then by timestamp (asc)
    scores.sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return a.timestamp - b.timestamp;
    });

    // Keep top 50
    const topScores = scores.slice(0, 50);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(topScores));
    return true;
  } catch (error) {
    console.error('Failed to save score:', error);
    return false;
  }
}

export function loadScores() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Failed to load scores:', error);
    return [];
  }
}

export function clearScores() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch (error) {
    console.error('Failed to clear scores:', error);
    return false;
  }
}

export function exportScores() {
  const scores = loadScores();
  const data = JSON.stringify(scores, null, 2);
  const blob = new Blob([data], { type: 'application/json' });
  const url = URL.createObjectURL(blob);

  const a = document.createElement('a');
  a.href = url;
  a.download = `wtc-highscores-${Date.now()}.json`;
  a.click();

  URL.revokeObjectURL(url);
}

export function importScores(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const imported = JSON.parse(e.target.result);

        if (!Array.isArray(imported)) {
          throw new Error('Invalid format');
        }

        const existing = loadScores();
        const merged = [...existing, ...imported];

        // Sort and deduplicate
        merged.sort((a, b) => {
          if (b.score !== a.score) return b.score - a.score;
          return a.timestamp - b.timestamp;
        });

        const unique = merged.filter(
          (score, index, self) =>
            index ===
            self.findIndex(
              (s) => s.initials === score.initials && s.timestamp === score.timestamp
            )
        );

        localStorage.setItem(STORAGE_KEY, JSON.stringify(unique.slice(0, 50)));
        resolve(unique.length);
      } catch (error) {
        reject(error);
      }
    };

    reader.onerror = () => reject(new Error('File read error'));
    reader.readAsText(file);
  });
}
