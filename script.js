// ============================================================
// CLAPPERBOARD
// ============================================================
const clapperboard = document.getElementById('clapperboard');
const tapHint = document.getElementById('tapHint');
let hasClappedOnce = false;

const flash = document.createElement('div');
flash.className = 'action-flash';
flash.setAttribute('aria-hidden', 'true');
flash.textContent = 'ACTION';
document.body.appendChild(flash);

function clap() {
  const isClapped = clapperboard.classList.toggle('clapped');
  clapperboard.setAttribute('aria-pressed', String(isClapped));

  if (isClapped && !hasClappedOnce) {
    hasClappedOnce = true;
    tapHint.textContent = 'and… action.';

    flash.classList.remove('show');
    // force reflow so the animation can restart
    void flash.offsetWidth;
    flash.classList.add('show');

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scrollDelay = prefersReducedMotion ? 0 : 500;
    setTimeout(() => {
      document.getElementById('act1').scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }, scrollDelay);
  }
}

clapperboard.addEventListener('click', clap);
clapperboard.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    clap();
  }
});

// ============================================================
// SCROLL REVEAL
// ============================================================
const revealTargets = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );
  revealTargets.forEach((el) => observer.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add('visible'));
}

// ============================================================
// NOLAN TRIVIA QUIZ
// ============================================================
const questions = [
  {
    q: 'Which Nolan film unfolds in reverse chronological order?',
    options: ['Memento', 'Inception', 'Dunkirk', 'Tenet'],
    answer: 0,
  },
  {
    q: 'The rotating hallway fight, shot practically in a spinning set, is from which film?',
    options: ['The Matrix', 'Inception', 'Doctor Strange', 'Tenet'],
    answer: 1,
  },
  {
    q: 'Dunkirk interweaves three timelines on land, sea, and where?',
    options: ['Underground', 'Air', 'Radio waves', 'The channel tunnel'],
    answer: 1,
  },
  {
    q: 'Nolan\'s 2023 biopic about the physicist behind the atomic bomb is called:',
    options: ['Trinity', 'Manhattan', 'Oppenheimer', 'Los Alamos'],
    answer: 2,
  },
  {
    q: 'In Tenet, the term for running an object backward through time is:',
    options: ['Reversion', 'Inversion', 'Rotation', 'Recursion'],
    answer: 1,
  },
];

const quizEl = document.getElementById('quiz');
let currentQuestion = 0;
let score = 0;

function renderQuestion() {
  const item = questions[currentQuestion];
  quizEl.innerHTML = `
    <p class="quiz-progress">Question ${currentQuestion + 1} of ${questions.length}</p>
    <p class="quiz-question">${item.q}</p>
    <div class="quiz-options" id="quizOptions"></div>
  `;

  const optionsEl = document.getElementById('quizOptions');
  item.options.forEach((optionText, index) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option';
    btn.type = 'button';
    btn.textContent = optionText;
    btn.addEventListener('click', () => selectAnswer(index));
    optionsEl.appendChild(btn);
  });
}

function selectAnswer(selectedIndex) {
  const item = questions[currentQuestion];
  const buttons = quizEl.querySelectorAll('.quiz-option');

  buttons.forEach((btn, index) => {
    btn.disabled = true;
    if (index === item.answer) btn.classList.add('correct');
    else if (index === selectedIndex) btn.classList.add('incorrect');
  });

  if (selectedIndex === item.answer) score += 1;

  const nextBtn = document.createElement('button');
  nextBtn.className = 'quiz-next';
  nextBtn.type = 'button';
  nextBtn.textContent = currentQuestion < questions.length - 1 ? 'Next question' : 'See results';
  nextBtn.addEventListener('click', () => {
    currentQuestion += 1;
    if (currentQuestion < questions.length) {
      renderQuestion();
    } else {
      renderResults();
    }
  });
  quizEl.appendChild(nextBtn);
}

function resultMessage() {
  if (score === questions.length) {
    return 'Perfect score. Somewhere, Youssef is quietly proud of you.';
  }
  if (score >= questions.length - 1) {
    return "Almost perfect — you've clearly sat through the marathon rewatch.";
  }
  if (score >= Math.ceil(questions.length / 2)) {
    return "Solid. You've seen the big ones, maybe skipped the deep cuts.";
  }
  return 'Time to let Youssef run the next movie night.';
}

function renderResults() {
  quizEl.innerHTML = `
    <p class="quiz-progress">Results</p>
    <p class="quiz-result-score">${score} / ${questions.length}</p>
    <p class="quiz-result-msg">${resultMessage()}</p>
    <button class="quiz-restart" type="button" id="quizRestart">Try again</button>
  `;
  document.getElementById('quizRestart').addEventListener('click', () => {
    currentQuestion = 0;
    score = 0;
    renderQuestion();
  });
}

renderQuestion();
