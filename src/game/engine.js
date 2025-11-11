// Game engine for Who the AXA are you?
const INITIAL_LIVES = 3;
const POINTS_PER_CORRECT = 100;

export class GameEngine {
  constructor(people) {
    this.people = people;
    this.reset();
  }

  reset() {
    this.lives = INITIAL_LIVES;
    this.score = 0;
    this.round = 0;
    this.usedPeople = new Set();
    this.isGameOver = false;
    this.currentQuestion = null;
  }

  canContinue() {
    return this.lives > 0 && this.usedPeople.size < this.people.length;
  }

  nextRound() {
    if (!this.canContinue()) {
      this.isGameOver = true;
      return null;
    }

    this.round++;
    this.currentQuestion = this.generateQuestion();
    return this.currentQuestion;
  }

  generateQuestion() {
    // Get unused people
    const available = this.people.filter(
      (p) => !this.usedPeople.has(p.UserID)
    );

    if (available.length === 0) {
      return null;
    }

    // Select random person as correct answer
    const correctPerson = available[Math.floor(Math.random() * available.length)];
    this.usedPeople.add(correctPerson.UserID);

    // Select 3 random distractors from all people (excluding correct)
    const otherPeople = this.people.filter((p) => p.UserID !== correctPerson.UserID);
    const distractors = this.shuffleArray(otherPeople).slice(0, 3);

    // Combine and shuffle all options
    const options = this.shuffleArray([correctPerson, ...distractors]);

    return {
      person: correctPerson,
      options: options,
      image: correctPerson.Image
    };
  }

  submitAnswer(selectedUserID) {
    if (!this.currentQuestion || this.isGameOver) {
      return { valid: false };
    }

    const isCorrect = selectedUserID === this.currentQuestion.person.UserID;

    if (isCorrect) {
      this.score += POINTS_PER_CORRECT;
    } else {
      this.lives--;
      if (this.lives <= 0) {
        this.isGameOver = true;
      }
    }

    return {
      valid: true,
      correct: isCorrect,
      correctPerson: this.currentQuestion.person,
      lives: this.lives,
      score: this.score,
      gameOver: this.isGameOver
    };
  }

  shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }

  getState() {
    return {
      lives: this.lives,
      score: this.score,
      round: this.round,
      isGameOver: this.isGameOver,
      totalPeople: this.people.length,
      remainingPeople: this.people.length - this.usedPeople.size
    };
  }
}

export async function loadPeople() {
  try {
    const response = await fetch('data/employees.json');
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data.people || [];
  } catch (error) {
    console.error('Failed to load people:', error);
    throw error;
  }
}
