// ===================== State =====================
const LIST_KEYS = Object.keys(LISTS_DATA);

const settings = {
    numRounds: 5,
    maxRank: 100,
    mode: 'classic',        // 'classic' | 'wagwan'
    lastMultiplier: 1,      // points multiplier for the final round
    multiplayer: false
};

// Single player
let gameState = {
    usedLists: [],
    currentRound: 0,
    currentList: null,
    currentGuess: 1,
    totalScore: 0,
    roundScore: 0,
    roundOver: false,
    gameOver: false
};

// Multiplayer
let players = loadPlayers();     // ["Anna", "Ben", …] in turn order
let mp = null;                   // running multiplayer game, see mpStart()

let roundTimer = null;

function clampInt(value, min, max, fallback) {
    const n = parseInt(value, 10);
    if (isNaN(n)) return fallback;
    return Math.min(max, Math.max(min, n));
}

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
    window.scrollTo(0, 0);
}

// ===================== Shared helpers =====================
function pointsFor(rank, round) {
    const base = settings.mode === 'classic' ? rank : (101 - rank);
    return base * multiplierFor(round);
}

function multiplierFor(round) {
    return round === settings.numRounds ? settings.lastMultiplier : 1;
}

function pickList(used) {
    let available = LIST_KEYS.filter(k => !used.includes(k));
    if (available.length === 0) { used.length = 0; available = LIST_KEYS.slice(); }
    const key = available[Math.floor(Math.random() * available.length)];
    used.push(key);
    return LISTS_DATA[key];
}

function metaHtml(list) {
    return `<div>${escapeHtml(t('asof', { d: L(list, 'asof') }))}</div><div>${escapeHtml(t('source', { s: list.source }))}</div>`;
}

// Rank of the item at array position idx (ties share a rank, see `ranks`)
function rankAt(list, idx) {
    return list.ranks ? list.ranks[idx] : idx + 1;
}

// Name of the item at position idx in the current language
function itemLabel(list, idx) {
    return (LANG === 'de' && list.items_de && list.items_de[idx]) || displayName(list.items[idx]);
}

function listRowsHtml(list, dimFrom) {
    return list.items.map((it, i) => {
        const r = rankAt(list, i);
        return `<div class="list-item${dimFrom && r > dimFrom ? ' dim' : ''}"><span class="item-rank">#${r}</span><span class="item-name">${escapeHtml(itemLabel(list, i))}</span></div>`;
    }).join('');
}

function bonusText(round) {
    const m = multiplierFor(round);
    return m > 1 ? t('finalBonus', { m }) : '';
}

function setBonus(id, round) {
    const el = document.getElementById(id);
    el.textContent = bonusText(round);
    el.style.display = el.textContent ? 'block' : 'none';
}

// A guess counts only if it is on the list AND within the chosen cutoff
function evaluate(list, input) {
    const idx = findGuess(list, input);
    const rank = idx >= 0 ? rankAt(list, idx) : -1;
    return {
        input,
        rank,
        idx,
        name: idx >= 0 ? itemLabel(list, idx) : input,
        hit: rank > 0 && rank <= settings.maxRank
    };
}

// ===================== Menu & setup =====================
function startSingleSetup() {
    settings.multiplayer = false;
    document.getElementById('settingsSubtitle').textContent = t('singleSub');
    showScreen('settingsScreen');
}

function settingsBack() {
    showScreen(settings.multiplayer ? 'playersScreen' : 'mainMenu');
}

function selectMode(mode) {
    settings.mode = mode;
    document.getElementById('classicMode').classList.toggle('active', mode === 'classic');
    document.getElementById('wagwanMode').classList.toggle('active', mode === 'wagwan');
}

function selectMultiplier(m) {
    settings.lastMultiplier = m;
    document.querySelectorAll('[data-mult]').forEach(el =>
        el.classList.toggle('active', Number(el.dataset.mult) === m));
}

function readSettings() {
    settings.numRounds = clampInt(document.getElementById('numRounds').value, 1, LIST_KEYS.length, 5);
    settings.maxRank = clampInt(document.getElementById('maxRank').value, 1, 100, 100);
    document.getElementById('numRounds').value = settings.numRounds;
    document.getElementById('maxRank').value = settings.maxRank;
}

function startGame() {
    readSettings();
    if (settings.multiplayer) mpStart(); else spStart();
}

// ===================== Player management =====================
function loadPlayers() {
    try {
        const p = JSON.parse(localStorage.getItem('top100.players') || '[]');
        return Array.isArray(p) ? p.filter(x => typeof x === 'string').slice(0, 8) : [];
    } catch (e) { return []; }
}

function savePlayers() {
    try { localStorage.setItem('top100.players', JSON.stringify(players)); } catch (e) { /* ignore */ }
}

function showPlayersScreen() {
    renderPlayers();
    showScreen('playersScreen');
    document.getElementById('playerNameInput').focus();
}

function addPlayer() {
    const input = document.getElementById('playerNameInput');
    const name = input.value.trim().replace(/\s+/g, ' ');
    const hint = document.getElementById('playerHint');
    if (!name) return;
    if (players.length >= 8) { hint.textContent = t('maxPlayers'); return; }
    if (players.some(p => p.toLowerCase() === name.toLowerCase())) { hint.textContent = t('nameTaken'); return; }
    players.push(name);
    input.value = '';
    savePlayers();
    renderPlayers();
    input.focus();
}

function movePlayer(i, dir) {
    const j = i + dir;
    if (j < 0 || j >= players.length) return;
    [players[i], players[j]] = [players[j], players[i]];
    savePlayers();
    renderPlayers();
}

function removePlayer(i) {
    players.splice(i, 1);
    savePlayers();
    renderPlayers();
}

function renderPlayers() {
    const list = document.getElementById('playerList');
    list.innerHTML = '';
    players.forEach((p, i) => {
        const row = document.createElement('div');
        row.className = 'player-row';
        row.innerHTML = `
            <span class="player-num">${i + 1}</span>
            <span class="player-name">${escapeHtml(p)}</span>
            <button class="icon-btn" aria-label="${t('moveUp')}" ${i === 0 ? 'disabled' : ''}>▲</button>
            <button class="icon-btn" aria-label="${t('moveDown')}" ${i === players.length - 1 ? 'disabled' : ''}>▼</button>
            <button class="icon-btn danger" aria-label="${t('remove')}">✕</button>`;
        const [up, down, del] = row.querySelectorAll('button');
        up.onclick = () => movePlayer(i, -1);
        down.onclick = () => movePlayer(i, 1);
        del.onclick = () => removePlayer(i);
        list.appendChild(row);
    });
    const hint = document.getElementById('playerHint');
    hint.textContent = players.length < 2 ? t('needMore', { n: 2 - players.length })
        : t('nPlayers', { n: players.length });
    document.getElementById('playersNextBtn').disabled = players.length < 2;
}

function playersDone() {
    if (players.length < 2) return;
    settings.multiplayer = true;
    document.getElementById('settingsSubtitle').textContent = t('multiSub', { n: players.length, names: players.join(', ') });
    showScreen('settingsScreen');
}

// ===================== Single player =====================
function spStart() {
    gameState = {
        usedLists: [], currentRound: 0, currentList: null, currentGuess: 1,
        totalScore: 0, roundScore: 0, roundOver: false, gameOver: false
    };
    nextRound();
}

function nextRound() {
    gameState.currentRound++;
    if (gameState.currentRound > settings.numRounds) { showFinalScore(); return; }

    gameState.currentGuess = 1;
    gameState.roundScore = 0;
    gameState.roundOver = false;
    gameState.currentList = pickList(gameState.usedLists);

    document.getElementById('roundCounter').textContent = t('round', { r: gameState.currentRound, n: settings.numRounds });
    document.getElementById('scoreDisplay').textContent = t('pts', { n: gameState.totalScore });
    document.getElementById('questionText').textContent = L(gameState.currentList, 'question');
    document.getElementById('questionMeta').innerHTML = metaHtml(gameState.currentList);
    setBonus('bonusBanner', gameState.currentRound);
    document.getElementById('guessInput').value = '';
    document.getElementById('resultContainer').innerHTML = '';
    document.getElementById('submitBtn').style.display = 'block';

    showScreen('gameScreen');
    document.getElementById('guessInput').focus();
}

// ---------- Guess checking ----------
// Fault tolerant: ignores case, accents, punctuation, spaces and a leading "the",
// accepts alternative names ("USA", "Everest", "Bombay"…) and small typos.

const NORMALIZE_MAP = { 'ø': 'o', 'æ': 'ae', 'œ': 'oe', 'ß': 'ss', 'ł': 'l', 'ı': 'i', 'đ': 'd', '&': ' and ' };

function normalizeString(str) {
    let s = str.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    s = s.replace(/[øæœßłıđ&]/g, c => NORMALIZE_MAP[c]);
    s = s.replace(/[.'’`´]/g, '');
    s = s.replace(/[^a-z0-9]+/g, ' ').trim();
    let toks = s.split(' ').filter(Boolean).map(t => (t === 'st' ? 'saint' : t === 'mt' ? 'mount' : t));
    if (toks.length > 1 && toks[0] === 'the') toks = toks.slice(1);
    return toks.join(' ');
}

// "Oesterreich" = "Österreich", "Zuerich" = "Zürich" (applied to both sides, so it is always consistent)
function compactKey(str) {
    return normalizeString(str).replace(/ /g, '').replace(/([aou])e/g, '$1');
}

function itemNames(item) {
    return item.split('|');
}

function displayName(item) {
    return itemNames(item)[0];
}

function getIndex(list) {
    if (!list._index) {
        list._index = list.items.map(item => itemNames(item).map(compactKey).filter(Boolean));
    }
    return list._index;
}

// Levenshtein distance, stops early once it exceeds `max`
function editDistance(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
        const cur = [i];
        let rowMin = i;
        for (let j = 1; j <= b.length; j++) {
            cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
            rowMin = Math.min(rowMin, cur[j]);
        }
        if (rowMin > max) return max + 1;
        prev = cur;
    }
    return prev[b.length];
}

// Returns the 0-based index of the matching item, or -1
function findGuess(list, input) {
    const key = normalizeString(input);
    const compact = compactKey(input);
    if (!compact) return -1;
    const index = getIndex(list);

    for (let i = 0; i < index.length; i++) {
        if (index[i].includes(compact)) return i;
    }

    // Typo tolerance only for longer words without numbers (so "Gasherbrum III" never counts as "II")
    if (compact.length < 7 || /\d/.test(key) || /(^| )(i|ii|iii|iv|v|vi|vii|viii|ix|x)$/.test(key)) return -1;
    const maxDist = compact.length >= 12 ? 2 : 1;
    let best = -1, bestDist = maxDist + 1, ambiguous = false;
    for (let i = 0; i < index.length; i++) {
        for (const name of index[i]) {
            if (name[0] !== compact[0] || /\d/.test(name)) continue;
            const d = editDistance(compact, name, maxDist);
            if (d < bestDist) { best = i; bestDist = d; ambiguous = false; }
            else if (d === bestDist && d <= maxDist && i !== best) { ambiguous = true; }
        }
    }
    return (best >= 0 && !ambiguous) ? best : -1;
}

function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function submitGuess() {
    if (gameState.roundOver) return;
    const input = document.getElementById('guessInput').value.trim();
    if (!input) return;

    const ev = evaluate(gameState.currentList, input);
    if (ev.hit) {
        const points = pointsFor(ev.rank, gameState.currentRound);
        gameState.roundScore = points;
        gameState.totalScore += points;
        gameState.roundOver = true;
        showResult(true, ev.rank, points, true, ev.name);
        document.getElementById('submitBtn').style.display = 'none';
    } else if (gameState.currentGuess === 1) {
        gameState.currentGuess = 2;
        showResult(false, ev.rank, 0, false, ev.name);
        document.getElementById('guessInput').value = '';
        document.getElementById('guessInput').focus();
    } else {
        gameState.roundOver = true;
        showResult(false, ev.rank, 0, true, ev.name);
        document.getElementById('submitBtn').style.display = 'none';
    }
}

function showResult(correct, rank, points, isFinal, name) {
    const container = document.getElementById('resultContainer');
    const resultCard = document.createElement('div');
    resultCard.className = `result-card ${correct ? 'correct' : 'incorrect'}`;
    const safeName = escapeHtml(name);
    const outside = rank > 0
        ? t('outside', { name: safeName, r: rank, max: settings.maxRank })
        : t('notTop', { name: safeName });
    const mult = multiplierFor(gameState.currentRound);

    if (correct) {
        resultCard.innerHTML = `
            <div class="result-message">${t('correct')}</div>
            <div class="result-details">${t('isRank', { name: safeName, r: rank })}</div>
            <div class="points-earned">+${t('pts', { n: points })}</div>
            ${mult > 1 ? `<div class="result-details">${t('bonusIncl', { m: mult })}</div>` : ''}`;
    } else if (isFinal) {
        resultCard.innerHTML = `
            <div class="result-message">${t('notOnList')}</div>
            <div class="result-details">${outside}</div>
            <div class="points-earned">${t('pts', { n: 0 })}</div>`;
    } else {
        resultCard.innerHTML = `
            <div class="result-message">${t('tryAgain')}</div>
            <div class="result-details">${t('oneMore', { text: outside })}</div>`;
    }

    container.innerHTML = '';
    container.appendChild(resultCard);

    if (isFinal) {
        roundTimer = setTimeout(() => { roundTimer = null; showRoundScore(); }, 2500);
    }
}

function showRoundScore() {
    document.getElementById('scoreboardTitle').textContent = t('roundDone');
    document.getElementById('finalScore').textContent = gameState.totalScore;
    document.getElementById('nextBtn').textContent = gameState.currentRound < settings.numRounds ? t('nextRound') : t('viewFinal');
    showScreen('scoreboardScreen');
}

function showFinalScore() {
    gameState.gameOver = true;
    document.getElementById('scoreboardTitle').textContent = t('gameOver');
    document.getElementById('finalScore').textContent = gameState.totalScore;
    document.getElementById('nextBtn').textContent = t('backMenu');
    showScreen('scoreboardScreen');
}

function onNextButton() {
    if (gameState.gameOver) showScreen('mainMenu'); else nextRound();
}

// ===================== Multiplayer =====================
function mpStart() {
    mp = {
        round: 0,
        usedLists: [],
        list: null,
        turn: 0,
        guessNo: 1,
        turnDone: false,
        results: [],                        // per player for the current round
        totals: players.map(() => 0),
        lastGain: players.map(() => 0),
        over: false
    };
    mpNextRound();
}

function mpNextRound() {
    mp.round++;
    if (mp.round > settings.numRounds) { mpShowFinal(); return; }
    mp.list = pickList(mp.usedLists);
    mp.turn = 0;
    mp.results = players.map(() => ({ guesses: [], hit: false, rank: -1, name: '', points: 0 }));

    document.getElementById('mpRoundCounter').textContent = t('round', { r: mp.round, n: settings.numRounds });
    document.getElementById('mpQuestionText').textContent = L(mp.list, 'question');
    document.getElementById('mpQuestionMeta').innerHTML = metaHtml(mp.list);
    setBonus('mpBonusBanner', mp.round);
    document.getElementById('mpStartTurnsBtn').textContent = t('letsGo', { name: players[0] });
    showScreen('mpQuestionScreen');
}

function mpShowHandoff() {
    document.getElementById('mpHandoffName').textContent = players[mp.turn];
    document.getElementById('mpHandoffInfo').textContent =
        t('handoffInfo', { i: mp.turn + 1, n: players.length, r: mp.round, rounds: settings.numRounds });
    showScreen('mpHandoffScreen');
}

function mpStartTurn() {
    mp.guessNo = 1;
    mp.turnDone = false;
    document.getElementById('mpTurnRound').textContent = t('round', { r: mp.round, n: settings.numRounds }) +
        (multiplierFor(mp.round) > 1 ? ' · ' + t('multPts', { m: multiplierFor(mp.round) }) : '');
    document.getElementById('mpTurnPlayer').textContent = players[mp.turn];
    document.getElementById('mpTurnQuestion').textContent = L(mp.list, 'question');
    const input = document.getElementById('mpGuessInput');
    input.value = '';
    input.style.display = 'block';
    document.getElementById('mpSubmitBtn').style.display = 'block';
    document.getElementById('mpDoneBtn').style.display = 'none';
    document.getElementById('mpResultContainer').innerHTML = '';
    showScreen('mpTurnScreen');
    input.focus();
}

function mpFeedback(kind, title, text) {
    document.getElementById('mpResultContainer').innerHTML = `
        <div class="result-card ${kind}">
            <div class="result-message">${title}</div>
            <div class="result-details">${text}</div>
        </div>`;
}

function mpSubmitGuess() {
    if (!mp || mp.turnDone) return;
    const input = document.getElementById('mpGuessInput');
    const text = input.value.trim();
    if (!text) return;

    const res = mp.results[mp.turn];
    const ev = evaluate(mp.list, text);
    res.guesses.push(ev);

    if (ev.hit) {
        // On the list – but the rank stays secret until everyone has played
        res.hit = true;
        res.rank = ev.rank;
        res.name = ev.name;
        res.points = pointsFor(ev.rank, mp.round);
        mpFeedback('correct', t('onList'), t('onListText', { name: escapeHtml(ev.name) }));
        mpFinishTurn();
    } else if (mp.guessNo === 1) {
        mp.guessNo = 2;
        mpFeedback('incorrect', t('notOnList'), t('notCount', { text: escapeHtml(text) }));
        input.value = '';
        input.focus();
    } else {
        mpFeedback('incorrect', t('notOnList'), t('notCount2', { text: escapeHtml(text) }));
        mpFinishTurn();
    }
}

function mpFinishTurn() {
    mp.turnDone = true;
    document.getElementById('mpGuessInput').style.display = 'none';
    document.getElementById('mpSubmitBtn').style.display = 'none';
    const btn = document.getElementById('mpDoneBtn');
    btn.textContent = mp.turn < players.length - 1 ? t('donePass', { name: players[mp.turn + 1] }) : t('doneResults');
    btn.style.display = 'block';
}

function mpEndTurn() {
    document.getElementById('mpResultContainer').innerHTML = '';   // nothing left for the next player to see
    mp.turn++;
    if (mp.turn < players.length) mpShowHandoff(); else mpShowResolution();
}

function mpShowResolution() {
    mp.lastGain = mp.results.map(r => r.points);
    mp.results.forEach((r, i) => { mp.totals[i] += r.points; });

    document.getElementById('mpResolutionQuestion').textContent =
        t('resQuestion', { r: mp.round, n: settings.numRounds, q: L(mp.list, 'question') }) +
        (multiplierFor(mp.round) > 1 ? t('resMult', { m: multiplierFor(mp.round) }) : '');

    const table = document.getElementById('mpResolutionTable');
    table.innerHTML = '';
    players.forEach((p, i) => {
        const r = mp.results[i];
        const row = document.createElement('div');
        row.className = `result-row ${r.hit ? 'hit' : 'miss'}`;
        let answer;
        if (r.hit) {
            answer = `<span class="answer">${escapeHtml(r.name)}</span> <span class="rank">#${r.rank}</span>`;
            if (r.guesses.length > 1) answer += `<div class="tries">${t('firstTry', { t: guessText(r.guesses[0]) })}</div>`;
        } else {
            answer = r.guesses.map(guessText).join('<br>') || '–';
        }
        row.innerHTML = `
            <div class="row-player">${escapeHtml(p)}</div>
            <div class="row-answer">${answer}</div>
            <div class="row-points">${r.hit ? '+' + r.points : '0'}</div>`;
        table.appendChild(row);
    });

    const listEl = document.getElementById('mpResolutionList');
    listEl.innerHTML = listRowsHtml(mp.list, settings.maxRank);
    document.querySelector('#mpResolutionScreen details').open = false;

    showScreen('mpResolutionScreen');
}

function guessText(ev) {
    const n = escapeHtml(ev.rank > 0 ? ev.name : ev.input);
    if (ev.rank > 0) return `<span class="answer struck">${n}</span> <span class="rank">${t('beyond', { r: ev.rank, max: settings.maxRank })}</span>`;
    return `<span class="answer struck">${n}</span> <span class="rank">${t('notOnListShort')}</span>`;
}

function rankingRows(showGain) {
    const order = players.map((p, i) => ({ p, i, total: mp.totals[i], gain: mp.lastGain[i] }))
        .sort((a, b) => b.total - a.total || a.i - b.i);
    let place = 0, prev = null;
    return order.map((o, k) => {
        if (o.total !== prev) { place = k + 1; prev = o.total; }
        return `<div class="result-row standings${place === 1 ? ' leader' : ''}">
            <div class="row-place">${place}.</div>
            <div class="row-player">${escapeHtml(o.p)}</div>
            <div class="row-gain">${showGain ? (o.gain ? '+' + o.gain : '±0') : ''}</div>
            <div class="row-points">${o.total}</div>
        </div>`;
    }).join('');
}

function mpShowStandings() {
    const last = mp.round >= settings.numRounds;
    if (last) { mpShowFinal(); return; }
    document.getElementById('mpStandingsTitle').textContent = t('standings');
    document.getElementById('mpStandingsSubtitle').textContent = t('afterRound', { r: mp.round, n: settings.numRounds });
    document.getElementById('mpWinner').innerHTML = '';
    document.getElementById('mpStandingsTable').innerHTML = rankingRows(true);
    const next = mp.round + 1;
    document.getElementById('mpStandingsBtn').textContent =
        multiplierFor(next) > 1 ? t('finalRound', { m: settings.lastMultiplier }) : t('nextRound');
    document.getElementById('mpRematchBtn').style.display = 'none';
    showScreen('mpStandingsScreen');
}

function mpShowFinal() {
    mp.over = true;
    const best = Math.max(...mp.totals);
    const winners = players.filter((p, i) => mp.totals[i] === best);
    document.getElementById('mpStandingsTitle').textContent = t('finalRanking');
    document.getElementById('mpStandingsSubtitle').textContent = t('roundsPlayed', { n: settings.numRounds });
    document.getElementById('mpWinner').innerHTML =
        `<div class="winner-crown">🏆</div><div class="winner-name">${winners.map(escapeHtml).join(' & ')}</div>` +
        `<div class="winner-text">${winners.length > 1 ? t('shareWin', { p: best }) : t('wins', { p: best })}</div>`;
    document.getElementById('mpStandingsTable').innerHTML = rankingRows(true);
    document.getElementById('mpStandingsBtn').textContent = t('backMenu');
    document.getElementById('mpRematchBtn').style.display = 'block';
    showScreen('mpStandingsScreen');
}

function mpStandingsNext() {
    if (mp.over) { mp = null; showScreen('mainMenu'); } else mpNextRound();
}

function mpRematch() {
    settings.multiplayer = true;
    mpStart();
}

// ===================== Exit =====================
// In-page dialog instead of confirm(), which is blocked in some embedded views and installed web apps.
function confirmExit() {
    document.getElementById('exitModal').classList.add('open');
}

function closeExitModal() {
    document.getElementById('exitModal').classList.remove('open');
}

function exitGame() {
    if (roundTimer) { clearTimeout(roundTimer); roundTimer = null; }
    gameState.roundOver = true;
    gameState.gameOver = true;
    mp = null;
    closeExitModal();
    showScreen('mainMenu');
}

// ===================== Lists section =====================
function showListsInfo() {
    const container = document.getElementById('listsInfoContainer');
    container.innerHTML = '';
    document.getElementById('listsInfoSubtitle').textContent =
        t('listsSub', { n: LIST_KEYS.length });

    LIST_KEYS.forEach((key, index) => {
        const list = LISTS_DATA[key];
        const card = document.createElement('div');
        card.className = 'list-card';
        card.style.animationDelay = `${Math.min(index, 20) * 0.03}s`;
        card.innerHTML = `
            <div class="list-title"><span class="list-num">${index + 1}</span>${escapeHtml(L(list, 'title'))}</div>
            <div class="list-desc">${escapeHtml(L(list, 'question'))}</div>
            <div class="list-meta">${escapeHtml(t('asof', { d: L(list, 'asof') }))} · ${escapeHtml(list.source)}</div>`;
        card.onclick = () => showListDetails(key);
        container.appendChild(card);
    });
    showScreen('listsInfoScreen');
}

function showListDetails(listKey) {
    const list = LISTS_DATA[listKey];
    document.getElementById('listDetailsTitle').textContent = L(list, 'title');
    document.getElementById('listDetailsQuestion').textContent = L(list, 'question');
    document.getElementById('listDetailsSource').innerHTML = metaHtml(list) +
        (list.ranks ? `<div>${escapeHtml(t('listsSubTie'))}</div>` : '');
    document.getElementById('listDetailsContent').innerHTML = listRowsHtml(list, 0);
    showScreen('listDetailsScreen');
}

// ===================== Events =====================
function onLanguageChanged() {
    document.getElementById('listsMenuBtn').textContent = t('listsN', { n: LIST_KEYS.length });
    document.title = LANG === 'de' ? 'Top 100 – Das Ranking-Spiel' : 'Top 100 – Ranking Game';
}
applyStaticTexts();
onLanguageChanged();
document.getElementById('numRounds').max = LIST_KEYS.length;

document.getElementById('guessInput').addEventListener('keydown', e => { if (e.key === 'Enter') submitGuess(); });
document.getElementById('mpGuessInput').addEventListener('keydown', e => { if (e.key === 'Enter') mpSubmitGuess(); });
document.getElementById('playerNameInput').addEventListener('keydown', e => { if (e.key === 'Enter') addPlayer(); });

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeExitModal(); });
document.getElementById('exitModal').addEventListener('click', e => {
    if (e.target.id === 'exitModal') closeExitModal();
});

// Offline support / installable app (only when served over http(s), e.g. GitHub Pages)
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js').catch(() => {});
    });
}
