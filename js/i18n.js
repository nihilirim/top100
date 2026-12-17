// ===================== Languages (German / English) =====================
// UI texts. Answers are accepted in every language regardless of this setting.
const I18N = {
    de: {
        tagline: 'Das ultimative Ranking-Spiel',
        single: 'EINZELSPIELER', multi: 'MEHRSPIELER', lists: 'LISTEN', listsN: 'LISTEN ({n})',
        players: 'SPIELER',
        playersIntro: 'Das Handy geht reihum. Gib die Namen aller Spieler ein – die Reihenfolge unten ist die Spielreihenfolge.',
        playerName: 'Spielername', add: 'HINZU',
        playersNext: 'WEITER: SPIEL EINRICHTEN', back: 'ZURÜCK',
        maxPlayers: 'Maximal 8 Spieler.', nameTaken: 'Dieser Name ist schon vergeben.',
        needMore: 'Noch mindestens {n} Spieler hinzufügen (2–8).',
        nPlayers: '{n} Spieler. Mit ▲▼ die Reihenfolge ändern.',
        moveUp: 'Nach oben', moveDown: 'Nach unten', remove: 'Entfernen',
        setup: 'SPIEL EINRICHTEN', singleSub: 'Einzelspieler', multiSub: 'Mehrspieler – {n} Spieler: {names}',
        rounds: 'Anzahl Runden', maxRank: 'Maximaler Rang (Punktegrenze)',
        maxRankHint: 'Antworten mit einem schlechteren Rang als diese Grenze gelten als «nicht auf der Liste».',
        mode: 'Spielmodus', classic: 'KLASSISCH', wagwan: 'WAGWAN',
        classicDesc: 'Rang 1 = 1 Pkt.<br>Rang 100 = 100 Pkt.', wagwanDesc: 'Rang 1 = 100 Pkt.<br>Rang 100 = 1 Pkt.',
        lastBonus: 'Bonus letzte Runde', normal: 'normal', double: 'doppelte Punkte', triple: 'dreifache Punkte',
        start: 'LOS GEHT’S',
        round: 'RUNDE {r} / {n}', pts: '{n} PKT.', ptsShort: 'PKT.',
        finalBonus: 'LETZTE RUNDE – {m}× PUNKTE!', multPts: '{m}× PUNKTE',
        guessPh: 'Deine Antwort …', submitGuess: 'ANTWORT PRÜFEN', submit: 'PRÜFEN', exit: 'SPIEL BEENDEN',
        asof: 'Stand: {d}', source: 'Quelle: {s}',
        correct: 'RICHTIG!', isRank: '{name} ist #{r} auf der Liste', bonusIncl: 'inkl. {m}× Bonus der letzten Runde',
        notOnList: 'NICHT AUF DER LISTE', tryAgain: 'NOCHMALS VERSUCHEN',
        outside: '{name} ist #{r} – ausserhalb deiner Top {max}', notTop: '«{name}» ist nicht in den Top 100',
        oneMore: '{text}. Noch ein Versuch!',
        roundDone: 'RUNDE BEENDET', totalPts: 'Gesamtpunkte', nextRound: 'NÄCHSTE RUNDE', viewFinal: 'ENDSTAND ANZEIGEN',
        gameOver: 'SPIEL VORBEI', backMenu: 'ZURÜCK ZUM MENÜ',
        everyoneReads: 'Alle lesen die Frage. Dann geht das Handy reihum – eine Antwort pro Spieler.',
        letsGo: 'LOS – {name} BEGINNT', passTo: 'GIB DAS HANDY AN', ready: 'ICH BIN BEREIT',
        handoffInfo: 'Spieler {i} von {n} – Runde {r} / {rounds}. Alle anderen: nicht spicken!',
        yourAnswer: 'Deine Antwort …',
        onList: 'AUF DER LISTE!', onListText: '«{name}» ist auf der Liste. Rang und Punkte werden aufgedeckt, wenn alle gespielt haben.',
        notCount: '«{text}» zählt nicht. Du hast noch einen Versuch!',
        notCount2: '«{text}» zählt auch nicht. Keine Punkte in dieser Runde.',
        donePass: 'FERTIG – WEITER AN {name}', doneResults: 'FERTIG – RESULTATE ZEIGEN',
        roundResults: 'RUNDENRESULTATE', showAll: 'Ganze Top-100-Liste anzeigen', standingsBtn: 'ZWISCHENSTAND',
        resQuestion: 'Runde {r} / {n}: {q}', resMult: ' ({m}× Punkte)',
        firstTry: '1. Versuch: {t}', beyond: '#{r} – ausserhalb Top {max}', notOnListShort: 'nicht auf der Liste',
        standings: 'ZWISCHENSTAND', afterRound: 'Nach Runde {r} von {n}',
        finalRound: 'LETZTE RUNDE ({m}× PUNKTE)', finalRanking: 'SCHLUSSRANGLISTE',
        roundsPlayed: '{n} Runde(n) gespielt', shareWin: 'teilen sich den Sieg mit {p} Punkten!', wins: 'gewinnt mit {p} Punkten!',
        rematch: 'NOCHMALS (GLEICHE SPIELER)',
        listsSub: '{n} Listen mit je 100 Einträgen – tippe auf eine Liste, um alle Einträge zu sehen',
        listsSubTie: 'Gleichstände teilen sich einen Rang.',
        backLists: 'ZURÜCK ZU DEN LISTEN',
        exitTitle: 'SPIEL BEENDEN?', exitText: 'Willst du das Spiel wirklich beenden? Dein Fortschritt geht verloren.',
        exitYes: 'JA, BEENDEN', exitNo: 'WEITERSPIELEN',
        langHint: 'Antworten werden auf Deutsch, Englisch, Französisch und Italienisch akzeptiert.'
    },
    en: {
        tagline: 'The Ultimate Ranking Game',
        single: 'SINGLE PLAYER', multi: 'MULTIPLAYER', lists: 'LISTS', listsN: 'LISTS ({n})',
        players: 'PLAYERS',
        playersIntro: 'Pass the phone around. Enter every player\'s name – the order below is the turn order.',
        playerName: 'Player name', add: 'ADD',
        playersNext: 'NEXT: GAME SETUP', back: 'BACK',
        maxPlayers: 'Maximum 8 players.', nameTaken: 'That name is already taken.',
        needMore: 'Add at least {n} more player(s) (2–8).',
        nPlayers: '{n} players. Use ▲▼ to change the order.',
        moveUp: 'Move up', moveDown: 'Move down', remove: 'Remove',
        setup: 'GAME SETUP', singleSub: 'Single player', multiSub: 'Multiplayer – {n} players: {names}',
        rounds: 'Number of Rounds', maxRank: 'Maximum Rank (Points Cutoff)',
        maxRankHint: 'Answers ranked below this cutoff count as "not on the list".',
        mode: 'Game Mode', classic: 'CLASSIC', wagwan: 'WAGWAN',
        classicDesc: 'Rank 1 = 1 pt<br>Rank 100 = 100 pts', wagwanDesc: 'Rank 1 = 100 pts<br>Rank 100 = 1 pt',
        lastBonus: 'Last Round Bonus', normal: 'normal', double: 'double points', triple: 'triple points',
        start: 'START PLAYING',
        round: 'ROUND {r} / {n}', pts: '{n} PTS', ptsShort: 'PTS',
        finalBonus: 'FINAL ROUND – {m}× POINTS!', multPts: '{m}× POINTS',
        guessPh: 'Enter your guess…', submitGuess: 'SUBMIT GUESS', submit: 'SUBMIT', exit: 'EXIT GAME',
        asof: 'Data as of: {d}', source: 'Source: {s}',
        correct: 'CORRECT!', isRank: '{name} is #{r} on the list', bonusIncl: '{m}× final round bonus included',
        notOnList: 'NOT ON LIST', tryAgain: 'TRY AGAIN',
        outside: '{name} is #{r} – outside your top {max}', notTop: '"{name}" is not in the top 100',
        oneMore: '{text}. One more guess!',
        roundDone: 'ROUND COMPLETE', totalPts: 'Total Points', nextRound: 'NEXT ROUND', viewFinal: 'VIEW FINAL SCORE',
        gameOver: 'GAME OVER', backMenu: 'BACK TO MENU',
        everyoneReads: 'Everyone reads the question. Then the phone goes round – one answer per player.',
        letsGo: 'LET\'S GO – {name} STARTS', passTo: 'PASS THE PHONE TO', ready: 'I\'M READY',
        handoffInfo: 'Player {i} of {n} – round {r} / {rounds}. No peeking, everyone else!',
        yourAnswer: 'Your answer…',
        onList: 'ON THE LIST!', onListText: '"{name}" is on the list. Your rank and points are revealed after everyone has played.',
        notCount: '"{text}" doesn\'t count. You have one more guess!',
        notCount2: '"{text}" doesn\'t count either. No points this round.',
        donePass: 'DONE – PASS TO {name}', doneResults: 'DONE – SHOW RESULTS',
        roundResults: 'ROUND RESULTS', showAll: 'Show the whole top 100', standingsBtn: 'STANDINGS',
        resQuestion: 'Round {r} / {n}: {q}', resMult: ' ({m}× points)',
        firstTry: '1st try: {t}', beyond: '#{r} – beyond top {max}', notOnListShort: 'not on list',
        standings: 'STANDINGS', afterRound: 'After round {r} of {n}',
        finalRound: 'FINAL ROUND ({m}× POINTS)', finalRanking: 'FINAL RANKING',
        roundsPlayed: '{n} round(s) played', shareWin: 'share the win with {p} points!', wins: 'wins with {p} points!',
        rematch: 'PLAY AGAIN (SAME PLAYERS)',
        listsSub: '{n} lists with 100 entries each – tap one to see all entries',
        listsSubTie: 'Ties share a rank.',
        backLists: 'BACK TO LISTS',
        exitTitle: 'EXIT GAME?', exitText: 'Are you sure you want to exit? Your progress will be lost.',
        exitYes: 'YES, EXIT', exitNo: 'KEEP PLAYING',
        langHint: 'Answers are accepted in English, German, French and Italian.'
    }
};

let LANG = (() => {
    try {
        const s = localStorage.getItem('top100.lang');
        if (s === 'de' || s === 'en') return s;
    } catch (e) { /* ignore */ }
    return 'de';
})();

function t(key, vars) {
    let s = (I18N[LANG] && I18N[LANG][key]) ?? I18N.en[key] ?? key;
    if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
    return s;
}

// Static texts in index.html: data-i18n (text), data-i18n-html (markup), data-i18n-ph (placeholder)
function applyStaticTexts() {
    document.documentElement.lang = LANG;
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
    document.querySelectorAll('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
    document.querySelectorAll('[data-lang]').forEach(el => el.classList.toggle('active', el.dataset.lang === LANG));
}

function setLanguage(lang) {
    LANG = lang === 'en' ? 'en' : 'de';
    try { localStorage.setItem('top100.lang', LANG); } catch (e) { /* ignore */ }
    applyStaticTexts();
    if (typeof onLanguageChanged === 'function') onLanguageChanged();
}

// List texts in the current language
function L(list, field) {
    return (LANG === 'de' && list[field + '_de']) || list[field];
}
