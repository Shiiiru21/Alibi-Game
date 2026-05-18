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
  document.querySelectorAll('.game-screen').forEach(s => s.classList.add('hidden'));
  document.getElementById(id).classList.remove('hidden');
}

function flash(type) {
  const el = document.getElementById('flash-overlay');
  el.className = 'flash-overlay flash-' + type;
  el.classList.remove('hidden');
  setTimeout(() => el.classList.add('hidden'), 900);
}

// ─── SOCKET EVENTS ────────────────────────────────────────────────────────────
socket.on('already_answered', () => {
  hasAnswered = true;
  document.getElementById('answer-form').classList.add('hidden');
  document.getElementById('answer-submitted').classList.remove('hidden');
});

// ─── SOCKET EVENTS ────────────────────────────────────────────────────────────
socket.on('game_started', ({ title, accusation }) => {
  showScreen('screen-alibi');
  document.getElementById('alibi-title').textContent = title;
  document.getElementById('alibi-text').textContent = accusation;
});

socket.on('question', ({ index, total, text }) => {
  hasAnswered = false;
  showScreen('screen-question');

  document.getElementById('q-progress').textContent = `Question ${index + 1} / ${total}`;
  document.getElementById('q-progress-fill').style.width = `${((index + 1) / total) * 100}%`;
  document.getElementById('question-text').textContent = text;
  document.getElementById('answer-input').value = '';
  document.getElementById('answer-form').classList.remove('hidden');
  document.getElementById('answer-submitted').classList.add('hidden');
  document.getElementById('answer-input').focus();

  // Build status chips
  const container = document.getElementById('players-status');
  container.innerHTML = '';
  allPlayers.forEach(p => {
    const chip = document.createElement('div');
    chip.className = 'status-chip';
    chip.id = 'chip-' + p.id;
    chip.innerHTML = `<div class="status-dot"></div> ${p.pseudo}`;
    container.appendChild(chip);
  });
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
    verdictEl.textContent = verdict;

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
    verdictEl.textContent = scores.A === scores.B
      ? '🤝 Égalité parfaite ! Les deux équipes sont aussi coupables l\'une que l\'autre.'
      : `🏆 ${winner} remporte l'interrogatoire avec le meilleur alibi !`;
  }
});

socket.on('player_left', ({ pseudo }) => {
  console.log(pseudo + ' a quitté la partie');
});

// ─── DUO REVEAL ───────────────────────────────────────────────────────────────
function handleDuoReveal({ match, answers, scores }) {
  flash(match ? 'green' : 'red');

  const header = document.getElementById('reveal-header');
  header.className = 'reveal-header ' + (match ? 'correct' : 'wrong');
  header.textContent = match ? '✅ Même réponse ! Alibi validé.' : '❌ Réponses différentes ! Alibi brisé.';

  const cards = document.getElementById('reveal-duo');
  cards.innerHTML = '';
  cards.classList.remove('hidden');
  document.getElementById('reveal-team').classList.add('hidden');

  Object.values(answers).forEach(({ pseudo, answer }) => {
    const card = document.createElement('div');
    card.className = 'answer-card ' + (match ? 'correct' : 'wrong');
    card.innerHTML = `<div class="card-pseudo">${pseudo.toUpperCase()}</div><div class="card-answer">${answer || '<em>— aucune réponse —</em>'}</div>`;
    cards.appendChild(card);
  });

  // Score recap
  document.getElementById('score-recap').innerHTML = `
    <div class="score-item">
      <span class="score-label">Score</span>
      <span class="score-value" style="color:var(--green)">${scores.duo} bonne${scores.duo > 1 ? 's' : ''}</span>
    </div>`;
}

// ─── TEAM REVEAL ──────────────────────────────────────────────────────────────
function handleTeamReveal({ matchA, matchB, answers, scores }) {
  // Flash based on MY team
  const myMatch = myTeam === 'A' ? matchA : matchB;
  flash(myMatch ? 'green' : 'red');

  const header = document.getElementById('reveal-header');
  document.getElementById('reveal-duo').classList.add('hidden');
  document.getElementById('reveal-team').classList.remove('hidden');

  // Header text for both teams
  const parts = [];
  if (matchA) parts.push('✅ Équipe A : alibi validé');
  else parts.push('❌ Équipe A : alibi brisé');
  if (matchB) parts.push('✅ Équipe B : alibi validé');
  else parts.push('❌ Équipe B : alibi brisé');

  const bothMatch = matchA && matchB;
  const noneMatch = !matchA && !matchB;
  header.className = 'reveal-header ' + (bothMatch ? 'correct' : noneMatch ? 'wrong' : '');
  header.style.cssText = bothMatch ? '' : noneMatch ? '' : 'background:rgba(99,102,241,0.1);border:1px solid rgba(99,102,241,0.3);color:#a5b4fc';
  header.innerHTML = parts.join('<br/>');

  // Fill team cards
  const teamAPlayers = Object.values(answers).filter(a => a.team === 'A');
  const teamBPlayers = Object.values(answers).filter(a => a.team === 'B');

  fillTeamCards('team-a-cards', teamAPlayers, matchA);
  fillTeamCards('team-b-cards', teamBPlayers, matchB);

  // Wall logic — opens if team answer is wrong, shows teammate answer for 15s
  handleWall('a', !matchA, teamAPlayers);
  handleWall('b', !matchB, teamBPlayers);

  // Score recap
  document.getElementById('score-recap').innerHTML = `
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

function fillTeamCards(containerId, players, match) {
  const el = document.getElementById(containerId);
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
  if (!wallEl) return;

  clearTimeout(wallTimers[team]);

  if (!isWrong || myTeam?.toLowerCase() !== team) {
    wallEl.classList.add('hidden');
    return;
  }

  // Find MY teammate's answer (not mine)
  const teammate = players.find(p => p.pseudo !== myPseudo);
  if (!teammate) return;

  wallContent.innerHTML = `
    <p class="wall-label">🧱 Le mur s'ouvre — réponse de votre coéquipier(ère)</p>
    <div style="font-size:1.1rem;font-weight:700;margin:.5rem 0">${teammate.answer || '— aucune réponse —'}</div>
    <p class="wall-timer" id="wall-timer-${team}">Se referme dans 15s…</p>`;

  wallEl.classList.remove('hidden');

  // Countdown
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
  const answer = document.getElementById('answer-input').value.trim();
  if (!answer) return;

  hasAnswered = true;
  socket.emit('submit_answer', { answer });
  document.getElementById('answer-form').classList.add('hidden');
  document.getElementById('answer-submitted').classList.remove('hidden');
};

// Submit on Ctrl+Enter
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') window.submitAnswer();
});
