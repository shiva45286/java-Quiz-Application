// =========================================
// Java Quiz App — Main Application Logic
// =========================================

'use strict';

// ---- State Management ----
const state = {
  currentCategory: null,
  currentQuestionIndex: 0,
  selectedAnswer: null,
  score: 0,
  correctCount: 0,
  wrongCount: 0,
  answered: false,
  timerInterval: null,
  timeLeft: 30,
  totalTime: 0,
  sessionStartTime: null,
  categoryProgress: {},    // { categoryId: { score, total, completed } }
  leaderboard: [],
  playerName: null,
};

// ---- Constants ----
const QUESTION_TIME = 30; // seconds per question
const STORAGE_KEY = 'javaQuizData';

// ---- DOM Refs ----
const $overlay = document.getElementById('quizOverlay');
const $modal = document.getElementById('quizModal');
const $categoryGrid = document.getElementById('categoryGrid');
const $leaderboardBody = document.getElementById('leaderboardBody');
const $headerScore = document.getElementById('headerScore');
const $headerStreak = document.getElementById('headerStreak');

// ---- Init ----
document.addEventListener('DOMContentLoaded', () => {
  loadData();
  renderCategories();
  renderLeaderboard();
  bindEvents();
  updateHeaderStats();
});

// ---- Data Persistence ----
function loadData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      state.categoryProgress = parsed.categoryProgress || {};
      state.leaderboard = parsed.leaderboard || [];
      state.playerName = parsed.playerName || null;
    }
  } catch (e) {
    console.warn('Failed to load saved data', e);
  }
}

function saveData() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      categoryProgress: state.categoryProgress,
      leaderboard: state.leaderboard,
      playerName: state.playerName,
    }));
  } catch (e) {
    console.warn('Failed to save data', e);
  }
}

// ---- Category Rendering ----
function renderCategories() {
  $categoryGrid.innerHTML = quizData.categories.map(cat => {
    const progress = state.categoryProgress[cat.id];
    const completed = progress ? progress.total : 0;
    const total = cat.questions.length;
    const pct = completed ? Math.round((progress.score / total) * 100) : 0;
    const isDone = progress && progress.completed;

    return `
      <div class="category-card" 
           style="--cat-color: ${cat.color}; --cat-color-soft: ${hexToRgba(cat.color, 0.12)};"
           onclick="startQuiz('${cat.id}')"
           role="button"
           tabindex="0"
           onkeydown="if(event.key==='Enter') startQuiz('${cat.id}')">
        <div class="card-top">
          <div class="card-icon">${cat.icon}</div>
          <span class="card-badge">${total} Q's</span>
        </div>
        <div class="card-title">${cat.name}</div>
        <div class="card-desc">${cat.description}</div>
        <div class="card-footer">
          <div class="card-progress-wrap">
            <div class="card-progress-label">
              <span>${isDone ? '✓ Completed' : (completed ? `${completed}/${total} done` : 'Not started')}</span>
              <span>${isDone ? pct + '%' : ''}</span>
            </div>
            <div class="progress-bar">
              <div class="progress-fill" style="width: ${isDone ? pct : 0}%; background: ${cat.color};"></div>
            </div>
          </div>
          <button class="card-start-btn" 
                  style="background: ${hexToRgba(cat.color, 0.12)}; border-color: ${cat.color}; color: ${cat.color};"
                  onclick="event.stopPropagation(); startQuiz('${cat.id}')">
            ${isDone ? 'Retry' : (completed ? 'Continue' : 'Start')} →
          </button>
        </div>
      </div>
    `;
  }).join('');
}

// ---- Start Quiz ----
function startQuiz(categoryId) {
  const cat = quizData.categories.find(c => c.id === categoryId);
  if (!cat) return;

  // Ask for player name if not set
  if (!state.playerName) {
    const name = prompt('Enter your name for the leaderboard:', 'Player');
    state.playerName = name ? name.trim().substring(0, 20) : 'Anonymous';
    saveData();
  }

  state.currentCategory = cat;
  state.currentQuestionIndex = 0;
  state.score = 0;
  state.correctCount = 0;
  state.wrongCount = 0;
  state.totalTime = 0;
  state.sessionStartTime = Date.now();

  openModal();
  renderQuestion();
}

// ---- Modal Control ----
function openModal() {
  $overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  $overlay.classList.remove('active');
  document.body.style.overflow = '';
  clearTimer();
  state.currentCategory = null;
}

function bindEvents() {
  $overlay.addEventListener('click', (e) => {
    if (e.target === $overlay) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
    if (!state.answered && state.currentCategory) {
      const keyMap = { '1': 0, '2': 1, '3': 2, '4': 3 };
      if (keyMap[e.key] !== undefined) selectAnswer(keyMap[e.key]);
    }
    if (e.key === 'Enter' && state.answered) nextQuestion();
  });
}

// ---- Question Rendering ----
function renderQuestion() {
  const cat = state.currentCategory;
  const q = cat.questions[state.currentQuestionIndex];
  const total = cat.questions.length;
  const idx = state.currentQuestionIndex;
  const pct = Math.round((idx / total) * 100);

  state.answered = false;
  state.selectedAnswer = null;

  $modal.innerHTML = `
    <div class="quiz-header">
      <div class="quiz-header-top">
        <div class="quiz-category-label">
          <span class="quiz-category-icon">${cat.icon}</span>
          ${cat.name}
        </div>
        <button class="quiz-close" onclick="closeModal()" title="Close (Esc)">✕</button>
      </div>
      <div class="quiz-progress-info">
        <span class="quiz-progress-text">Question <strong>${idx + 1}</strong> of <strong>${total}</strong></span>
        <div class="quiz-timer" id="quizTimer">⏱ <span id="timerCount">${QUESTION_TIME}</span>s</div>
      </div>
      <div class="quiz-progress-bar">
        <div class="quiz-progress-fill" style="width: ${pct}%; background: ${cat.color};"></div>
      </div>
    </div>

    <div class="quiz-body">
      <div class="question-difficulty ${q.difficulty}">${q.difficulty}</div>
      <div class="question-text">${idx + 1}. ${q.question}</div>

      <div class="options-list" id="optionsList">
        ${q.options.map((opt, i) => `
          <button class="option-btn" 
                  onclick="selectAnswer(${i})"
                  data-index="${i}">
            <div class="option-label">${String.fromCharCode(65 + i)}</div>
            <span>${opt}</span>
          </button>
        `).join('')}
      </div>

      <div class="explanation-box" id="explanationBox">
        <div class="expl-label">💡 Explanation</div>
        <p>${q.explanation}</p>
      </div>

      <div class="quiz-footer">
        <div class="quiz-score-mini">
          Score: <strong>${state.correctCount}</strong> / ${idx}
        </div>
        <button class="btn-next" id="nextBtn" onclick="nextQuestion()" disabled>
          ${idx + 1 === total ? 'Finish Quiz' : 'Next Question'} →
        </button>
      </div>
    </div>
  `;

  startTimer();
}

// ---- Timer ----
function startTimer() {
  clearTimer();
  state.timeLeft = QUESTION_TIME;
  updateTimerDisplay();

  state.timerInterval = setInterval(() => {
    state.timeLeft--;
    state.totalTime++;
    updateTimerDisplay();

    if (state.timeLeft <= 0) {
      clearTimer();
      if (!state.answered) timeUp();
    }
  }, 1000);
}

function clearTimer() {
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
}

function updateTimerDisplay() {
  const el = document.getElementById('timerCount');
  const wrap = document.getElementById('quizTimer');
  if (!el || !wrap) return;
  el.textContent = state.timeLeft;
  if (state.timeLeft <= 10) {
    wrap.classList.add('warning');
  } else {
    wrap.classList.remove('warning');
  }
}

function timeUp() {
  state.answered = true;
  showToast('⏰ Time\'s up!', 'error');
  const q = state.currentCategory.questions[state.currentQuestionIndex];

  // Show correct answer
  const opts = document.querySelectorAll('.option-btn');
  opts.forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.answer) btn.classList.add('correct');
  });

  document.getElementById('explanationBox').classList.add('show');
  document.getElementById('nextBtn').disabled = false;
  state.wrongCount++;
}

// ---- Answer Selection ----
function selectAnswer(idx) {
  if (state.answered) return;
  state.answered = true;
  state.selectedAnswer = idx;
  clearTimer();

  const q = state.currentCategory.questions[state.currentQuestionIndex];
  const isCorrect = idx === q.answer;

  const opts = document.querySelectorAll('.option-btn');
  opts.forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.answer) btn.classList.add('correct');
    else if (i === idx && !isCorrect) btn.classList.add('wrong');
  });

  document.getElementById('explanationBox').classList.add('show');
  document.getElementById('nextBtn').disabled = false;

  if (isCorrect) {
    state.score += 10 + Math.ceil(state.timeLeft / 3); // bonus for speed
    state.correctCount++;
    showToast('✓ Correct!', 'success');
  } else {
    state.wrongCount++;
    showToast(`✗ Wrong! Correct: ${q.options[q.answer]}`, 'error');
  }
}

// ---- Next Question / Finish ----
function nextQuestion() {
  const total = state.currentCategory.questions.length;
  state.currentQuestionIndex++;

  if (state.currentQuestionIndex >= total) {
    showResults();
  } else {
    renderQuestion();
  }
}

// ---- Results ----
function showResults() {
  clearTimer();
  const cat = state.currentCategory;
  const total = cat.questions.length;
  const pct = Math.round((state.correctCount / total) * 100);
  const elapsed = Math.round((Date.now() - state.sessionStartTime) / 1000);
  const mins = Math.floor(elapsed / 60);
  const secs = elapsed % 60;

  // Save progress
  state.categoryProgress[cat.id] = {
    score: state.correctCount,
    total: total,
    completed: true,
    pct: pct,
  };

  // Save to leaderboard
  state.leaderboard.push({
    name: state.playerName,
    category: cat.name,
    score: state.score,
    correct: state.correctCount,
    total: total,
    pct: pct,
    time: `${mins}:${String(secs).padStart(2,'0')}`,
    date: new Date().toLocaleDateString(),
  });
  state.leaderboard.sort((a, b) => b.score - a.score);
  state.leaderboard = state.leaderboard.slice(0, 10);
  saveData();

  // Trophy logic
  let trophy = '😐';
  let message = 'Keep practicing!';
  if (pct >= 90) { trophy = '🏆'; message = 'Outstanding! Java master!'; }
  else if (pct >= 75) { trophy = '🥇'; message = 'Excellent work!'; }
  else if (pct >= 60) { trophy = '🥈'; message = 'Good job! Almost there!'; }
  else if (pct >= 40) { trophy = '🥉'; message = 'Not bad. Keep going!'; }

  $modal.innerHTML = `
    <div class="results-screen">
      <span class="results-trophy">${trophy}</span>
      <div class="results-title">${message}</div>
      <div class="results-subtitle">${cat.name} — ${cat.icon}</div>

      <div class="score-circle">
        <span class="score-num">${pct}%</span>
        <span class="score-denom">${state.correctCount}/${total}</span>
      </div>

      <div class="results-stats">
        <div class="result-stat correct">
          <span class="rs-val">${state.correctCount}</span>
          <span class="rs-label">Correct</span>
        </div>
        <div class="result-stat wrong">
          <span class="rs-val">${state.wrongCount}</span>
          <span class="rs-label">Wrong</span>
        </div>
        <div class="result-stat time">
          <span class="rs-val">${mins}:${String(secs).padStart(2,'0')}</span>
          <span class="rs-label">Time</span>
        </div>
      </div>

      <div class="results-actions">
        <button class="btn-secondary" onclick="startQuiz('${cat.id}')">🔁 Try Again</button>
        <button class="btn-next" onclick="closeModal(); renderCategories(); renderLeaderboard(); updateHeaderStats();">
          🏠 All Topics
        </button>
      </div>
    </div>
  `;

  updateHeaderStats();
  renderLeaderboard();
  renderCategories();
}

// ---- Leaderboard ----
function renderLeaderboard() {
  if (state.leaderboard.length === 0) {
    $leaderboardBody.innerHTML = `
      <div class="lb-row" style="grid-column: 1/-1; justify-content: center; color: var(--text-muted); padding: 32px;">
        No scores yet — take a quiz to get on the board!
      </div>
    `;
    return;
  }

  $leaderboardBody.innerHTML = state.leaderboard.map((entry, i) => {
    const rankClasses = ['gold', 'silver', 'bronze'];
    const rankSymbols = ['🥇', '🥈', '🥉'];
    const rankClass = rankClasses[i] || '';
    const rankDisplay = i < 3 ? rankSymbols[i] : `#${i + 1}`;
    const initials = entry.name.substring(0, 2).toUpperCase();

    return `
      <div class="lb-row">
        <div class="lb-rank ${rankClass}">${rankDisplay}</div>
        <div class="lb-user">
          <div class="lb-avatar">${initials}</div>
          <div>
            <div class="lb-name">${entry.name}</div>
            <div style="font-size:11px;color:var(--text-muted)">${entry.category}</div>
          </div>
        </div>
        <div class="lb-score">${entry.score} pts</div>
        <div class="lb-accuracy">${entry.pct}%</div>
        <div class="lb-date">${entry.date}</div>
      </div>
    `;
  }).join('');
}

// ---- Header Stats ----
function updateHeaderStats() {
  const totalScore = Object.values(state.categoryProgress)
    .reduce((sum, p) => sum + (p.score * 10), 0);
  const completed = Object.values(state.categoryProgress)
    .filter(p => p.completed).length;

  if ($headerScore) $headerScore.textContent = totalScore;
  if ($headerStreak) $headerStreak.textContent = completed + '/' + quizData.categories.length;
}

// ---- Toast Notifications ----
function showToast(msg, type = 'info') {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = msg;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

// ---- Utility ----
function hexToRgba(hex, alpha) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}
