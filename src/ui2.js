
  // ---------- scheda Libero ----------
  function renderFreeLine() {
    const el = $('freeLine'), s = S.session;
    if (el) el.textContent = tr('free.line', s.hands, signedEur(s.net));
  }
  function renderFreeTab() {
    const s = S.session;
    $('freeBar').hidden = s.ended; $('freeSlot').hidden = s.ended; $('freeSummary').hidden = !s.ended;
    $('freeHint').textContent = '';
    if (s.ended) renderSessionSummary();
    renderFreeLine();
  }
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function renderSessionSummary() {
    const sm = sessionSummary(S.session);
    let h = '<p class="outcome-title">' + tr('sum.title') + '</p><ul>' +
      '<li>' + tr('sum.hands') + ': <strong>' + sm.hands + '</strong></li>' +
      '<li>' + tr('sum.result') + ': <strong>' + signedEur(sm.net) + '</strong></li>' +
      '<li>' + tr('sum.right') + ': <strong>' + (sm.pct === null ? '–' : sm.pct + '%') + '</strong>' + (sm.total ? ' (' + tr('sum.of', sm.correct, sm.total) + ')' : '') + '</li></ul>';
    if (!sm.errors.length) h += tr('sum.none', !!sm.hands);
    else h += '<h3>' + tr('sum.errors', sm.errors.length) + '</h3><p class="muted small">' + tr('sum.tap') + '</p>' +
      sm.errors.map(function (e) { return '<details class="sum"><summary>' + esc(e.title) + '</summary><p>' + esc(e.text) + '</p></details>'; }).join('');
    $('freeSummaryBody').innerHTML = h;
  }
  $('btnEndSession').addEventListener('click', function () {
    if (uiPhase !== 'bet' && uiPhase !== 'done') { $('freeHint').textContent = tr('free.finishFirst'); return; }
    S.session.ended = true; save(); renderFreeTab();
    try { window.scrollTo(0, 0); } catch (e) { /* ok */ }
  });
  $('btnNewSession').addEventListener('click', function () {
    S.session = newSession(); save();
    if (uiPhase === 'done') toBet();
    renderFreeTab();
  });

  // ---------- scheda Saldo ----------
  function edgeFor(id) { return TABLES[id].edge; }
  function pct2(x) { const r = Math.round(x * 100) / 100; return (r > 0 ? '+' : r < 0 ? '−' : '') + fmtNum(Math.abs(r), 2); }
  function renderStats() {
    let hands = 0, initial = 0, staked = 0, net = 0, edgeW = 0;
    TABLE_KEYS.forEach(function (k) { const t = S.stats[k]; hands += t.hands; initial += t.initial; staked += t.staked; net += t.net; edgeW += t.initial * edgeFor(k); });
    const P = curP();
    const expectedEdge = initial > 0 ? edgeW / initial : edgeFor(P.tableKey);
    const pctNet = initial > 0 ? net / initial * 100 : 0;
    const k = function (label, val) { return '<div class="kpi"><span class="muted">' + label + '</span><b>' + val + '</b></div>'; };
    $('kpis').innerHTML =
      k(tr('saldo.k.bank'), fmtEur(S.bankroll)) + k(tr('saldo.k.hands'), String(hands)) +
      k(tr('saldo.k.initial'), fmtEur(initial)) + k(tr('saldo.k.staked'), fmtEur(staked)) +
      k(tr('saldo.k.net'), signedEur(net)) + k(tr('saldo.k.pct'), initial > 0 ? signed1(pctNet) + '%' : '–') +
      k(tr('saldo.k.edge'), (expectedEdge < 0 ? '−' : '') + fmtNum(Math.abs(expectedEdge) * 100, 2) + '%') + k(tr('saldo.k.right'), S.score.total ? Math.round(S.score.correct / S.score.total * 100) + '%' : '–');
    const e0 = edgeFor(P.tableKey) * 1000;
    const E = function (key) { return pct2(edgeFor(key) * 100).replace('+', ''); };
    $('edgeBox').innerHTML =
      tr('saldo.edge1', tr(e0 >= 0 ? 'saldo.edgeBank' : 'saldo.edgePlayer'), fmtEur1(Math.abs(e0)), pname(P), !!P.surrender) +
      tr('saldo.edge2', E('venezia'), E('venezia_resa'), E('online'), E('online_noresa')) +
      tr('saldo.edge3', initial > 0, signed1(pctNet), pct2(-expectedEdge * 100));
    renderChart();
    $('optReminder').checked = S.reminder;
  }
  function renderChart() {
    const h = S.history, svg = $('chart');
    if (h.length < 2) { svg.innerHTML = ''; $('chartNote').textContent = tr('saldo.chartNone'); return; }
    const W = 320, H = 150, pad = 8;
    let lo = Math.min.apply(null, h.concat([START_BANK])), hi = Math.max.apply(null, h.concat([START_BANK]));
    if (hi - lo < 1) { hi += 1; lo -= 1; }
    const X = function (i) { return pad + (i / (h.length - 1)) * (W - 2 * pad); };
    const Y = function (v) { return H - pad - ((v - lo) / (hi - lo)) * (H - 2 * pad); };
    let pts = '';
    const step = Math.max(1, Math.floor(h.length / 300));
    for (let i = 0; i < h.length; i += step) pts += X(i).toFixed(1) + ',' + Y(h[i]).toFixed(1) + ' ';
    pts += X(h.length - 1).toFixed(1) + ',' + Y(h[h.length - 1]).toFixed(1);
    svg.innerHTML = '<line class="base" x1="' + pad + '" x2="' + (W - pad) + '" y1="' + Y(START_BANK).toFixed(1) + '" y2="' + Y(START_BANK).toFixed(1) + '"></line><polyline class="line" points="' + pts + '"></polyline>';
    $('chartNote').textContent = tr('saldo.chartNote', fmtEur(START_BANK), fmtEur(hi), fmtEur(lo), fmtEur(h[h.length - 1]), h.length - 1);
  }
  let resetArm = false;
  $('btnResetAll').addEventListener('click', function () {
    if (!resetArm) { resetArm = true; $('resetHint').textContent = tr('saldo.resetArm'); return; }
    resetArm = false; $('resetHint').textContent = tr('saldo.resetDone');
    const keep = { lang: S.lang, profile: S.profile, csm: S.csm, decks: S.decks, showProb: S.showProb, showCount: S.showCount, reminder: S.reminder };
    S = defaults(); Object.keys(keep).forEach(function (kk) { S[kk] = keep[kk]; });
    save(); runBase = 0; if (uiPhase === 'bet' || uiPhase === 'done') toBet(); renderStats();
  });

  // ---------- promemoria a tempo ----------
  let sessionSec = 0, nextRemind = 1800, lastActive = Date.now();
  ['pointerdown', 'keydown', 'touchstart'].forEach(function (ev) { document.addEventListener(ev, function () { lastActive = Date.now(); }, { passive: true }); });
  setInterval(function () {
    if (document.visibilityState !== 'visible' || Date.now() - lastActive > 5 * 60 * 1000) return;
    sessionSec += 15;
    if (S.reminder && sessionSec >= nextRemind) {
      nextRemind += 1800;
      const mins = Math.round(sessionSec / 60);
      $('reminderText').textContent = tr('remind.text', mins, fmtEur(S.bankroll), signedEur(S.bankroll - START_BANK), fmtEur(START_BANK));
      $('reminder').hidden = false;
    }
  }, 15000);
  $('reminderClose').addEventListener('click', function () { $('reminder').hidden = true; });

  // ---------- scheda Esame ----------
  const X = { filter: 'all', n: 0, total: 20, right: 0, q: null, answered: false, byKind: null, wrong: [] };
  function kindName(k) { return tr('ex.kind.' + k); }
  function examSetFilter(f) {
    X.filter = f;
    document.querySelectorAll('#examFilter button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.f === f ? 'true' : 'false'); });
  }
  document.querySelectorAll('#examFilter button').forEach(function (b) { b.addEventListener('click', function () { examSetFilter(b.dataset.f); }); });
  function examStart() {
    X.n = 0; X.right = 0; X.byKind = { hard: [0, 0], soft: [0, 0], pair: [0, 0] }; X.wrong = [];
    $('examStart').hidden = true; $('examEnd').hidden = true; $('examRun').hidden = false;
    examNext();
  }
  function showCards(container, cards, big) {
    container.innerHTML = '';
    const tmp = shown; shown = new Set();
    cards.forEach(function (c) { container.appendChild(cardEl(c, false, false, big)); });
    shown = tmp;
  }
  function examNext() {
    X.n++;
    if (X.n > X.total) { examEnd(false); return; }
    const P = curP();
    const cell = pickCell(P, X.filter, S.errors[P.tableKey]);
    const code = codeOf(P, cell.kind, cell.key, cell.up);
    const extra = cell.kind !== 'pair' && /^[RA]/.test(code) && Math.random() < 0.3;
    const cards = makeCards(P, cell, Math.random, extra);
    const upCard = { rank: pickRank(cell.up, Math.random), suit: randSuit(Math.random) };
    const L = examLegal(P, cards);
    const rec = bestMove(P, cards, cell.up, { canDouble: L.double, canSplit: L.split, canSurrender: L.surrender });
    X.q = { P: P, cards: cards, upCard: upCard, L: L, rec: rec, up: cell.up };
    X.answered = false; X.lastAnswer = null;
    paintExamHead();
    $('examBar').style.width = ((X.n - 1) / X.total * 100) + '%';
    showCards($('qDealer'), [upCard], false);
    showCards($('qHand'), cards, false);
    const hv = handValue(cards);
    paintExamTotal();
    const box = $('qAnswers'); box.innerHTML = '';
    const opts = [['hit', 'hit'], ['stand', 'stand'], ['double', 'double'], ['split', 'split'], ['surrender', 'sur']];
    opts.forEach(function (o) {
      if (!L[o[0]]) return;
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'btn ' + o[1]; b.textContent = ACTION_NAME[o[0]]; b.dataset.a = o[0];
      b.addEventListener('click', function () { examAnswer(o[0]); });
      box.appendChild(b);
    });
    paintExamHint();
    $('qFeedback').hidden = true; $('examNext').hidden = true;
  }
  // Pezzi della domanda che cambiano con la lingua.
  function paintExamHead() { $('examCount').textContent = tr('ex.count', X.n, X.total); $('examScore').textContent = tr('ex.score', X.right); }
  function paintExamTotal() {
    const q = X.q; if (!q) return;
    const hv = handValue(q.cards);
    $('qTotal').innerHTML = tr('hand.txt', hv.total, hv.soft) + (isPair(q.P, q.cards) ? ' <small>' + tr('ex.pair') + '</small>' : '');
  }
  function paintExamHint() {
    const q = X.q; if (!q) return;
    const hv = handValue(q.cards);
    let hint = pname(q.P) + '. ';
    if (q.P.mustHitLow && hv.total <= 11) hint += tr('ex.hintMust');
    else if (q.cards.length > 2) hint += tr('ex.hintMore');
    $('qHint').textContent = hint;
  }
  function paintExamFeedback() {
    const q = X.q; if (!q || !X.answered || !X.lastAnswer) return;
    const a = X.lastAnswer, rec = q.rec, correct = a === rec.action;
    const text = explainChoice(q.P, q.cards, q.upCard.rank, rec, q.L, a, '');
    const fb = $('qFeedback');
    fb.innerHTML = '<p class="verdict">' + (correct ? tr('ex.right', ACTION_NAME[a]) : tr('ex.wrong', ACTION_NAME[rec.action])) + '</p><p>' + text + '</p>';
    $('examNext').textContent = tr(X.n >= X.total ? 'ex.seeResult' : 'ex.next');
  }
  function paintExamLang() {
    paintExamHead(); paintExamTotal(); paintExamHint(); paintExamFeedback();
    document.querySelectorAll('#qAnswers button').forEach(function (b) { b.textContent = ACTION_NAME[b.dataset.a]; });
    if (!$('examEnd').hidden) examEnd(true);
  }
  function examAnswer(a) {
    if (X.answered) return;
    X.answered = true;
    const q = X.q, P = q.P, rec = q.rec, cell = rec.cell;
    const correct = a === rec.action;
    if (correct) X.right++;
    const bucket = X.byKind[cell.kind]; bucket[0]++; if (!correct) bucket[1]++;
    if (!correct) X.wrong.push({ kind: cell.kind, key: cell.key, up: q.up, best: rec.action, chosen: a });
    const k = cellKey(cell.kind, cell.key, q.up);
    const e = S.errors[P.tableKey][k] || (S.errors[P.tableKey][k] = [0, 0]);
    e[0]++; if (!correct) e[1]++;
    save();
    document.querySelectorAll('#qAnswers button').forEach(function (b) { b.disabled = true; if (b.dataset.a === rec.action) b.style.outline = '3px solid #2f9e57'; });
    X.lastAnswer = a;
    const fb = $('qFeedback');
    fb.hidden = false; fb.className = 'box ' + (correct ? 'good' : 'bad');
    paintExamFeedback();
    paintExamHead();
    $('examNext').hidden = false;
    bringIntoView($('examNext'));
    try { $('examNext').focus({ preventScroll: true }); } catch (err) { /* ok */ }
  }
  function examEnd(again) {
    $('examRun').hidden = true; $('examEnd').hidden = false;
    if (!again) { S.exam.series++; if (X.right > S.exam.bestRight) S.exam.bestRight = X.right; save(); }
    let html = '<p class="outcome-title">' + tr('ex.endTitle', X.right, X.total) + '</p>';
    html += '<p>' + tr(X.right === X.total ? 'ex.perfect' : X.right >= 18 ? 'ex.great' : X.right >= 14 ? 'ex.good' : 'ex.more') + tr('ex.record', S.exam.bestRight, X.total) + '</p>';
    html += '<h3>' + tr('ex.byKind') + '</h3><ul>';
    ['hard', 'soft', 'pair'].forEach(function (kd) {
      const b = X.byKind[kd];
      if (b[0]) html += tr('ex.kindLine', kindName(kd), b[0] - b[1], b[0]);
    });
    html += '</ul>';
    if (X.wrong.length) {
      html += '<h3>' + tr('ex.review') + '</h3><ul>' + X.wrong.map(function (w) { return tr('ex.reviewLine', cellTitle(w.kind, w.key, w.up), ACTION_NAME[w.best], ACTION_NAME[w.chosen]); }).join('') + '</ul>';
    }
    $('examSummary').className = 'box ' + (X.right >= 18 ? 'good' : 'note');
    $('examSummary').innerHTML = html;
  }
  $('examGo').addEventListener('click', examStart);
  $('examNext').addEventListener('click', examNext);
  $('examAgain').addEventListener('click', function () { $('examEnd').hidden = true; $('examStart').hidden = false; refreshExamIntro(); });
  function refreshExamIntro() {
    $('examProfile').textContent = tr('ex.profile', pname(curP()), !!curP().surrender, S.exam.series, S.exam.bestRight);
  }

  // ---------- scheda Tabella ----------
  const HARD_ROWS = [['5-8', 8], ['9', 9], ['10', 10], ['11', 11], ['12', 12], ['13', 13], ['14', 14], ['15', 15], ['16', 16], ['17+', 17]];
  const SOFT_ROWS = [['A+2', 13], ['A+3', 14], ['A+4', 15], ['A+5', 16], ['A+6', 17], ['A+7', 18], ['A+8', 19], ['A+9', 20]];
  const PAIR_ROWS = [['2-2', 2], ['3-3', 3], ['4-4', 4], ['5-5', 5], ['6-6', 6], ['7-7', 7], ['8-8', 8], ['9-9', 9], ['10-10', 10], ['A-A', 11]];
  let selCell = null;
  function renderStrat() {
    const P = curP(), T = TABLES[P.tableKey].cells, errs = S.errors[P.tableKey];
    $('tabProfile').textContent = tr('tab.profile', pname(P), !!P.surrender, (TABLES[P.tableKey].edge < 0 ? '−' : '') + fmtNum(Math.abs(TABLES[P.tableKey].edge) * 100, 2));
    const head = '<tr><th scope="col"></th>' + UP_VALUES.map(function (u) { return '<th scope="col" class="upstripe">' + (u === 11 ? 'A' : u) + '</th>'; }).join('') + '</tr>';
    function table(title, kind, rows) {
      let h = '<table class="strat"><caption>' + tr('tab.caption', title) + '</caption><thead>' + head + '</thead><tbody>';
      rows.forEach(function (r) {
        h += '<tr><th scope="row" class="rowh">' + r[0] + '</th>';
        UP_VALUES.forEach(function (u) {
          const code = T[kind][r[1]][u - 2], f = code.charAt(0), alt = code.length > 1 ? code.charAt(2) : '';
          const e = errs[cellKey(kind, r[1], u)], wrong = e ? e[1] : 0;
          const label = tr('tab.cellAria', cellTitle(kind, r[1], u), ACTION_NAME[ACTION_OF[f]], alt ? ACTION_NAME[ACTION_OF[alt]] : '', wrong);
          h += '<td><button type="button" class="cell c-' + f + (wrong >= 2 ? ' hot' : '') + (selCell === kind + ':' + r[1] + ':' + u ? ' sel' : '') + '" data-kind="' + kind + '" data-key="' + r[1] + '" data-up="' + u + '" aria-label="' + label + '">' + tr('L.' + f) +
            (alt ? '<span class="alt" aria-hidden="true">' + tr('L.' + alt) + '</span>' : '') + (wrong ? '<span class="err" aria-hidden="true">' + wrong + '</span>' : '') + '</button></td>';
        });
        h += '</tr>';
      });
      return h + '</tbody></table>';
    }
    $('stratTables').innerHTML = table(tr('tab.hard'), 'hard', HARD_ROWS) + table(tr('tab.soft'), 'soft', SOFT_ROWS) + table(tr('tab.pair'), 'pair', PAIR_ROWS);
    // differenze
    const e1 = fmtNum(TABLES.venezia.edge * 100, 2), e2 = fmtNum(TABLES.online.edge * 100, 2);
    $('diffList').innerHTML = tr('tab.diff1') + tr('tab.diff2') + tr('tab.diff3') + tr('tab.diff4') + tr('tab.diff5') + tr('tab.diff6', e1, e2);
    $('cellDetail').hidden = true; selCell = null;
    renderWorst();
  }
  function renderWorst() {
    const P = curP(), errs = S.errors[P.tableKey];
    const list = Object.keys(errs).map(function (k) { return { k: k, n: errs[k][0], w: errs[k][1] }; }).filter(function (x) { return x.w > 0; }).sort(function (a, b) { return b.w - a.w || b.n - a.n; }).slice(0, 5);
    const box = $('worst');
    if (!list.length) { box.hidden = true; return; }
    box.hidden = false;
    box.innerHTML = '<p><strong>' + tr('tab.worst') + '</strong></p><ul>' + list.map(function (x) {
      const m = /^([hsp])(\d+)-(\d+)$/.exec(x.k);
      const kind = m[1] === 'h' ? 'hard' : m[1] === 's' ? 'soft' : 'pair';
      return tr('tab.worstLine', cellTitle(kind, Number(m[2]), Number(m[3])), x.w, x.n);
    }).join('') + '</ul>';
  }
  $('stratTables').addEventListener('click', function (ev) {
    const b = ev.target.closest ? ev.target.closest('button.cell') : null;
    if (!b) return;
    const P = curP(), kind = b.dataset.kind, key = Number(b.dataset.key), up = Number(b.dataset.up);
    const cell = { kind: kind, key: key, up: up };
    const cards = makeCards(P, cell, function () { return 0; }, false);
    const upRank = pickRank(up, function () { return 0; });
    const L = examLegal(P, cards);
    const rec = bestMove(P, cards, up, { canDouble: L.double, canSplit: L.split, canSurrender: L.surrender });
    const code = rec.code, alt = code.length > 1 ? code.charAt(2) : '';
    let html = '<p class="verdict">' + cellTitle(kind, key, up) + ': ' + ACTION_NAME[ACTION_OF[code.charAt(0)]] + '</p>';
    if (alt) html += '<p><strong>' + tr('tab.ifNot', code.charAt(0) === 'R') + '</strong> ' + ACTION_NAME[ACTION_OF[alt]] + '.</p>';
    html += '<p>' + explainMove(P, cards, upRank, rec, L, '') + '</p>';
    const e = S.errors[P.tableKey][cellKey(kind, key, up)];
    html += '<p class="muted">' + (e ? tr('tab.seen', e[0], e[1]) : tr('tab.unseen')) + '</p>';
    const box = $('cellDetail'); box.hidden = false; box.className = 'box'; box.innerHTML = html;
    selCell = kind + ':' + key + ':' + up;
    document.querySelectorAll('#stratTables .cell.sel').forEach(function (x) { x.classList.remove('sel'); });
    b.classList.add('sel');
    bringIntoView(box);
  });

  // ---------- scheda Conteggio ----------
  function labelKey(b) {
    const k = b.dataset.k;
    if (k === 'ok') b.textContent = tr('c.check');
    else b.setAttribute('aria-label', k === '±' ? tr('c.keySign') : k === '⌫' ? tr('c.keyDel') : k);
  }
  function buildKeypad(keysId, showId, onOk) {
    const box = $(keysId), show = $(showId);
    let val = '';
    function paint() { show.textContent = val === '' ? ' ' : val.replace('-', '−'); }
    ['7', '8', '9', '4', '5', '6', '1', '2', '3', '±', '0', '⌫'].forEach(function (k) {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = k;
      b.dataset.k = k; labelKey(b);
      b.addEventListener('click', function () {
        if (k === '±') val = val.charAt(0) === '-' ? val.slice(1) : '-' + val;
        else if (k === '⌫') val = val.slice(0, -1);
        else if (val.replace('-', '').length < 3) val += k;
        paint();
      });
      box.appendChild(b);
    });
    const ok = document.createElement('button'); ok.type = 'button'; ok.dataset.k = 'ok'; ok.textContent = tr('c.check'); ok.style.gridColumn = '1 / -1'; ok.style.background = 'var(--btn-hit)'; ok.style.color = 'var(--btn-hit-ink)';
    ok.addEventListener('click', function () { if (val === '' || val === '-') return; onOk(parseInt(val, 10)); });
    box.appendChild(ok);
    return { reset: function () { val = ''; paint(); } };
  }
  const flash = { timer: null, cards: [], count: 0 };
  const padA = buildKeypad('cAkeys', 'cAkey', function (n) {
    const ok = n === flash.count;
    $('cAask').hidden = true;
    const res = $('cAres'); res.hidden = false; res.className = 'box ' + (ok ? 'good' : 'bad');
    const list = '<div class="cards-list">' + flash.cards.map(function (c) { const v = hiLo(c.rank); return '<span class="' + (c.suit === '♥' || c.suit === '♦' ? 'red' : '') + '">' + c.rank + c.suit + ' ' + (v > 0 ? '+1' : v < 0 ? '−1' : '0') + '</span>'; }).join('') + '</div>';
    res.innerHTML = '<p class="verdict">' + (ok ? tr('c.e1ok') : tr('c.e1bad', signed(flash.count), signed(n))) + '</p><p>' + tr('c.e1list') + '</p>' + list;
    $('cAgo').disabled = false; $('cAgo').textContent = tr('c.again');
  });
  function paintSpeed() { $('cAspeedTxt').textContent = tr('c.speedTxt', fmtNum(Number($('cAspeed').value) / 10, 1)); }
  $('cAspeed').addEventListener('input', paintSpeed);
  $('cAgo').addEventListener('click', function () {
    clearInterval(flash.timer);
    const n = Number($('cAn').value), per = Number($('cAper').value), ms = Number($('cAspeed').value) * 100 * per;
    const deck = shuffle(buildDeck(1)).slice(0, n);
    flash.cards = deck; flash.count = deck.reduce(function (s, c) { return s + hiLo(c.rank); }, 0);
    $('cAres').hidden = true; $('cAask').hidden = true; $('cAgo').disabled = true; $('cAgo').textContent = tr('c.running');
    padA.reset();
    let i = 0;
    const fl = $('cAflash');
    function tick() {
      fl.innerHTML = '';
      if (i >= deck.length) { clearInterval(flash.timer); $('cAask').hidden = false; return; }
      const tmp = shown; shown = new Set();
      for (let k = 0; k < per && i < deck.length; k++, i++) fl.appendChild(cardEl(deck[i], false, false, true));
      shown = tmp;
    }
    tick();
    flash.timer = setInterval(tick, ms);
    // dopo l'ultima carta, un ultimo passo vuoto apre la domanda
  });
  const cB = { exact: 0, run: 0, decks: 1, text: false };
  const padB = buildKeypad('cBkeys', 'cBkey', function (n) {
    const ok = Math.abs(n - cB.exact) <= 0.5;
    const res = $('cBres'); res.hidden = false; res.className = 'box ' + (ok ? 'good' : 'bad');
    res.innerHTML = '<p class="verdict">' + (ok ? tr('c.e1ok') : tr('c.e2bad')) + '</p><p>' + tr('c.e2res', tr('c.e2decks', signed(cB.run), fmtNum(cB.decks, 1)), signed1(cB.exact), signed(Math.round(cB.exact))) + '</p>';
  });
  function paintConv() { if (cB.text) $('cBq').textContent = tr('c.e2q', signed(cB.run), fmtNum(cB.decks, 1)); }
  function newConv() {
    const run = Math.floor(Math.random() * 31) - 12;
    const decks = (2 + Math.floor(Math.random() * 11)) / 2;
    cB.exact = run / decks;
    cB.run = run; cB.decks = decks; cB.text = true;
    paintConv();
    $('cBq').className = '';
    $('cBres').hidden = true; padB.reset();
  }
  $('cBnew').addEventListener('click', newConv);

  // ---------- scheda Regole ----------
  function renderRules() {
    const P = curP(), v = P.id === 'venezia';
    const e = fmtNum(TABLES[P.tableKey].edge * 100, 2);
    let h = tr('rules.profile', pname(P));
    h += v ? tr('rules.v.list', !!P.surrender) : tr('rules.o.list', !!P.surrender);
    h += tr('rules.edge', e, fmtEur1(TABLES[P.tableKey].edge * 1000));
    h += tr('rules.money');
    $('rulesBody').innerHTML = h;
  }

  // ---------- schede e opzioni ----------
  // Il tavolo è lo stesso nelle schede Gioca e Libero: si sposta nella scheda aperta.
  function placeTable(name) {
    const dst = name === 'libero' ? $('freeSlot') : name === 'gioca' ? $('tab-gioca') : null;
    if (!dst || $('play').parentNode === dst) return;
    dst.appendChild($('play'));
  }
  function showTab(name) {
    TAB_NAMES.forEach(function (n) { $('tab-' + n).hidden = n !== name; });
    document.querySelectorAll('#tabs button').forEach(function (b) { if (b.dataset.tab === name) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
    if (name === 'gioca' || name === 'libero') {
      tabMode = name; placeTable(name);
      if (name === 'libero') { els.feedback.hidden = true; renderFreeTab(); }
      render();
    }
    if (name === 'saldo') renderStats();
    else if (name === 'tabella') renderStrat();
    else if (name === 'regole') renderRules();
    else if (name === 'esame') refreshExamIntro();
    else if (name === 'conta' && !cB.text) newConv();
    try { window.scrollTo(0, 0); } catch (e) { /* ok */ }
  }
  document.querySelectorAll('#tabs button').forEach(function (b) { b.addEventListener('click', function () { showTab(b.dataset.tab); }); });

  function applySettingsUI() {
    const P = curP();
    $('profilo').value = S.profile; $('optCsm').checked = S.csm; $('optProb').checked = S.showProb; $('optCount').checked = S.showCount;
    $('optDecks').value = String(S.decks); $('optReminder').checked = S.reminder;
    $('optCsmRow').hidden = P.id !== 'venezia'; $('optDecksRow').hidden = P.id !== 'online';
    $('optResa').checked = !!S.resa[S.profile];
    $('optResaNote').textContent = tr(P.id === 'venezia' ? 'opt.resaNoteV' : 'opt.resaNoteO');
    $('optCsmNote').textContent = tr(S.csm ? 'opt.csmNoteOn' : 'opt.csmNoteOff');
  }
  $('profilo').addEventListener('change', function () {
    S.profile = $('profilo').value === 'online' ? 'online' : 'venezia'; save(); applySettingsUI();
    if (uiPhase === 'bet') render();
    else say(function () { return tr('say.newRules'); });
    if (!$('tab-tabella').hidden) renderStrat();
    if (!$('tab-regole').hidden) renderRules();
    if (!$('tab-esame').hidden) refreshExamIntro();
  });
  $('optResa').addEventListener('change', function () {
    S.resa[S.profile] = $('optResa').checked; save(); applySettingsUI();
    if (uiPhase === 'bet') render(); else say(function () { return tr('say.newResa'); });
    if (!$('tab-tabella').hidden) renderStrat();
    if (!$('tab-regole').hidden) renderRules();
    if (!$('tab-esame').hidden) refreshExamIntro();
  });
  $('optCsm').addEventListener('change', function () { S.csm = $('optCsm').checked; save(); applySettingsUI(); renderCount(); renderDeckInfo(); });
  $('optDecks').addEventListener('change', function () { S.decks = Number($('optDecks').value) === 8 ? 8 : 6; save(); renderDeckInfo(); });
  $('optProb').addEventListener('change', function () { S.showProb = $('optProb').checked; save(); updateProbPanel(); });
  $('optCount').addEventListener('change', function () { S.showCount = $('optCount').checked; save(); renderCount(); });
  $('optReminder').addEventListener('change', function () { S.reminder = $('optReminder').checked; save(); });

  // ---------- lingua ----------
  function pickLang() {
    let q = null;
    try { q = new URLSearchParams(location.search).get('lang'); } catch (e) { /* vecchi browser */ }
    if (q === 'en' || q === 'it') return { lang: q, forced: true };
    if (S.lang === 'en' || S.lang === 'it') return { lang: S.lang, forced: false };
    const nav = String((navigator.languages && navigator.languages[0]) || navigator.language || '').toLowerCase();
    return { lang: nav.indexOf('it') === 0 ? 'it' : 'en', forced: false };
  }
  // Testi fissi della pagina: gli elementi segnati dalla build (data-i = contenuto, data-ta = attributi).
  function applyStatic() {
    document.documentElement.lang = getLang();
    document.title = tr('page.title');
    document.querySelectorAll('[data-i]').forEach(function (el) {
      const v = tr(el.getAttribute('data-i'));
      if (/[<&]/.test(v)) el.innerHTML = v; else el.textContent = v;
    });
    document.querySelectorAll('[data-ta]').forEach(function (el) {
      el.getAttribute('data-ta').split(';').forEach(function (pair) {
        const k = pair.indexOf(':');
        if (k > 0) el.setAttribute(pair.slice(0, k), tr(pair.slice(k + 1)));
      });
    });
    document.querySelectorAll('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.lang === getLang() ? 'true' : 'false'); });
    document.querySelectorAll('.chip').forEach(function (b) { b.setAttribute('aria-label', tr('bet.chip', b.dataset.chip)); });
  }
  // Tutto ciò che si disegna da programma si rifà nella lingua in uso.
  function applyLang() {
    applyStatic();
    applySettingsUI();
    paintSpeed();
    document.querySelectorAll('.keypad button').forEach(labelKey);
    paintConv();
    $('cAres').hidden = true; $('cBres').hidden = true;
    $('cAgo').textContent = $('cAgo').disabled ? tr('c.running') : (flash.cards.length ? tr('c.again') : tr('c.go'));
    paintSay();
    if (lastFeedback && !els.feedback.hidden) showFeedback(lastFeedback, true);
    if (R && uiPhase === 'done' && !els.outcome.hidden) showOutcome(true);
    render();
    if (!$('tab-saldo').hidden) renderStats();
    if (!$('tab-tabella').hidden) renderStrat();
    if (!$('tab-regole').hidden) renderRules();
    if (!$('tab-esame').hidden) { refreshExamIntro(); paintExamLang(); }
    if (!$('tab-libero').hidden) renderFreeTab();
  }
  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () {
      const l = b.dataset.lang === 'en' ? 'en' : 'it';
      if (l === getLang()) return;
      S.lang = l; save(); setLang(l); applyLang();
    });
  });

  // ---------- avvio ----------
  load();
  const startLang = pickLang();
  setLang(startLang.lang);
  if (startLang.forced) { S.lang = startLang.lang; save(); }
  bet = Math.min(S.lastBet, S.bankroll); if (bet < MIN_BET) bet = 0;
  say(function () { return tr('say.bet'); });
  applyLang();
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () { /* senza uso offline si funziona lo stesso */ }); });
  }
  // Esposto solo per i controlli automatici.
  window.__bj = { state: function () { return S; }, round: function () { return R; }, phase: function () { return uiPhase; }, shoe: function () { return shoe; }, setShoe: function (s) { shoe = s; shoeKey = curP().id + ':' + numDecks(curP()) + ':' + (usesCsm(curP()) ? 'csm' : 'shoe'); } };
})();
