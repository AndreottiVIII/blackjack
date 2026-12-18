'use strict';
// Lingue: stesse chiavi in italiano e inglese; la pagina e le spiegazioni in inglese non devono mostrare parole italiane.
const test = require('node:test');
const assert = require('node:assert/strict');
const { HTML, load, mulberry32 } = require('./helper.js');

// Parole italiane che in inglese non esistono (niente "per", "con", "me"... che hanno anche un senso inglese).
const ITALIAN = /\b(banco|puntata|puntate|mano|mani|saldo|sballa\w*|sballato|raddoppia\w*|dividi\w*|arrenditi|arrendersi|stai|regole|regola|vinto|vinta|vinte|perso|persa|perdi|pareggio|carta|carte|della|degli|delle|nella|nelle|sono|anche|quando|questo|questa|quella|punteggio|mazzi|mazzo|tavolo|resa|casella|caselle|soldi|finti|finto|gioca|giusta|giuste|sbagliato|errori|errore|scelta|scelte|contro|molto|ancora|sempre|invece)\b|[àèéìòù]/i;
function italianIn(text) { const m = ITALIAN.exec(text); return m ? m[0] : null; }

function tags(re, s) { const out = []; let m; while ((m = re.exec(s))) out.push(m); return out; }

test('ogni chiave esiste in italiano e in inglese (e dello stesso tipo)', () => {
  const A = load();
  const it = Object.keys(A.I18N.it).sort(), en = Object.keys(A.I18N.en).sort();
  assert.deepEqual(it.filter(k => !en.includes(k)), [], 'mancano in inglese');
  assert.deepEqual(en.filter(k => !it.includes(k)), [], 'mancano in italiano');
  for (const k of it) assert.equal(typeof A.I18N.it[k], typeof A.I18N.en[k], k);
});

test('ogni chiave usata nella pagina (data-i, data-ta) esiste nelle due lingue', () => {
  const A = load();
  const used = new Set();
  tags(/data-i="([\w.]+)"/g, HTML).forEach(m => used.add(m[1]));
  tags(/data-ta="([^"]+)"/g, HTML).forEach(m => m[1].split(';').forEach(p => used.add(p.slice(p.indexOf(':') + 1))));
  tags(/\btr\('([\w.]+)'/g, HTML).forEach(m => { if (!m[1].endsWith('.')) used.add(m[1]); });
  assert.ok(used.size > 100);
  for (const k of used) { assert.ok(k in A.I18N.it, 'it: ' + k); assert.ok(k in A.I18N.en, 'en: ' + k); }
  assert.ok(!/\{\{[\w.]+\}\}/.test(HTML), 'segnaposto non sostituiti');
});

test('pagina in inglese: nelle schede principali nessuna parola italiana', () => {
  const A = load();
  A.setLang('en');
  try {
    // si simula la pagina in inglese: ogni elemento con data-i prende il testo inglese, ogni attributo con data-ta pure
    let page = HTML.replace(/<script>[\s\S]*<\/script>/, '').replace(/<style>[\s\S]*<\/style>/, '');
    page = page.replace(/<([a-zA-Z][\w-]*)([^<>]*?)\sdata-i="([\w.]+)"([^<>]*)>[\s\S]*?<\/\1>/g, (m, tag, a, k, b) => '<' + tag + a + b + '>' + A.tr(k) + '</' + tag + '>');
    page = page.replace(/<([a-zA-Z][\w-]*)([^<>]*?)\sdata-ta="([^"]+)"([^<>]*)>/g, (m, tag, a, list, b) => {
      let attrs = a + b;
      list.split(';').forEach(pair => { const i = pair.indexOf(':'); attrs = attrs.replace(new RegExp(pair.slice(0, i) + '="[^"]*"'), pair.slice(0, i) + '="' + A.tr(pair.slice(i + 1)).replace(/"/g, '&quot;') + '"'); });
      return '<' + tag + attrs + '>';
    });
    page = page.replace(/<title>[^<]*<\/title>/, '<title>' + A.tr('page.title') + '</title>');
    // testi visibili e attributi leggibili (aria-label, title, alt, content della descrizione)
    const visible = page.replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, ' ');
    const attrs = tags(/\s(?:aria-label|title|alt|content)="([^"]*)"/g, page).map(m => m[1]).join(' ');
    // il nome del Telefono Verde Nazionale e dell'Istituto è un nome proprio: si toglie
    const text = (visible + ' ' + attrs).replace(/Telefono Verde Nazionale|Istituto Superiore di Sanità|Casino di Venezia/g, ' ');
    assert.equal(italianIn(text), null, 'parola italiana nella pagina EN: ' + italianIn(text) + ' ... ' + (text.match(new RegExp('.{30}' + (italianIn(text) || 'zzz') + '.{30}', 'i')) || [''])[0]);
    assert.match(page, /<title>Blackjack Trainer<\/title>/);
    assert.match(page, /Telefono Verde Nazionale/);
    assert.match(page, /800&nbsp;558&nbsp;822/);
    assert.match(page, /your national gambling helpline/);
  } finally { A.setLang('it'); }
});

test('testi dinamici in inglese (tabella delle lingue): nessuna parola italiana', () => {
  const A = load();
  A.setLang('en');
  try {
    const bad = [];
    for (const [k, v] of Object.entries(A.I18N.en)) {
      const samples = typeof v === 'function' ? [v(1, 2, 3, 4, 5, 6), v(2, 1, true, false, 'bust', 'x'), v('a', 'b', 'c', 'd', 'e', 'f')] : [v];
      for (const s of samples) {
        const w = italianIn(String(s).replace(/Telefono Verde Nazionale|Istituto Superiore di Sanità|Casino di Venezia/g, ' '));
        if (w) bad.push(k + ': ' + w);
      }
    }
    assert.deepEqual(bad, []);
    assert.equal(A.fmtEur(1000), '€1,000'); assert.equal(A.fmtEur(-12.5), '−€12.50'); assert.equal(A.fmtNum(0.52, 2), '0.52');
  } finally { A.setLang('it'); }
  assert.equal(A.fmtEur(1000), '1.000 €'); assert.equal(A.fmtNum(0.52, 2), '0,52');
});

test('spiegazioni in inglese: ogni casella e ogni scelta, senza italiano e con le stesse regole', () => {
  const A = load();
  A.setLang('en');
  try {
    const rng = mulberry32(11);
    let n = 0;
    for (const key of A.TABLE_KEYS) {
      const P = key === 'venezia' ? A.PROFILES.venezia : key === 'venezia_resa' ? A.makeProfile('venezia', true) : key === 'online' ? A.PROFILES.online : A.makeProfile('online', false);
      for (const c of A.allCells(P, 'all')) {
        const cards = A.makeCards(P, c, rng, false);
        const L = A.examLegal(P, cards);
        const rec = A.bestMove(P, cards, c.up, { canDouble: L.double, canSplit: L.split, canSurrender: L.surrender });
        const upRank = c.up === 11 ? 'A' : c.up === 10 ? 'K' : String(c.up);
        for (const chosen of ['hit', 'stand', 'double', 'split', 'surrender']) {
          if (!L[chosen]) continue;
          const t = A.explainChoice(P, cards, upRank, rec, L, chosen, '');
          assert.equal(italianIn(t), null, key + ' ' + JSON.stringify(c) + ' ' + chosen + ': ' + t);
          assert.ok(t.length > 40);
          if (chosen !== rec.action) assert.match(t, new RegExp('^' + A.ACTION_NAME[chosen] + ' is worse here: '));
          assert.ok(((t.match(/every €100 bet/g) || []).length) <= 1);
          n++;
        }
        assert.equal(italianIn(A.cellTitle(c.kind, c.key, c.up)), null);
      }
    }
    assert.ok(n > 1000);
    // frasi del motore
    assert.equal(A.dealerCardName('A'), 'an Ace'); assert.equal(A.dealerCardName('8'), 'an 8'); assert.equal(A.dealerCardName('K'), 'a King (worth 10)');
    assert.match(A.insuranceExplain(A.PROFILES.venezia, null, 0, false, false), /Insurance pays 2 to 1/);
    assert.match(A.insuranceExplain(A.PROFILES.venezia, null, 0, false, true), /Even money/);
    assert.match(A.outcomeQualityLine(false, [false], 'lose'), /choice to avoid/);
    assert.equal(A.outcomeQualityLine(true, [false], 'lose'), '');
    assert.match(A.ACTION_NAME.hit, /Hit/);
  } finally { A.setLang('it'); }
  assert.equal(A.ACTION_NAME.hit, 'Carta');
});

test('le mosse consigliate non dipendono dalla lingua', () => {
  const A = load();
  const P = A.PROFILES.venezia, rng = mulberry32(5);
  const picks = [];
  for (let i = 0; i < 60; i++) {
    const c = A.pickCell(P, 'all', {}, rng);
    const cards = A.makeCards(P, c, rng, false), L = A.examLegal(P, cards);
    picks.push([cards, c.up, L]);
  }
  const run = () => picks.map(([cards, up, L]) => A.bestMove(P, cards, up, { canDouble: L.double, canSplit: L.split, canSurrender: L.surrender }).action).join(',');
  const itRes = run(); A.setLang('en'); const enRes = run(); A.setLang('it');
  assert.equal(itRes, enRes);
});

test('salvataggio: il campo lingua è facoltativo (i salvataggi vecchi restano validi) e i riepiloghi salvati si rileggono in inglese', () => {
  assert.match(HTML, /if \(s\.lang === 'en' \|\| s\.lang === 'it'\) S\.lang = s\.lang;/);
  assert.match(HTML, /const SCHEMA = 1|SCHEMA = 1/, 'versione del salvataggio invariata');
  const A = load();
  const P = A.PROFILES.venezia;
  const cards = [{ rank: '10', suit: '♠' }, { rank: '5', suit: '♥' }];
  const L = { hit: true, stand: true, double: false, split: false, surrender: false };
  const rec = A.bestMove(P, cards, 10, { canDouble: false, canSplit: false, canSurrender: false });
  const s = A.newSession();
  A.sessionAddDecision(s, { correct: false, obvious: false, err: A.makeErrorEntry(P, cards, 'K', rec, L, 'stand', A.whyNot({ P, hands: [{ cards: [1, 2, 3], bet: 1 }], active: 0, free: 100 }, 'double')) });
  A.sessionAddDecision(s, { correct: false, obvious: false, err: { ins: true, p: 'venezia', take: true, nat: false, useCount: false, tc: 0 } });
  A.setLang('en');
  try {
    const sm = A.sessionSummary(s);
    assert.equal(sm.errors.length, 2);
    sm.errors.forEach(e => { assert.equal(italianIn(e.title + ' ' + e.text), null, e.title + ' ' + e.text); });
    assert.match(sm.errors[0].title, /Hard 15 against 10: you chose Stand/);
    assert.match(sm.errors[1].title, /Insurance: you took insurance, better to skip insurance/);
  } finally { A.setLang('it'); }
});
