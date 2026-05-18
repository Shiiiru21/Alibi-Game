// ─── INIT ─────────────────────────────────────────────────────────────────────
const socket = io();
const params = new URLSearchParams(window.location.search);
const myRoom = params.get('room') || '';
const myPseudo = params.get('pseudo') || 'Joueur';
const myMode = params.get('mode') || 'duo';

if (!myRoom) window.location.href = '/';

// Re-join the socket room on page load
socket.emit('rejoin_game', { room: myRoom, pseudo: myPseudo });

// ─── STATE ─────────────────────────────────────────────────────────────────────
let myTeam = null;
let allPlayers = [];
let hasAnswered = false;
let wallTimers = {};

// ─── DOM HELPERS ──────────────────────────────────────────────────────────────
function showScreen(id) {
  const screen = document.getElementById(id);
  if (!screen) return;
  document.querySelectorAll('.game-screen').forEach(s => s.classList.add('hidden'));
  screen.classList.remove('hidden');
}

function flash(type) {
  const el = document.getElementById('flash-overlay');
  if (!el) return;
  el.className = 'flash-overlay flash-' + type;
  el.classList.remove('hidden');
  setTimeout(() => el.classList.add('hidden'), 900);
}

// ─── SOCKET EVENTS ────────────────────────────────────────────────────────────
socket.on('already_answered', () => {
  hasAnswered = true;
  const formEl = document.getElementById('answer-form');
  if (formEl) formEl.classList.add('hidden');
  const submittedEl = document.getElementById('answer-submitted');
  if (submittedEl) submittedEl.classList.remove('hidden');
});

socket.on('game_started', ({ title, accusation }) => {
  showScreen('screen-alibi');
  const titleEl = document.getElementById('alibi-title');
  if (titleEl) titleEl.textContent = title;
  const textEl = document.getElementById('alibi-text');
  if (textEl) textEl.textContent = accusation;
});

socket.on('question', ({ index, total, text }) => {
  hasAnswered = false;
  showScreen('screen-question');

  // Sécurisation des éléments pour éviter le blocage si l'un d'eux manque dans le HTML
  const progressEl = document.getElementById('q-progress');
  if (progressEl) progressEl.textContent = `Question ${index + 1} / ${total}`;

  const progressFillEl = document.getElementById('q-progress-fill');
  if (progressFillEl) progressFillEl.style.width = `${((index + 1) / total) * 100}%`;

  const qTextEl = document.getElementById('question-text');
  if (qTextEl) qTextEl.textContent = text;

  const inputEl = document.getElementById('answer-input');
  if (inputEl) {
    inputEl.value = '';
    inputEl.focus();
  }

  const formEl = document.getElementById('answer-form');
  if (formEl) formEl.classList.remove('hidden');

  const submittedEl = document.getElementById('answer-submitted');
  if (submittedEl) submittedEl.classList.add('hidden');

  // Build status chips
  const container = document.getElementById('players-status');
  if (container) {
    container.innerHTML = '';
    allPlayers.forEach(p => {
      const chip = document.createElement('div');
      chip.className = 'status-chip';
      chip.id = 'chip-' + p.id;
      chip.innerHTML = `<div class="status-dot"></div> ${p.pseudo}`;
      container.appendChild(chip);
    });
  }
});

socket.on('player_answered', ({ playerId }) => {
  const chip = document.getElementById('chip-' + playerId);
  if (chip) chip.classList.add('answered');
});

socket.on('room_update', ({ players }) => {
  allPlayers = players;
  const me = players.find(p => p.pseudo === myPseudo);
  if (me) myTeam = me.team;
});

socket.on('answer_result', (data) => {
  showScreen('screen-reveal');

  if (data.mode === 'duo') {
    handleDuoReveal(data);
  } else {
    handleTeamReveal(data);
  }
});

socket.on('game_over', ({ scores, totalQuestions, players }) => {
  showScreen('screen-gameover');

  const scoresEl = document.getElementById('gameover-scores');
  const verdictEl = document.getElementById('gameover-verdict');
  if (!scoresEl) return;
  scoresEl.innerHTML = '';

  if (myMode === 'duo') {
    const correct = scores.duo;
    scoresEl.innerHTML = `
      <div class="gameover-score-block">
        <span class="go-label">Bonnes réponses</span>
        <span class="go-value" style="color:var(--green)">${correct}</span>
      </div>
      <div class="gameover-score-block">
        <span class="go-label">Total questions</span>
        <span class="go-value" style="color:var(--text-muted)">${totalQuestions}</span>
      </div>`;

    const pct = Math.round((correct / totalQuestions) * 100);
    let verdict = '';
    if (pct === 100) verdict = '🏆 Alibi parfait ! Vous êtes inculpables. L\'inspecteur en pleure de rage.';
    else if (pct >= 70) verdict = '😅 Bel alibi, mais quelques failles… L\'inspecteur a des doutes.';
    else if (pct >= 40) verdict = '😬 Alibi fragile… L\'inspecteur vous a à l\'œil.';
    else verdict = '😱 Votre alibi s\'effondre ! Vous êtes condamnés à perpétuité.';
    if (verdictEl) verdictEl.textContent = verdict;

  } else {
    const winner = scores.A > scores.B ? 'Équipe A' : scores.B > scores.A ? 'Équipe B' : 'Égalité !';
    scoresEl.innerHTML = `
      <div class="gameover-score-block">
        <span class="go-label">Équipe A</span>
        <span class="go-value team-a">${scores.A}</span>
      </div>
      <div class="gameover-score-block">
        <span class="go-label">Équipe B</span>
        <span class="go-value team-b">${scores.B}</span>
      </div>`;
    if (verdictEl) {
      verdictEl.textContent = scores.A === scores.B
        ? '🤝 Égalité parfaite ! Les deux équipes sont aussi coupables l\'une que l\'autre.'
        : `🏆 ${winner} remporte l'interrogatoire avec le meilleur alibi !`;
    }
  }
});

socket.on('player_left', ({ pseudo }) => {
  console.log(pseudo + ' a quitté la partie');
});

// ─── DUO REVEAL ───────────────────────────────────────────────────────────────
function handleDuoReveal({ match, answers, scores }) {
  flash(match ? 'green' : 'red');

  const header = document.getElementById('reveal-header');
  if (header) {
    header.className = 'reveal-header ' + (match ? 'correct' : 'wrong');
    header.textContent = match ? '✅ Même réponse ! Alibi validé.' : '❌ Réponses différentes ! Alibi brisé.';
  }

  const cards = document.getElementById('reveal-duo');
  if (!cards) return;
  cards.innerHTML = '';
  cards.classList.remove('hidden');
  
  const teamSection = document.getElementById('reveal-team');
  if (teamSection) teamSection.classList.add('hidden');

  Object.values(answers).forEach(({ pseudo, answer }) => {
    const card = document.createElement('div');
    card.className = 'answer-card ' + (match ? 'correct' : 'wrong');
    card.innerHTML = `<div class="card-pseudo">${pseudo.toUpperCase()}</div><div class="card-answer">${answer || '<em>— aucune réponse —</em>'}</div>`;
    cards.appendChild(card);
  });

  const recapEl = document.getElementById('score-recap');
  if (recapEl) {
    recapEl.innerHTML = `
      <div class="score-item">
        <span class="score-label">Score</span>
        <span class="score-value" style="color:var(--green)">${scores.duo} bonne${scores.duo > 1 ? 's' : ''}</span>
      </div>`;
  }
}

// ─── TEAM REVEAL ──────────────────────────────────────────────────────────────
function handleTeamReveal({ matchA, matchB, answers, scores }) {
  const myMatch = myTeam === 'A' ? matchA : matchB;
  flash(myMatch ? 'green' : 'red');

  const header = document.getElementById('reveal-header');
  const duoSection = document.getElementById('reveal-duo');
  const teamSection = document.getElementById('reveal-team');
  
  if (duoSection) duoSection.classList.add('hidden');
  if (teamSection) teamSection.classList.remove('hidden');

  const parts = [];
  parts.push(matchA ? '✅ Équipe A : alibi validé' : '❌ Équipe A : alibi brisé');
  parts.push(matchB ? '✅ Équipe B : alibi validé' : '❌ Équipe B : alibi brisé');

  const bothMatch = matchA && matchB;
  const noneMatch = !matchA && !matchB;
  
  if (header) {
    header.className = 'reveal-header ' + (bothMatch ? 'correct' : noneMatch ? 'wrong' : '');
    if (!bothMatch && !noneMatch) {
      header.style.cssText = 'background:rgba(99,102,241,0.1);border:1px solid rgba(99,102,241,0.3);color:#a5b4fc';
    }
    header.innerHTML = parts.join('<br/>');
  }

  const teamAPlayers = Object.values(answers).filter(a => a.team === 'A');
  const teamBPlayers = Object.values(answers).filter(a => a.team === 'B');

  fillTeamCards('team-a-cards', teamAPlayers, matchA);
  fillTeamCards('team-b-cards', teamBPlayers, matchB);

  handleWall('a', !matchA, teamAPlayers);
  handleWall('b', !matchB, teamBPlayers);

  const recapEl = document.getElementById('score-recap');
  if (recapEl) {
    recapEl.innerHTML = `
      <div class="score-item">
        <span class="score-label">Équipe A</span>
        <span class="score-value team-a-score">${scores.A}</span>
      </div>
      <span style="color:var(--text-muted);font-size:1.2rem">·</span>
      <div class="score-item">
        <span class="score-label">Équipe B</span>
        <span class="score-value team-b-score">${scores.B}</span>
      </div>`;
  }
}

function fillTeamCards(containerId, players, match) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = '';
  players.forEach(({ pseudo, answer }) => {
    const card = document.createElement('div');
    card.className = 'answer-card ' + (match ? 'correct' : 'wrong');
    card.innerHTML = `<div class="card-pseudo">${pseudo.toUpperCase()}</div><div class="card-answer">${answer || '<em>— aucune réponse —</em>'}</div>`;
    el.appendChild(card);
  });
}

function handleWall(team, isWrong, players) {
  const wallEl = document.getElementById('wall-' + team);
  const wallContent = document.getElementById('wall-' + team + '-content');
  if (!wallEl || !wallContent) return;

  clearTimeout(wallTimers[team]);

  if (!isWrong || myTeam?.toLowerCase() !== team) {
    wallEl.classList.add('hidden');
    return;
  }

  const teammate = players.find(p => p.pseudo !== myPseudo);
  if (!teammate) return;

  wallContent.innerHTML = `
    <p class="wall-label">🧱 Le mur s'ouvre — réponse de votre coéquipier(ère)</p>
    <div style="font-size:1.1rem;font-weight:700;margin:.5rem 0">${teammate.answer || '— aucune réponse —'}</div>
    <p class="wall-timer" id="wall-timer-${team}">Se referme dans 15s…</p>`;

  wallEl.classList.remove('hidden');

  let secs = 15;
  const timerEl = () => document.getElementById('wall-timer-' + team);
  const interval = setInterval(() => {
    secs--;
    if (timerEl()) timerEl().textContent = `Se referme dans ${secs}s…`;
    if (secs <= 0) clearInterval(interval);
  }, 1000);

  wallTimers[team] = setTimeout(() => {
    wallEl.classList.add('hidden');
    clearInterval(interval);
  }, 15000);
}

// ─── SUBMIT ANSWER ────────────────────────────────────────────────────────────
window.submitAnswer = function () {
  if (hasAnswered) return;
  const inputEl = document.getElementById('answer-input');
  const answer = inputEl ? inputEl.value.trim() : '';
  if (!answer) return;

  hasAnswered = true;
  socket.emit('submit_answer', { answer });
  
  const formEl = document.getElementById('answer-form');
  if (formEl) formEl.classList.add('hidden');
  const submittedEl = document.getElementById('answer-submitted');
  if (submittedEl) submittedEl.classList.remove('hidden');
};

// Submit on Ctrl+Enter
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') window.submitAnswer();
});