
// ---------- lingue: tabella dei testi (italiano e inglese) ----------
// Ogni chiave sta in entrambe le lingue (lo controlla un test). Un valore può essere un testo oppure una funzione che costruisce la frase
// per quella lingua (così le frasi fatte a pezzi non sono tradotte parola per parola). Le spiegazioni lunghe delle mosse sono in core_en.js.
let LANG = 'it';
const I18N = {
  it: {
    // --- regole e messaggi del motore ---
    'dc.ace': 'un Asso', 'dc.K': 'un Re (vale 10)', 'dc.Q': 'una Donna (vale 10)', 'dc.J': 'un Fante (vale 10)', 'dc.num': (r) => `un ${r}`,
    'rule.mustHit': 'Con 11 o meno il regolamento obbliga a chiedere carta: non si può restare.',
    'why.dblCards': 'Si raddoppia solo con le prime due carte.',
    'why.dblSplit': 'Dopo una divisione si raddoppia solo con 9, 10 o 11 (Asso = 1).',
    'why.dblVenice': 'A Venezia si raddoppia solo con totale 11 o meno (Asso = 1).',
    'why.dblMoney': 'Non hai abbastanza saldo per raddoppiare.',
    'why.splitRankV': 'A Venezia si dividono solo carte dello stesso rango (Re + Donna no).',
    'why.splitValue': 'Si divide solo con due carte di pari valore.',
    'why.splitMax': 'Hai già 4 mani: non si divide ancora.',
    'why.splitMoney': 'Non hai abbastanza saldo per dividere.',
    // --- pagina e testata ---
    'page.title': 'Allenamento Blackjack',
    'page.desc': 'Allenamento di blackjack con soldi finti: strategia, esame, tabella e conteggio delle carte.',
    'app.title': 'Allenamento Blackjack',
    'app.bankLabel': 'saldo finto',
    'app.rules': 'Regole:',
    'prof.venezia': 'Venezia / Italia',
    'prof.online': 'Online / estero',
    'nav.aria': 'Sezioni',
    'tab.gioca': 'Gioca', 'tab.libero': 'Libero', 'tab.saldo': 'Saldo', 'tab.esame': 'Esame', 'tab.tabella': 'Tabella', 'tab.conta': 'Conta', 'tab.regole': 'Regole',
    'sec.libero': 'Gioco libero', 'sec.saldo': 'Saldo e statistiche', 'sec.esame': 'Esame', 'sec.tabella': 'Tabella della strategia', 'sec.conta': 'Conteggio delle carte', 'sec.regole': 'Regole',
    // --- opzioni del tavolo ---
    'opt.summary': 'Opzioni del tavolo',
    'opt.csm': 'Mescolatrice continua (come ai tavoli normali)',
    'opt.decks': 'Mazzi:', 'opt.decks6': '6 mazzi', 'opt.decks8': '8 mazzi',
    'opt.prob': 'Mostra le probabilità',
    'opt.resa': 'Resa (arrendersi perdendo metà puntata)',
    'opt.count': 'Mostra il conteggio delle carte (Hi-Lo)',
    'opt.resaNoteV': 'Al Casinò di Venezia la resa non c\'è: accendila per allenarti in casinò che la offrono. Se il banco fa blackjack la resa non vale e perdi tutta la puntata.',
    'opt.resaNoteO': 'Resa tardiva: solo come prima mossa, dopo il controllo del blackjack del banco.',
    'opt.csmNoteOn': 'Ogni mano riparte da 6 mazzi completi: contare le carte non serve. È come ai tavoli normali del casinò.',
    'opt.csmNoteOff': 'Sabot (tavoli riservati): 6 mazzi in scarpa, si rimescola a fine mano quando restano circa un mazzo e mezzo (taglio).',
    // --- tavolo ---
    'area.dealer': 'Banco', 'area.you': 'Tu', 'area.you.aria': 'Le tue carte',
    'felt.m1': 'IL BLACKJACK PAGA 3 A 2', 'felt.m2': 'IL BANCO STA SU OGNI 17',
    'bet.label': 'Puntata (soldi finti)',
    'bet.chip': (n) => `Aggiungi ${n} euro`,
    'bet.clear': 'Azzera puntata', 'bet.rebet': 'Ripeti puntata', 'bet.deal': 'Distribuisci',
    'bet.refill': 'Ricarica 1.000 € finti', 'bet.next': 'Prossima mano',
    'bet.hint': (min) => `Puntata minima ${min}. Tocca i gettoni per aggiungere.`,
    'bet.broke': 'Hai finito i soldi finti: ricarica per continuare. (A Venezia ti fermeresti: è proprio il punto.)',
    'bet.single': ' Chi gioca da solo al tavolo deve puntare su almeno due caselle: qui ne giochi una sola per semplicità.',
    'ins.yes': 'Assicurati', 'ins.no': 'No, grazie',
    'ins.evenText': (gain) => `Hai blackjack e il banco mostra un Asso. Vuoi il blackjack alla pari? Incassi subito ${gain} (1 a 1) invece di aspettare il pagamento 3 a 2.`,
    'ins.evenYes': (amt) => `Alla pari (${amt})`, 'ins.evenNo': 'Aspetto il 3 a 2',
    'ins.text': (amt, poor) => `Il banco mostra un Asso. Vuoi assicurarti contro il blackjack? Costa ${amt} (al massimo metà puntata) e paga 2 a 1 se il banco ha blackjack.${poor ? ' Non hai abbastanza saldo.' : ''}`,
    'ins.insYes': (amt) => `Assicurati (${amt})`,
    'insopt.evenYes': 'alla pari', 'insopt.evenNo': 'aspettare il 3 a 2', 'insopt.insYes': 'assicurarti', 'insopt.insNo': 'niente assicurazione',
    'a.hit': 'Carta', 'a.stand': 'Stai', 'a.double': 'Raddoppia', 'a.split': 'Dividi', 'a.surrender': 'Arrenditi',
    'a.surrenderLong': 'Arrenditi (perdi metà puntata)',
    'low.hit': 'chiedere carta', 'low.stand': 'stare', 'low.double': 'raddoppiare', 'low.split': 'dividere', 'low.surrender': 'arrenderti',
    'hint.needDouble': ' Per raddoppiare ti serve altro saldo.', 'hint.needSplit': ' Per dividere ti serve altro saldo.',
    'card.back': 'carta coperta', 'card.second': 'la seconda carta del banco arriva dopo di te',
    'card.aria': (rank, suit) => `${rank} di ${suit}`,
    'suit.s': 'picche', 'suit.h': 'cuori', 'suit.d': 'quadri', 'suit.c': 'fiori',
    'card.ace': 'Asso (1 o 11)',
    'tot.bj': 'Blackjack!',
    'tot.bust': (n) => `${n} <small>sballato</small>`,
    'tot.soft': (n) => `${n} morbido <small>Asso contato 11</small>`,
    'tot.shows': (c) => `mostra ${c}`,
    'tot.bet': (amt) => `puntata ${amt}`,
    'hand.txt': (n, soft) => n + (soft ? ' morbido' : ''),
    'hand.label': (i, n, aces, bet) => `mano ${i} di ${n}${aces ? ' (Asso diviso)' : ''} · ${bet}`,
    'hand.name': (i) => `Mano ${i}: `,
    'res.win': 'vinta', 'res.lose': 'persa', 'res.push': 'pareggio', 'res.blackjack': 'blackjack', 'res.surrender': 'resa', 'res.evenmoney': 'alla pari',
    'deck.csm': 'Mescolatrice continua: a ogni mano si riparte da 6 mazzi completi.',
    'deck.left': (n, total, fresh) => `Carte rimaste nella scarpa: ${n} su ${total}${fresh ? ' (scarpa appena rimescolata)' : ''}`,
    'count.csm': 'Con la mescolatrice continua contare non serve: le carte giocate tornano nel mazzo a ogni mano. Spegnila nelle opzioni per giocare col sabot (tavoli riservati).',
    'count.line': (run, left, tc) => `<p><strong>Conteggio corrente: ${run}</strong> · mazzi rimasti: ${left} · <strong>conteggio reale: ${tc}</strong></p>`,
    'count.example': (amt, units, unit) => `<p class="muted small">Esempio di puntata (solo per esercizio, non un consiglio): ${amt} (${units} unità, con unità = ${unit}). Conteggio reale +1 o meno = 1 unità, poi una in più per ogni punto.</p>`,
    // --- probabilità ---
    'prob.summary': 'Probabilità',
    'prob.live': (a, b) => `Probabilità: banco sballa ${a}, tu sballi ${b}`,
    'prob.dealer': (c) => `Il banco mostra ${c}`, 'prob.dealerBust': 'Il banco sballa',
    'prob.ifHit': 'Se chiedi carta', 'prob.bust': 'Sballi', 'prob.safe': 'Resti a 21 o meno',
    'prob.ifStand': (t) => `Se stai con ${t}`, 'prob.win': 'Vinci', 'prob.push': 'Pareggi', 'prob.lose': 'Perdi',
    'prob.note': (bj) => `Stime sulle carte non ancora viste, per la puntata singola.${bj ? ` Il blackjack del banco (${bj}) è dentro "Perdi".` : ''} Non prevedono la prossima carta e non cambiano il vantaggio del banco.`,
    // --- frasi di gioco ---
    'say.bet': 'Scegli la puntata e tocca Distribuisci.',
    'say.insEven': 'Hai blackjack, ma il banco mostra un Asso: scegli.',
    'say.insAsk': 'Il banco mostra un Asso: vuoi assicurarti?',
    'say.hand': (i, n, total, soft, pair, dealer) => `${n > 1 ? `Mano ${i} di ${n}` : 'La tua mano'}: hai ${total}${soft ? ' morbido' : ''}${pair ? ' (una coppia)' : ''} e il banco mostra ${dealer}. Cosa fai?`,
    'say.peekNo': 'Il banco controlla la carta coperta: niente blackjack. ',
    'say.even': (amt) => `Blackjack alla pari: incassi subito ${amt}.`,
    'say.peekBJ': 'Il banco controlla la carta coperta: ha blackjack. La mano finisce subito, senza scelte da fare.',
    'say.bj': 'Hai blackjack!',
    'say.bjWait': (maybe) => `Hai blackjack! Il banco prende la seconda carta${maybe ? ' e potrebbe averlo anche lui.' : '.'}`,
    'say.hit': (name, card, total, soft, state) => `${name}peschi ${card}${state === 'bust' ? ` e arrivi a ${total}: sballato.` : state === '21' ? ' e hai 21: ti fermi qui.' : `. Ora hai ${total}${soft ? ' morbido' : ''}: cosa fai?`}`,
    'say.stand': (name, total) => `${name}ti fermi a ${total}.`,
    'say.double': (name, bet, card, total, bust) => `${name}raddoppi (puntata ${bet}), peschi ${card} e arrivi a ${total}${bust ? ': sballato.' : '.'}`,
    'say.surrender': (half, hole) => `Ti arrendi: perdi metà puntata (${half}).${hole ? '' : ' Il banco prende la seconda carta: se fa blackjack la resa non vale e perdi tutta la puntata.'}`,
    'say.splitAces': 'Dividi gli Assi: ognuno riceve una sola carta.',
    'say.split': (n) => `Dividi: ora giochi ${n} mani, una alla volta da sinistra.`,
    'say.reveal': (n) => `Il banco scopre la carta coperta: ha ${n}.`,
    'say.second': (n, bj) => `Il banco prende la seconda carta: ha ${n}${bj ? ' (blackjack).' : '.'}`,
    'say.draw': (n) => `Il banco ha meno di 17 e pesca: ora ha ${n}.`,
    'say.newRules': 'Le nuove regole valgono dalla prossima mano.',
    'say.newResa': 'La resa cambia dalla prossima mano.',
    'fb.prefix': (i, n) => `Mano ${i} di ${n}. `,
    'fb.right': (a) => `Scelta giusta: ${a}.`,
    'fb.wrong': (a) => `Scelta da evitare. La mossa giusta era: ${a}.`,
    // --- esito della mano ---
    'out.evenMoney': 'Blackjack alla pari', 'out.evenMoneyD': (amt) => `Hai incassato subito ${amt}.`,
    'out.bj': 'Blackjack!', 'out.bjD': 'Asso + 10 con le prime due carte: sei pagato 3 a 2.',
    'out.surrender': 'Ti sei arreso', 'out.surrenderD': 'Perdi metà puntata.',
    'out.push': 'Pareggio', 'out.pushBJ': 'Blackjack per te e per il banco: nessuno vince.', 'out.pushD': (p) => `Tu e il banco avete ${p}: nessuno vince.`,
    'out.win': 'Hai vinto', 'out.winBust': (d) => `Il banco ha sballato con ${d}. Vinci alla pari.`, 'out.winD': (p, d) => `Hai ${p} contro ${d} del banco. Vinci alla pari.`,
    'out.lose': 'Hai perso', 'out.loseBust': (p) => `Sei andato oltre 21 con ${p}.`,
    'out.loseBJsur': 'Il banco ha blackjack: la resa non vale e perdi tutta la puntata.', 'out.loseBJdbl': 'Il banco ha blackjack: perdi anche il raddoppio.', 'out.loseBJ': 'Il banco ha blackjack.',
    'out.loseD': (d, p) => `Il banco ha ${d} contro il tuo ${p}.`,
    'out.dBJ': 'blackjack', 'out.dBust': (d) => `${d} (sballato)`,
    'out.whyBust': (p) => `sballata con ${p}`, 'out.whyBJ': 'il banco ha blackjack', 'out.whyDBust': (p) => `${p}, il banco sballa`, 'out.whyVs': (p, d) => `${p} contro ${d}`,
    'out.item': (i, res, amt, why) => `<li>Mano ${i}: ${res} ${amt} (${why})</li>`,
    'out.balPos': 'Bilancio positivo', 'out.balNeg': 'Bilancio negativo', 'out.balZero': 'Bilancio in pari',
    'out.multi': (w, l, p, dealer) => `<p>${w} ${w === 1 ? 'vinta' : 'vinte'}, ${l} ${l === 1 ? 'persa' : 'perse'}, ${p} in pareggio. Il banco ha ${dealer}.</p>`,
    'out.bjLossAll': 'A Venezia (nostra assunzione, vedi Regole) col blackjack del banco si perdono tutte le puntate, anche raddoppi e divisioni.',
    'out.insurance': (won, amt) => `Assicurazione: ${won ? 'vinta' : 'persa'} ${amt}.`,
    // --- scheda Libero ---
    'free.intro': 'Gioco libero: nessun commento sulle mosse. Le tue scelte vengono registrate e le trovi nel riepilogo a fine sessione. Le opzioni del tavolo sono nella scheda Gioca.',
    'free.end': 'Fine sessione', 'free.new': 'Nuova sessione',
    'free.line': (n, net) => `Sessione: ${n} ${n === 1 ? 'mano' : 'mani'} · saldo sessione ${net}`,
    'free.finishFirst': 'Finisci prima la mano in corso.',
    'sum.title': 'Riepilogo della sessione', 'sum.hands': 'Mani giocate', 'sum.result': 'Risultato', 'sum.right': 'Scelte giuste (solo decisioni non ovvie)',
    'sum.of': (c, t) => `${c} su ${t}`,
    'sum.none': (played) => `<p><strong>Nessun errore</strong> in questa sessione${played ? ': tutte le scelte erano giuste.' : ' (non hai ancora giocato).'}</p>`,
    'sum.errors': (n) => `Errori (${n})`, 'sum.tap': 'Tocca un errore per leggere la spiegazione.',
    'sum.insTitle': (nat, took, best) => `${nat ? 'Blackjack alla pari' : 'Assicurazione'}: ${took}, meglio ${best}`,
    'sum.insDid': (take, nat) => take ? (nat ? 'hai preso l\'alla pari' : 'hai preso l\'assicurazione') : (nat ? 'hai aspettato il 3 a 2' : 'non ti sei assicurato'),
    'sum.insBest': (take, nat) => take ? (nat ? 'aspettare il 3 a 2' : 'niente assicurazione') : (nat ? 'alla pari' : 'assicurarti'),
    'sum.errTitle': (cell, did, best) => `${cell}: hai fatto ${did}, meglio ${best}`,
    // --- scheda Saldo ---
    'saldo.chart': 'Il tuo saldo, mano per mano', 'saldo.chartAria': 'Grafico del saldo mano per mano',
    'saldo.actions': 'Azioni', 'saldo.reset': 'Azzera tutto',
    'saldo.k.bank': 'Saldo finto', 'saldo.k.hands': 'Mani giocate', 'saldo.k.initial': 'Puntate iniziali', 'saldo.k.staked': 'Messi in gioco in tutto',
    'saldo.k.net': 'Risultato netto', 'saldo.k.pct': 'Il tuo risultato in % delle puntate iniziali', 'saldo.k.edge': 'Vantaggio del banco (gioco perfetto)', 'saldo.k.right': 'Scelte giuste (non ovvie)',
    'saldo.edge1': (who, amt, name, resa) => `<p><strong>Anche giocando perfetto, sul lungo periodo ${who} circa ${amt} ogni 1.000 € puntati con le regole in uso (${name}${resa ? ', con resa' : ', senza resa'}).</strong> Il "puntato" è la puntata iniziale di ogni mano.</p>`,
    'saldo.edgeBank': 'il banco vince', 'saldo.edgePlayer': 'il giocatore vince',
    'saldo.edge2': (a, b, c, d) => `<p class="muted">Vantaggio del banco, tutte le combinazioni: Venezia senza resa ${a}% · Venezia con resa ${b}% · online con resa ${c}% · online senza resa ${d}%. A Venezia la resa non esiste davvero: l'interruttore serve per allenarsi in casinò che la offrono.</p>`,
    'saldo.edge3': (has, pct, perfect) => `<p>Il tuo risultato${has ? ` finora è ${pct}% delle puntate iniziali. Tu, giocando perfetto: in media ${perfect}%.` : ': gioca qualche mano.'} Con poche centinaia di mani la fortuna conta molto più della strategia: il tuo risultato può essere lontanissimo dal teorico, in positivo o in negativo. Una buona strategia non fa vincere: fa perdere il meno possibile. La percentuale di scelte giuste conta solo le decisioni non ovvie (esclusi duro fino a 8, duro 17 o più, morbido 19 o più, e il 21, salvo raddoppio, divisione e resa).</p>`,
    'saldo.chartNone': 'Il grafico compare dopo la prima mano.',
    'saldo.chartNote': (start, hi, lo, now, n) => `Linea tratteggiata: ${start} di partenza. Massimo ${hi}, minimo ${lo}, ora ${now} (dopo ${n} ${n === 1 ? 'mano' : 'mani'}).`,
    'saldo.resetArm': 'Cancella saldo, statistiche, errori e punteggi di questo telefono. Tocca di nuovo "Azzera tutto" per confermare.',
    'saldo.resetDone': 'Tutto azzerato.',
    'safe.h': 'Gioca sicuro',
    'safe.1': 'Decidi prima quanto puoi permetterti di perdere e porta solo quello.',
    'safe.2': 'Fermati quando l\'hai perso: non rincorrere le perdite.',
    'safe.3': 'Nessun sistema di puntata (per esempio raddoppiare dopo ogni sconfitta) cambia il vantaggio del banco.',
    'safe.4': 'Tieni d\'occhio il tempo che passi al tavolo.',
    'safe.phone': 'Telefono Verde Nazionale per le problematiche legate al gioco d\'azzardo (Istituto Superiore di Sanità): <a href="tel:800558822"><strong>800&nbsp;558&nbsp;822</strong></a>.',
    'safe.reminder': 'Promemoria ogni 30 minuti di gioco',
    'safe.reminderNote': 'Un avviso discreto con il tempo passato e il saldo. Qui i soldi sono finti, ma l\'abitudine serve per quando giocherai davvero.',
    'remind.text': (mins, bank, diff, start) => `Stai giocando da circa ${mins} minuti. Saldo finto: ${bank} (risultato ${diff} rispetto ai ${start} di partenza). Se vuoi, fai una pausa.`,
    // --- scheda Esame ---
    'ex.intro': 'Serie da 20 domande: ti mostro la tua mano e la carta del banco, tu scegli la mossa. Nessuna partita: solo la decisione, con la spiegazione subito dopo. Le domande vanno più spesso sulle caselle difficili e su quelle dove sbagli.',
    'ex.filter': 'Tipo di mani', 'f.all': 'Tutte', 'f.hard': 'Dure', 'f.soft': 'Morbide', 'f.pair': 'Coppie',
    'ex.go': 'Comincia la serie', 'ex.dealerShows': 'Banco mostra', 'ex.youHave': 'Tu hai', 'ex.choose': 'Scegli la mossa',
    'ex.next': 'Avanti', 'ex.seeResult': 'Vedi il risultato', 'ex.again': 'Nuova serie',
    'ex.count': (n, total) => `Domanda ${n} di ${total}`, 'ex.score': (n) => `giuste ${n}`,
    'ex.pair': 'coppia',
    'ex.hintMust': 'Con 11 o meno non si può stare.', 'ex.hintMore': 'Hai più di due carte: non si raddoppia e non ci si arrende.',
    'ex.right': (a) => `Giusto: ${a}.`, 'ex.wrong': (a) => `Sbagliato. La mossa giusta era: ${a}.`,
    'ex.profile': (name, resa, series, best) => `Regole in uso: ${name}${resa ? ', con resa' : ', senza resa'}${series ? ` · serie fatte: ${series}, record ${best} su 20` : ''}.`,
    'ex.endTitle': (r, total) => `${r} giuste su ${total}`,
    'ex.perfect': 'Serie perfetta.', 'ex.great': 'Molto bene: pochissimi errori.', 'ex.good': 'Buono, ma ripassa le caselle sbagliate.', 'ex.more': 'Serve ancora allenamento: rivedi la Tabella e rifai la serie.',
    'ex.record': (best, total) => ` Il tuo record è ${best} su ${total}.`,
    'ex.byKind': 'Errori per tipo di mano', 'ex.review': 'Da rivedere',
    'ex.kindLine': (kind, ok, n) => `<li>${kind}: ${ok} giuste su ${n}</li>`,
    'ex.kind.hard': 'mani dure', 'ex.kind.soft': 'mani morbide', 'ex.kind.pair': 'coppie',
    'ex.reviewLine': (cell, best, chosen) => `<li>${cell}: era ${best} (tu: ${chosen})</li>`,
    // --- scheda Tabella ---
    'tab.diff': 'Europa e America: le differenze principali', 'tab.legend': 'Legenda',
    'tab.legendNote': 'Lettera piccola: cosa fare se non puoi raddoppiare o arrenderti.',
    'tab.tip': 'Tocca una casella per leggere la spiegazione. Il pallino rosso con il numero indica quante volte hai sbagliato quella casella.',
    'L.C': 'C', 'L.S': 'S', 'L.R': 'R', 'L.D': 'D', 'L.A': 'A',
    'tab.profile': (name, resa, edge) => `Regole: ${name}${resa ? ', con resa' : ', senza resa'}. Vantaggio del banco giocando perfetto: ${edge}%. Cambia profilo in alto, la resa nelle opzioni della scheda Gioca.`,
    'tab.caption': (title) => `${title} <span class="muted small">(carta del banco in alto)</span>`,
    'tab.hard': 'Mani dure', 'tab.soft': 'Mani morbide (con un Asso)', 'tab.pair': 'Coppie',
    'tab.cellAria': (cell, a, alt, wrong) => `${cell}: ${a}${alt ? `, altrimenti ${alt}` : ''}${wrong ? `. Errori: ${wrong}` : ''}`,
    'tab.diff1': '<li><strong>Carta coperta.</strong> In Europa (Venezia) il banco prende la seconda carta solo dopo che hai giocato. In America il banco ha già due carte e, con un 10 o un Asso, controlla subito se ha blackjack.</li>',
    'tab.diff2': '<li><strong>Blackjack del banco.</strong> In Europa, se esce dopo, perdi tutte le puntate, anche raddoppi e divisioni (nostra assunzione, il regolamento non lo dice). In America la mano finisce subito e perdi solo la puntata iniziale.</li>',
    'tab.diff3': '<li><strong>Raddoppio.</strong> A Venezia solo con totale 11 o meno (Asso = 1; dopo una divisione solo 9, 10, 11). Online con qualsiasi prima coppia di carte.</li>',
    'tab.diff4': '<li><strong>Resa.</strong> A Venezia non esiste (l\'interruttore Resa nelle opzioni serve per allenarsi dove c\'è: lì, senza carta coperta, se il banco fa blackjack la resa non vale e perdi tutta la puntata). Online c\'è la resa tardiva: come prima mossa perdi metà puntata (16 contro 9, 10, Asso; 15 contro 10).</li>',
    'tab.diff5': '<li><strong>Divisione.</strong> A Venezia solo carte dello stesso rango (Re + Donna no). Online basta lo stesso valore (Re + Donna sì).</li>',
    'tab.diff6': (e1, e2) => `<li><strong>Effetti sulla tabella.</strong> A Venezia contro 10 e Asso: 11 non si raddoppia e 8-8 non si divide; Asso-Asso contro Asso non si divide. Online si raddoppia 11 contro 10 e si divide sempre 8-8 e Asso-Asso. Vantaggio del banco giocando perfetto: ${e1}% a Venezia contro ${e2}% online.</li>`,
    'tab.worst': 'Dove sbagli di più',
    'tab.worstLine': (cell, w, n) => `<li>${cell}: ${w} ${w === 1 ? 'errore' : 'errori'} su ${n}</li>`,
    'tab.ifNot': (dbl) => dbl ? 'Se non puoi raddoppiare:' : 'Se non puoi arrenderti:',
    'tab.seen': (n, w) => `Qui hai risposto ${n} ${n === 1 ? 'volta' : 'volte'} e hai sbagliato ${w}.`, 'tab.unseen': 'Non hai ancora incontrato questa casella.',
    'cell.title': (hand, up) => `${hand} contro ${up}`,
    'cell.hard': (k) => `Duro ${k}`, 'cell.soft': (k, rest) => `Morbido ${k} (A+${rest})`, 'cell.pair': (k) => `Coppia ${k === 11 ? 'A-A' : k + '-' + k}`, 'cell.ace': 'Asso',
    // --- scheda Conta ---
    'c.h2': 'Conteggio delle carte (Hi-Lo)',
    'c.warn': '<strong>Attenzione.</strong> Contare le carte è legale, ma il casinò può chiederti di smettere o di lasciare il tavolo. A Venezia i tavoli normali usano la mescolatrice continua: le carte tornano nel mazzo a ogni mano e contare non serve. Il conteggio ha senso solo ai tavoli col sabot (i tavoli riservati).',
    'c.how': 'Come funziona',
    'c.how1': 'Ogni carta che esce cambia un numero, il <strong>conteggio corrente</strong>: carte da 2 a 6 = <strong>+1</strong>; da 7 a 9 = <strong>0</strong>; da 10 a Asso = <strong>−1</strong>.',
    'c.how2': 'Perché: le carte basse che escono lasciano nel mazzo più carte alte, che aiutano il giocatore; le carte alte che escono fanno l\'opposto.',
    'c.how3': 'Il <strong>conteggio reale</strong> è il conteggio corrente diviso i mazzi rimasti. Esempio: conteggio +6 con 3 mazzi rimasti = +2.',
    'c.use': 'A cosa serve',
    'c.use1': '<strong>Puntare di più quando il conteggio reale è alto.</strong> Con il conteggio reale alto nel mazzo restano molte carte da 10 e Asso: escono più blackjack e il banco sballa di più, quindi il giocatore ha un piccolo vantaggio. Si alza la puntata quando il conteggio è alto e si tiene la puntata minima quando è basso. È questo l\'uso principale.',
    'c.use2': '<strong>Le mosse restano quelle della tabella.</strong> L\'unica deviazione che usiamo: assicurazione solo con conteggio reale +3 o più.',
    'c.use3': 'Il vantaggio è piccolo e arriva solo su tante mani, con la scarpa lunga. Non è un modo per vincere ogni sera.',
    'c.use4': 'Esempio di puntata, <strong>solo a scopo di esercizio e non un consiglio</strong>: conteggio reale +1 o meno = puntata minima (1 unità); poi un\'unità in più per ogni punto sopra +1 (+2 = 2 unità, +3 = 3 unità...).',
    'c.e1': 'Esercizio 1: le carte passano una alla volta',
    'c.e1n': 'Quante carte', 'c.e1n52': '52 (un mazzo)', 'c.e1per': 'Per volta', 'c.e1per1': '1 carta', 'c.e1per2': '2 carte',
    'c.e1speed': 'Velocità:', 'c.speedTxt': (s) => `${s} secondi a carta`,
    'c.go': 'Via', 'c.running': 'In corso…', 'c.again': 'Un altro giro',
    'c.ask': 'Quanto è il conteggio corrente?',
    'c.check': 'Controlla', 'c.keySign': 'cambia segno', 'c.keyDel': 'cancella',
    'c.e1ok': 'Giusto!', 'c.e1bad': (real, typed) => `Il conteggio era ${real}, tu hai scritto ${typed}.`, 'c.e1list': 'Le carte, con il loro valore:',
    'c.e2': 'Esercizio 2: dal corrente al reale', 'c.e2start': 'Premi "Nuova domanda".', 'c.new': 'Nuova domanda',
    'c.e2q': (run, decks) => `Conteggio corrente ${run}, mazzi rimasti ${decks}. Quanto è il conteggio reale?`,
    'c.e2decks': (run, decks) => `${run} ÷ ${decks} mazzi`,
    'c.e2bad': 'Non proprio.',
    'c.e2res': (text, exact, rounded) => `${text} = ${exact} (arrotondato: ${rounded}). Va bene un'approssimazione entro mezzo punto.`,
    'c.table': 'Al tavolo',
    'c.tablep': 'Nella scheda Gioca, nelle opzioni, c\'è "Mostra il conteggio": funziona col sabot (Venezia con la mescolatrice continua spenta) e online, e mostra anche un esempio di puntata. Con la mescolatrice continua non c\'è niente da contare.',
    // --- scheda Regole ---
    'rules.profile': (name) => `<p class="muted">Profilo scelto: <strong>${name}</strong>. Cambialo in alto.</p>`,
    'rules.v.list': (resa) => '<ul class="rules">' +
      '<li><strong>Mazzi:</strong> 6 mazzi da 52 carte. Ai tavoli normali la mescolatrice continua rimette le carte nel mazzo a ogni mano (interruttore nelle opzioni). Col sabot (tavoli riservati) si rimescola dopo il taglio, a circa un mazzo e mezzo dalla fine.</li>' +
      '<li><strong>Senza carta coperta:</strong> il banco riceve una sola carta all\'inizio; la seconda arriva solo dopo che tutti hanno giocato. Nessun controllo anticipato del blackjack.</li>' +
      '<li><strong>Banco:</strong> chiede carta fino a 16 e sta con qualsiasi 17, anche morbido.</li>' +
      '<li><strong>Obbligo:</strong> con totale 11 o meno devi chiedere carta (o raddoppiare). Con 21 non si chiede carta.</li>' +
      '<li><strong>Blackjack:</strong> Asso + 10 o figura con le prime due carte, paga 3 a 2 e batte il 21. Gli altri premi sono alla pari. Pareggio: puntata restituita.</li>' +
      '<li><strong>Raddoppio:</strong> solo sulle prime due carte, se il totale contando l\'Asso come 1 è al massimo 11 (quindi tutte le mani morbide da Asso+2 ad Asso+9: esempio ufficiale Asso+8). Dopo una divisione: solo con 9, 10 o 11. Una sola carta in più.</li>' +
      '<li><strong>Divisione:</strong> solo due carte dello stesso rango (Re + Re sì; Re + Donna e 10 + Re no). Fino a 4 mani (tre divisioni). Assi divisi: una carta ciascuno e niente nuova divisione; Asso + 10 dopo la divisione vale 21 normale, pagato alla pari.</li>' +
      '<li><strong>Assicurazione:</strong> quando il banco mostra un Asso, massimo metà puntata, paga 2 a 1. Con le regole senza carta coperta si risolve dopo che il banco prende la seconda carta. Se hai blackjack puoi chiedere il pagamento alla pari subito. Sono quasi sempre sconsigliati: con 6 mazzi le carte da 10 sono circa 30,9% e servirebbe più di 1 su 3.</li>' +
      (resa ? '<li><strong>Resa (interruttore acceso):</strong> a Venezia la resa non esiste: serve per allenarti in casinò che la offrono. Si sceglie solo come prima mossa sulle prime due carte (mai dopo una divisione). Il banco prende comunque la seconda carta: se fa blackjack la resa non vale e perdi tutta la puntata, come nei casinò europei che la offrono; altrimenti perdi metà puntata.</li>' : '<li><strong>Resa:</strong> a Venezia non c\'è (il bottone non compare; puoi accendere l\'interruttore Resa per allenarti altrove).</li>') +
      '<li><strong>Al tavolo:</strong> chi gioca da solo deve puntare su almeno due caselle (qui giochi una casella per semplicità).</li>' +
      '</ul>' +
      '<h3>Fonte e assunzioni</h3>' +
      '<p>Regolamento ufficiale del Casinò di Venezia, pubblicato dal Comune di Venezia (manuale tecnico del Black Jack).</p>' +
      '<ul class="rules"><li><strong>Assunzione nostra:</strong> il regolamento non dice cosa succede a raddoppi e divisioni se il banco fa blackjack. Abbiamo scelto il caso peggiore, comune in Europa: <strong>perdi tutte le puntate</strong>. Se al tavolo fosse diverso, cambierebbero solo poche caselle (11 contro 10 e Asso, 8-8 e A-A contro 10 e Asso).</li>' +
      (resa ? '<li><strong>Resa (interruttore acceso):</strong> se il banco fa blackjack la resa non vale e perdi tutta la puntata, come nei casinò europei che la offrono.</li>' : '') +
      '<li>Le altre scelte di Venezia (regolamento e tavoli riservati) possono cambiare: controlla sempre il regolamento esposto al tavolo.</li></ul>',
    'rules.o.list': (resa) => '<ul class="rules">' +
      '<li><strong>Mazzi:</strong> 6 o 8 mazzi (scegli nelle opzioni), rimescolati quando resta meno di un quarto delle carte.</li>' +
      '<li><strong>Carta coperta:</strong> il banco ha subito due carte. Con un 10 o un Asso controlla il blackjack: se ce l\'ha la mano finisce e perdi solo la puntata iniziale (il tuo blackjack pareggia).</li>' +
      '<li><strong>Banco:</strong> sta con qualsiasi 17, anche morbido.</li>' +
      '<li><strong>Blackjack:</strong> paga 3 a 2.</li>' +
      '<li><strong>Raddoppio:</strong> su qualsiasi prima coppia di carte, anche dopo una divisione. Una sola carta in più.</li>' +
      '<li><strong>Divisione:</strong> carte dello stesso valore (anche Re + Donna), fino a 4 mani. Assi divisi: una carta ciascuno; 21 dopo la divisione paga alla pari.</li>' +
      (resa ? '<li><strong>Resa tardiva:</strong> solo come prima mossa, dopo il controllo del blackjack: perdi metà puntata.</li>' : '<li><strong>Resa:</strong> spenta (interruttore nelle opzioni).</li>') +
      '<li><strong>Assicurazione</strong> con Asso del banco (2 a 1, massimo metà puntata) e blackjack alla pari: sempre sconsigliati, salvo conteggio alto.</li>' +
      '</ul>' +
      '<h3>Fonte e assunzioni</h3>' +
      '<p>Sono le regole "americane" più diffuse nei casinò online e all\'estero: non quelle di un casinò preciso. Controlla sempre le regole del tavolo prima di giocare: piccole differenze cambiano la strategia.</p>',
    'rules.edge': (e, per1000) => `<h3>Vantaggio del banco</h3><p>Giocando sempre la mossa giusta, il banco ha in media un vantaggio di circa <strong>${e}%</strong> sulle puntate iniziali: ${per1000} ogni 1.000 € puntati. Calcolato dal nostro motore sul valore atteso di ogni mano (6 mazzi, strategia per totale).</p>`,
    'rules.money': '<h3>Soldi finti, scelte vere</h3><p>Qui si gioca con 1.000 € finti: serve a imparare le mosse. Nei casinò veri vale il Gioca sicuro (scheda Saldo): Telefono Verde Nazionale per le problematiche legate al gioco d\'azzardo, 800 558 822.</p>'
  },

  en: {
    // --- rules and engine messages ---
    'dc.ace': 'an Ace', 'dc.K': 'a King (worth 10)', 'dc.Q': 'a Queen (worth 10)', 'dc.J': 'a Jack (worth 10)', 'dc.num': (r) => `${r === '8' ? 'an' : 'a'} ${r}`,
    'rule.mustHit': 'With 11 or less the rules oblige you to hit: you cannot stand.',
    'why.dblCards': 'You can only double on your first two cards.',
    'why.dblSplit': 'After a split you can only double on 9, 10 or 11 (Ace = 1).',
    'why.dblVenice': 'In Venice you can only double on a total of 11 or less (Ace = 1).',
    'why.dblMoney': 'You do not have enough balance to double.',
    'why.splitRankV': 'In Venice you can only split cards of the same rank (King + Queen is not allowed).',
    'why.splitValue': 'You can only split two cards of the same value.',
    'why.splitMax': 'You already have 4 hands: no more splitting.',
    'why.splitMoney': 'You do not have enough balance to split.',
    // --- page and header ---
    'page.title': 'Blackjack Trainer',
    'page.desc': 'Blackjack practice with play money: strategy, exam, chart and card counting.',
    'app.title': 'Blackjack Trainer',
    'app.bankLabel': 'play money',
    'app.rules': 'Rules:',
    'prof.venezia': 'Venice / Italy',
    'prof.online': 'Online / abroad',
    'nav.aria': 'Sections',
    'tab.gioca': 'Play', 'tab.libero': 'Free', 'tab.saldo': 'Balance', 'tab.esame': 'Exam', 'tab.tabella': 'Chart', 'tab.conta': 'Count', 'tab.regole': 'Rules',
    'sec.libero': 'Free play', 'sec.saldo': 'Balance and statistics', 'sec.esame': 'Exam', 'sec.tabella': 'Strategy chart', 'sec.conta': 'Card counting', 'sec.regole': 'Rules',
    // --- table options ---
    'opt.summary': 'Table options',
    'opt.csm': 'Continuous shuffling machine (as at normal tables)',
    'opt.decks': 'Decks:', 'opt.decks6': '6 decks', 'opt.decks8': '8 decks',
    'opt.prob': 'Show the odds',
    'opt.resa': 'Surrender (give up and lose half your bet)',
    'opt.count': 'Show the card count (Hi-Lo)',
    'opt.resaNoteV': 'Surrender does not exist at the Casino di Venezia: switch it on to practise for casinos that offer it. If the dealer has blackjack, surrender does not count and you lose your whole bet.',
    'opt.resaNoteO': 'Late surrender: only as your first move, after the dealer has checked for blackjack.',
    'opt.csmNoteOn': 'Every hand starts again from 6 full decks, so counting cards is pointless. This is how normal casino tables work.',
    'opt.csmNoteOff': 'Shoe (private tables): 6 decks in the shoe, reshuffled after the hand once about a deck and a half is left (the cut card).',
    // --- table ---
    'area.dealer': 'Dealer', 'area.you': 'You', 'area.you.aria': 'Your cards',
    'felt.m1': 'BLACKJACK PAYS 3 TO 2', 'felt.m2': 'DEALER STANDS ON ALL 17s',
    'bet.label': 'Bet (play money)',
    'bet.chip': (n) => `Add €${n}`,
    'bet.clear': 'Clear bet', 'bet.rebet': 'Repeat bet', 'bet.deal': 'Deal',
    'bet.refill': 'Add €1,000 play money', 'bet.next': 'Next hand',
    'bet.hint': (min) => `Minimum bet ${min}. Tap the chips to add to your bet.`,
    'bet.broke': 'You have run out of play money: add more to carry on. (In Venice you would have to stop: that is exactly the point.)',
    'bet.single': ' A player on their own at the table has to bet on at least two spots; here you play just one, to keep things simple.',
    'ins.yes': 'Insure', 'ins.no': 'No thanks',
    'ins.evenText': (gain) => `You have blackjack and the dealer shows an Ace. Do you want even money? You collect ${gain} straight away (1 to 1) instead of waiting for the 3 to 2 payout.`,
    'ins.evenYes': (amt) => `Even money (${amt})`, 'ins.evenNo': 'Wait for 3 to 2',
    'ins.text': (amt, poor) => `The dealer shows an Ace. Do you want to insure against blackjack? It costs ${amt} (at most half your bet) and pays 2 to 1 if the dealer has blackjack.${poor ? ' You do not have enough balance.' : ''}`,
    'ins.insYes': (amt) => `Insure (${amt})`,
    'insopt.evenYes': 'even money', 'insopt.evenNo': 'wait for 3 to 2', 'insopt.insYes': 'take insurance', 'insopt.insNo': 'no insurance',
    'a.hit': 'Hit', 'a.stand': 'Stand', 'a.double': 'Double', 'a.split': 'Split', 'a.surrender': 'Surrender',
    'a.surrenderLong': 'Surrender (lose half your bet)',
    'low.hit': 'hitting', 'low.stand': 'standing', 'low.double': 'doubling', 'low.split': 'splitting', 'low.surrender': 'surrendering',
    'hint.needDouble': ' To double you need more balance.', 'hint.needSplit': ' To split you need more balance.',
    'card.back': 'face-down card', 'card.second': 'the dealer\'s second card comes after you have played',
    'card.aria': (rank, suit) => `${rank} of ${suit}`,
    'suit.s': 'spades', 'suit.h': 'hearts', 'suit.d': 'diamonds', 'suit.c': 'clubs',
    'card.ace': 'Ace (1 or 11)',
    'tot.bj': 'Blackjack!',
    'tot.bust': (n) => `${n} <small>bust</small>`,
    'tot.soft': (n) => `soft ${n} <small>Ace counted as 11</small>`,
    'tot.shows': (c) => `shows ${c}`,
    'tot.bet': (amt) => `bet ${amt}`,
    'hand.txt': (n, soft) => (soft ? 'soft ' : '') + n,
    'hand.label': (i, n, aces, bet) => `hand ${i} of ${n}${aces ? ' (split Ace)' : ''} · ${bet}`,
    'hand.name': (i) => `Hand ${i}: `,
    'res.win': 'won', 'res.lose': 'lost', 'res.push': 'push', 'res.blackjack': 'blackjack', 'res.surrender': 'surrendered', 'res.evenmoney': 'even money',
    'deck.csm': 'Continuous shuffling: every hand starts again from 6 full decks.',
    'deck.left': (n, total, fresh) => `Cards left in the shoe: ${n} of ${total}${fresh ? ' (shoe just reshuffled)' : ''}`,
    'count.csm': 'With the continuous shuffling machine there is nothing to count: the cards played go back into the deck every hand. Switch it off in the options to play with the shoe (private tables).',
    'count.line': (run, left, tc) => `<p><strong>Running count: ${run}</strong> · decks left: ${left} · <strong>true count: ${tc}</strong></p>`,
    'count.example': (amt, units, unit) => `<p class="muted small">Example bet (for practice only, not advice): ${amt} (${units} ${units === 1 ? 'unit' : 'units'}, where 1 unit = ${unit}). True count +1 or less = 1 unit, then one more for every point.</p>`,
    // --- odds ---
    'prob.summary': 'Odds',
    'prob.live': (a, b) => `Odds: dealer busts ${a}, you bust ${b}`,
    'prob.dealer': (c) => `The dealer shows ${c}`, 'prob.dealerBust': 'Dealer busts',
    'prob.ifHit': 'If you hit', 'prob.bust': 'You bust', 'prob.safe': 'You stay on 21 or less',
    'prob.ifStand': (t) => `If you stand on ${t}`, 'prob.win': 'You win', 'prob.push': 'Push', 'prob.lose': 'You lose',
    'prob.note': (bj) => `Estimates based on the cards not yet seen, for a single bet.${bj ? ` The dealer's blackjack (${bj}) is included in "You lose".` : ''} They do not predict the next card and do not change the dealer's edge.`,
    // --- game messages ---
    'say.bet': 'Choose your bet and tap Deal.',
    'say.insEven': 'You have blackjack, but the dealer shows an Ace: choose.',
    'say.insAsk': 'The dealer shows an Ace: do you want insurance?',
    'say.hand': (i, n, total, soft, pair, dealer) => `${n > 1 ? `Hand ${i} of ${n}` : 'Your hand'}: you have ${soft ? 'soft ' : ''}${total}${pair ? ' (a pair)' : ''} and the dealer shows ${dealer}. What do you do?`,
    'say.peekNo': 'The dealer checks the hole card: no blackjack. ',
    'say.even': (amt) => `Even money: you collect ${amt} straight away.`,
    'say.peekBJ': 'The dealer checks the hole card: blackjack. The hand ends at once, with no choices to make.',
    'say.bj': 'You have blackjack!',
    'say.bjWait': (maybe) => `You have blackjack! The dealer takes the second card${maybe ? ' and may have one too.' : '.'}`,
    'say.hit': (name, card, total, soft, state) => `${name}you draw ${card}${state === 'bust' ? ` and reach ${total}: bust.` : state === '21' ? ' and have 21: you stop here.' : `. You now have ${soft ? 'soft ' : ''}${total}: what do you do?`}`,
    'say.stand': (name, total) => `${name}you stand on ${total}.`,
    'say.double': (name, bet, card, total, bust) => `${name}you double (bet ${bet}), draw ${card} and reach ${total}${bust ? ': bust.' : '.'}`,
    'say.surrender': (half, hole) => `You surrender: you lose half your bet (${half}).${hole ? '' : ' The dealer takes the second card: if it is blackjack, the surrender does not count and you lose your whole bet.'}`,
    'say.splitAces': 'You split the Aces: each one gets just one card.',
    'say.split': (n) => `You split: now you play ${n} hands, one at a time from the left.`,
    'say.reveal': (n) => `The dealer turns over the hole card: ${n}.`,
    'say.second': (n, bj) => `The dealer takes the second card: ${n}${bj ? ' (blackjack).' : '.'}`,
    'say.draw': (n) => `The dealer has less than 17 and draws: now ${n}.`,
    'say.newRules': 'The new rules apply from the next hand.',
    'say.newResa': 'The surrender setting changes from the next hand.',
    'fb.prefix': (i, n) => `Hand ${i} of ${n}. `,
    'fb.right': (a) => `Right choice: ${a}.`,
    'fb.wrong': (a) => `Not the best choice. The right move was: ${a}.`,
    // --- hand result ---
    'out.evenMoney': 'Even money', 'out.evenMoneyD': (amt) => `You collected ${amt} straight away.`,
    'out.bj': 'Blackjack!', 'out.bjD': 'Ace + 10 on your first two cards: you are paid 3 to 2.',
    'out.surrender': 'You surrendered', 'out.surrenderD': 'You lose half your bet.',
    'out.push': 'Push', 'out.pushBJ': 'Blackjack for you and for the dealer: nobody wins.', 'out.pushD': (p) => `You and the dealer both have ${p}: nobody wins.`,
    'out.win': 'You won', 'out.winBust': (d) => `The dealer bust with ${d}. You win even money.`, 'out.winD': (p, d) => `You have ${p} against the dealer's ${d}. You win even money.`,
    'out.lose': 'You lost', 'out.loseBust': (p) => `You went over 21 with ${p}.`,
    'out.loseBJsur': 'The dealer has blackjack: surrender does not count and you lose your whole bet.', 'out.loseBJdbl': 'The dealer has blackjack: you lose the double as well.', 'out.loseBJ': 'The dealer has blackjack.',
    'out.loseD': (d, p) => `The dealer has ${d} against your ${p}.`,
    'out.dBJ': 'blackjack', 'out.dBust': (d) => `${d} (bust)`,
    'out.whyBust': (p) => `bust with ${p}`, 'out.whyBJ': 'dealer has blackjack', 'out.whyDBust': (p) => `${p}, dealer busts`, 'out.whyVs': (p, d) => `${p} against ${d}`,
    'out.item': (i, res, amt, why) => `<li>Hand ${i}: ${res} ${amt} (${why})</li>`,
    'out.balPos': 'Overall: ahead', 'out.balNeg': 'Overall: behind', 'out.balZero': 'Overall: level',
    'out.multi': (w, l, p, dealer) => `<p>${w} won, ${l} lost, ${p} pushed. The dealer has ${dealer}.</p>`,
    'out.bjLossAll': 'In Venice (our assumption, see Rules) when the dealer has blackjack you lose all your bets, doubles and splits included.',
    'out.insurance': (won, amt) => `Insurance: ${won ? 'won' : 'lost'} ${amt}.`,
    // --- Free tab ---
    'free.intro': 'Free play: no comments on your moves. Your choices are recorded and you will find them in the summary at the end of the session. The table options are in the Play tab.',
    'free.end': 'End session', 'free.new': 'New session',
    'free.line': (n, net) => `Session: ${n} ${n === 1 ? 'hand' : 'hands'} · session balance ${net}`,
    'free.finishFirst': 'Finish the hand in progress first.',
    'sum.title': 'Session summary', 'sum.hands': 'Hands played', 'sum.result': 'Result', 'sum.right': 'Right choices (non-obvious decisions only)',
    'sum.of': (c, t) => `${c} out of ${t}`,
    'sum.none': (played) => `<p><strong>No mistakes</strong> in this session${played ? ': every choice was right.' : ' (you have not played yet).'}</p>`,
    'sum.errors': (n) => `Mistakes (${n})`, 'sum.tap': 'Tap a mistake to read the explanation.',
    'sum.insTitle': (nat, took, best) => `${nat ? 'Even money' : 'Insurance'}: ${took}, better to ${best}`,
    'sum.insDid': (take, nat) => take ? (nat ? 'you took even money' : 'you took insurance') : (nat ? 'you waited for 3 to 2' : 'you did not insure'),
    'sum.insBest': (take, nat) => take ? (nat ? 'wait for 3 to 2' : 'skip insurance') : (nat ? 'take even money' : 'insure'),
    'sum.errTitle': (cell, did, best) => `${cell}: you chose ${did}, better ${best}`,
    // --- Balance tab ---
    'saldo.chart': 'Your balance, hand by hand', 'saldo.chartAria': 'Chart of your balance, hand by hand',
    'saldo.actions': 'Actions', 'saldo.reset': 'Reset everything',
    'saldo.k.bank': 'Play-money balance', 'saldo.k.hands': 'Hands played', 'saldo.k.initial': 'Starting bets', 'saldo.k.staked': 'Total put at stake',
    'saldo.k.net': 'Net result', 'saldo.k.pct': 'Your result as % of starting bets', 'saldo.k.edge': 'Dealer edge (perfect play)', 'saldo.k.right': 'Right choices (non-obvious)',
    'saldo.edge1': (who, amt, name, resa) => `<p><strong>Even playing perfectly, in the long run ${who} about ${amt} for every €1,000 bet under the rules in use (${name}${resa ? ', with surrender' : ', no surrender'}).</strong> "Bet" means the starting bet on each hand.</p>`,
    'saldo.edgeBank': 'the dealer wins', 'saldo.edgePlayer': 'the player wins',
    'saldo.edge2': (a, b, c, d) => `<p class="muted">Dealer edge, all combinations: Venice without surrender ${a}% · Venice with surrender ${b}% · online with surrender ${c}% · online without surrender ${d}%. Surrender does not really exist in Venice: the switch is there to practise for casinos that offer it.</p>`,
    'saldo.edge3': (has, pct, perfect) => `<p>Your result${has ? ` so far is ${pct}% of your starting bets. With perfect play you would average ${perfect}%.` : ': play a few hands.'} Over a few hundred hands luck matters far more than strategy: your result can be a long way from the theoretical one, up or down. Good strategy does not make you win: it makes you lose as little as possible. The percentage of right choices only counts the non-obvious decisions (leaving out hard totals up to 8, hard 17 or more, soft 19 or more and 21, except for doubling, splitting and surrender).</p>`,
    'saldo.chartNone': 'The chart appears after your first hand.',
    'saldo.chartNote': (start, hi, lo, now, n) => `Dashed line: your starting ${start}. High ${hi}, low ${lo}, now ${now} (after ${n} ${n === 1 ? 'hand' : 'hands'}).`,
    'saldo.resetArm': 'This deletes the balance, statistics, mistakes and scores on this device. Tap "Reset everything" again to confirm.',
    'saldo.resetDone': 'Everything has been reset.',
    'safe.h': 'Play safe',
    'safe.1': 'Decide beforehand how much you can afford to lose and take only that.',
    'safe.2': 'Stop when it is gone: do not chase your losses.',
    'safe.3': 'No betting system (such as doubling after every loss) changes the dealer\'s edge.',
    'safe.4': 'Keep an eye on how long you spend at the table.',
    'safe.phone': 'In Italy: the national gambling helpline (Telefono Verde Nazionale, run by the Istituto Superiore di Sanità), free: <a href="tel:800558822"><strong>800&nbsp;558&nbsp;822</strong></a>. Elsewhere, call your national gambling helpline.',
    'safe.reminder': 'Reminder every 30 minutes of play',
    'safe.reminderNote': 'A discreet message with the time played and your balance. The money here is play money, but the habit is worth having for when you play for real.',
    'remind.text': (mins, bank, diff, start) => `You have been playing for about ${mins} minutes. Play-money balance: ${bank} (${diff} compared with the ${start} you started with). Why not take a break?`,
    // --- Exam tab ---
    'ex.intro': 'A series of 20 questions: I show you your hand and the dealer\'s card, and you pick the move. No game: just the decision, with the explanation straight afterwards. Questions come up more often for the hard cells and the ones you get wrong.',
    'ex.filter': 'Type of hand', 'f.all': 'All', 'f.hard': 'Hard', 'f.soft': 'Soft', 'f.pair': 'Pairs',
    'ex.go': 'Start the series', 'ex.dealerShows': 'Dealer shows', 'ex.youHave': 'You have', 'ex.choose': 'Choose your move',
    'ex.next': 'Next', 'ex.seeResult': 'See the result', 'ex.again': 'New series',
    'ex.count': (n, total) => `Question ${n} of ${total}`, 'ex.score': (n) => `right ${n}`,
    'ex.pair': 'pair',
    'ex.hintMust': 'With 11 or less you cannot stand.', 'ex.hintMore': 'You have more than two cards: you cannot double or surrender.',
    'ex.right': (a) => `Correct: ${a}.`, 'ex.wrong': (a) => `Wrong. The right move was: ${a}.`,
    'ex.profile': (name, resa, series, best) => `Rules in use: ${name}${resa ? ', with surrender' : ', no surrender'}${series ? ` · series completed: ${series}, best ${best} out of 20` : ''}.`,
    'ex.endTitle': (r, total) => `${r} right out of ${total}`,
    'ex.perfect': 'Perfect series.', 'ex.great': 'Very good: hardly any mistakes.', 'ex.good': 'Good, but go over the cells you got wrong.', 'ex.more': 'You need more practice: look at the Chart again and redo the series.',
    'ex.record': (best, total) => ` Your best is ${best} out of ${total}.`,
    'ex.byKind': 'Mistakes by type of hand', 'ex.review': 'To review',
    'ex.kindLine': (kind, ok, n) => `<li>${kind}: ${ok} right out of ${n}</li>`,
    'ex.kind.hard': 'hard hands', 'ex.kind.soft': 'soft hands', 'ex.kind.pair': 'pairs',
    'ex.reviewLine': (cell, best, chosen) => `<li>${cell}: it was ${best} (you: ${chosen})</li>`,
    // --- Chart tab ---
    'tab.diff': 'Europe and America: the main differences', 'tab.legend': 'Key',
    'tab.legendNote': 'Small letter: what to do if you cannot double or surrender.',
    'tab.tip': 'Tap a cell to read the explanation. The red dot with a number shows how many times you got that cell wrong.',
    'L.C': 'H', 'L.S': 'S', 'L.R': 'D', 'L.D': 'P', 'L.A': 'R',
    'tab.profile': (name, resa, edge) => `Rules: ${name}${resa ? ', with surrender' : ', no surrender'}. Dealer edge with perfect play: ${edge}%. Change the profile at the top, and surrender in the options of the Play tab.`,
    'tab.caption': (title) => `${title} <span class="muted small">(dealer's card across the top)</span>`,
    'tab.hard': 'Hard hands', 'tab.soft': 'Soft hands (with an Ace)', 'tab.pair': 'Pairs',
    'tab.cellAria': (cell, a, alt, wrong) => `${cell}: ${a}${alt ? `, otherwise ${alt}` : ''}${wrong ? `. Mistakes: ${wrong}` : ''}`,
    'tab.diff1': '<li><strong>Hole card.</strong> In Europe (Venice) the dealer takes the second card only after you have played. In America the dealer already has two cards and, with a 10 or an Ace showing, checks for blackjack straight away.</li>',
    'tab.diff2': '<li><strong>Dealer blackjack.</strong> In Europe, if it comes out afterwards, you lose all your bets, doubles and splits included (our assumption: the rules do not say). In America the hand ends at once and you lose only your starting bet.</li>',
    'tab.diff3': '<li><strong>Doubling.</strong> In Venice only on a total of 11 or less (Ace = 1; after a split only 9, 10, 11). Online on any first two cards.</li>',
    'tab.diff4': '<li><strong>Surrender.</strong> It does not exist in Venice (the Surrender switch in the options is there to practise for places that have it: there, with no hole card, if the dealer has blackjack the surrender does not count and you lose your whole bet). Online there is late surrender: as your first move you lose half your bet (16 against 9, 10, Ace; 15 against 10).</li>',
    'tab.diff5': '<li><strong>Splitting.</strong> In Venice only cards of the same rank (King + Queen no). Online the same value is enough (King + Queen yes).</li>',
    'tab.diff6': (e1, e2) => `<li><strong>Effect on the chart.</strong> In Venice against a 10 and an Ace: you do not double 11 and you do not split 8-8; Ace-Ace against an Ace is not split. Online you double 11 against 10 and always split 8-8 and Ace-Ace. Dealer edge with perfect play: ${e1}% in Venice against ${e2}% online.</li>`,
    'tab.worst': 'Where you go wrong most',
    'tab.worstLine': (cell, w, n) => `<li>${cell}: ${w} ${w === 1 ? 'mistake' : 'mistakes'} out of ${n}</li>`,
    'tab.ifNot': (dbl) => dbl ? 'If you cannot double:' : 'If you cannot surrender:',
    'tab.seen': (n, w) => `Here you have answered ${n} ${n === 1 ? 'time' : 'times'} and got it wrong ${w}.`, 'tab.unseen': 'You have not met this cell yet.',
    'cell.title': (hand, up) => `${hand} against ${up}`,
    'cell.hard': (k) => `Hard ${k}`, 'cell.soft': (k, rest) => `Soft ${k} (A+${rest})`, 'cell.pair': (k) => `Pair ${k === 11 ? 'A-A' : k + '-' + k}`, 'cell.ace': 'Ace',
    // --- Count tab ---
    'c.h2': 'Card counting (Hi-Lo)',
    'c.warn': '<strong>Warning.</strong> Counting cards is legal, but the casino can ask you to stop or to leave the table. In Venice the normal tables use the continuous shuffling machine: the cards go back into the deck every hand and counting is pointless. Counting only makes sense at tables with a shoe (the private tables).',
    'c.how': 'How it works',
    'c.how1': 'Every card that comes out changes a number, the <strong>running count</strong>: cards from 2 to 6 = <strong>+1</strong>; 7 to 9 = <strong>0</strong>; 10 to Ace = <strong>−1</strong>.',
    'c.how2': 'Why: when low cards come out, more high cards are left in the deck, which helps the player; when high cards come out, the opposite happens.',
    'c.how3': 'The <strong>true count</strong> is the running count divided by the decks left. Example: a count of +6 with 3 decks left = +2.',
    'c.use': 'What it is for',
    'c.use1': '<strong>Betting more when the true count is high.</strong> With a high true count the deck is rich in 10s and Aces: more blackjacks come out and the dealer busts more often, so the player has a small edge. You raise your bet when the count is high and keep to the minimum when it is low. This is the main use.',
    'c.use2': '<strong>Your moves stay those of the chart.</strong> The only deviation we use: insurance only with a true count of +3 or more.',
    'c.use3': 'The edge is small and only shows over many hands, with a long shoe. It is not a way to win every night.',
    'c.use4': 'Example bet, <strong>for practice only and not advice</strong>: true count +1 or less = minimum bet (1 unit); then one more unit for every point above +1 (+2 = 2 units, +3 = 3 units...).',
    'c.e1': 'Exercise 1: the cards go by one at a time',
    'c.e1n': 'How many cards', 'c.e1n52': '52 (one deck)', 'c.e1per': 'At a time', 'c.e1per1': '1 card', 'c.e1per2': '2 cards',
    'c.e1speed': 'Speed:', 'c.speedTxt': (s) => `${s} seconds per card`,
    'c.go': 'Go', 'c.running': 'Running…', 'c.again': 'Another round',
    'c.ask': 'What is the running count?',
    'c.check': 'Check', 'c.keySign': 'change sign', 'c.keyDel': 'delete',
    'c.e1ok': 'Correct!', 'c.e1bad': (real, typed) => `The count was ${real}, you wrote ${typed}.`, 'c.e1list': 'The cards, with their values:',
    'c.e2': 'Exercise 2: from running to true', 'c.e2start': 'Press "New question".', 'c.new': 'New question',
    'c.e2q': (run, decks) => `Running count ${run}, decks left ${decks}. What is the true count?`,
    'c.e2decks': (run, decks) => `${run} ÷ ${decks} decks`,
    'c.e2bad': 'Not quite.',
    'c.e2res': (text, exact, rounded) => `${text} = ${exact} (rounded: ${rounded}). An approximation within half a point is fine.`,
    'c.table': 'At the table',
    'c.tablep': 'In the Play tab, in the options, there is "Show the card count": it works with the shoe (Venice with the continuous shuffling machine switched off) and online, and it also shows an example bet. With the continuous shuffling machine there is nothing to count.',
    // --- Rules tab ---
    'rules.profile': (name) => `<p class="muted">Selected profile: <strong>${name}</strong>. Change it at the top.</p>`,
    'rules.v.list': (resa) => '<ul class="rules">' +
      '<li><strong>Decks:</strong> 6 decks of 52 cards. At normal tables a continuous shuffling machine puts the cards back in the deck every hand (switch in the options). With the shoe (private tables) the cards are reshuffled after the cut card, about a deck and a half from the end.</li>' +
      '<li><strong>No hole card:</strong> the dealer gets just one card at the start; the second comes only after everyone has played. There is no early check for blackjack.</li>' +
      '<li><strong>Dealer:</strong> draws up to 16 and stands on any 17, soft ones included.</li>' +
      '<li><strong>Must hit:</strong> with a total of 11 or less you have to hit (or double). With 21 you cannot hit.</li>' +
      '<li><strong>Blackjack:</strong> Ace + 10 or picture card on your first two cards pays 3 to 2 and beats 21. Other wins pay even money. A push returns your bet.</li>' +
      '<li><strong>Doubling:</strong> only on your first two cards, if the total with the Ace counted as 1 is 11 at most (so every soft hand from Ace+2 to Ace+9: the official example is Ace+8). After a split: only on 9, 10 or 11. One extra card only.</li>' +
      '<li><strong>Splitting:</strong> only two cards of the same rank (King + King yes; King + Queen and 10 + King no). Up to 4 hands (three splits). Split Aces: one card each and no further splitting; Ace + 10 after a split counts as a normal 21, paid even money.</li>' +
      '<li><strong>Insurance:</strong> when the dealer shows an Ace, at most half your bet, pays 2 to 1. With the no-hole-card rules it is settled after the dealer takes the second card. If you have blackjack you can ask for even money straight away. Both are almost always a bad idea: with 6 decks the 10-value cards are about 30.9% and you would need more than 1 in 3.</li>' +
      (resa ? '<li><strong>Surrender (switch on):</strong> surrender does not exist in Venice: it is there to practise for casinos that offer it. You choose it only as your first move on your first two cards (never after a split). The dealer still takes the second card: if it is blackjack, the surrender does not count and you lose your whole bet, as in the European casinos that offer it; otherwise you lose half your bet.</li>' : '<li><strong>Surrender:</strong> not available in Venice (the button does not appear; you can switch on the Surrender option to practise elsewhere).</li>') +
      '<li><strong>At the table:</strong> a player on their own has to bet on at least two spots (here you play one spot, to keep things simple).</li>' +
      '</ul>' +
      '<h3>Source and assumptions</h3>' +
      '<p>Official rules of the Casino di Venezia, published by the City of Venice (technical manual for Black Jack).</p>' +
      '<ul class="rules"><li><strong>Our assumption:</strong> the rules do not say what happens to doubles and splits if the dealer has blackjack. We chose the worst case, common in Europe: <strong>you lose all your bets</strong>. If the table did it differently, only a few cells would change (11 against 10 and Ace, 8-8 and A-A against 10 and Ace).</li>' +
      (resa ? '<li><strong>Surrender (switch on):</strong> if the dealer has blackjack the surrender does not count and you lose your whole bet, as in the European casinos that offer it.</li>' : '') +
      '<li>Other Venice choices (rules and private tables) may change: always check the rules posted at the table.</li></ul>',
    'rules.o.list': (resa) => '<ul class="rules">' +
      '<li><strong>Decks:</strong> 6 or 8 decks (choose in the options), reshuffled when less than a quarter of the cards are left.</li>' +
      '<li><strong>Hole card:</strong> the dealer has two cards straight away. With a 10 or an Ace showing they check for blackjack: if they have it the hand ends and you lose only your starting bet (your own blackjack is a push).</li>' +
      '<li><strong>Dealer:</strong> stands on any 17, soft ones included.</li>' +
      '<li><strong>Blackjack:</strong> pays 3 to 2.</li>' +
      '<li><strong>Doubling:</strong> on any first two cards, also after a split. One extra card only.</li>' +
      '<li><strong>Splitting:</strong> cards of the same value (King + Queen too), up to 4 hands. Split Aces: one card each; 21 after a split pays even money.</li>' +
      (resa ? '<li><strong>Late surrender:</strong> only as your first move, after the blackjack check: you lose half your bet.</li>' : '<li><strong>Surrender:</strong> off (switch in the options).</li>') +
      '<li><strong>Insurance</strong> against a dealer\'s Ace (2 to 1, at most half your bet) and even money: always a bad idea, unless the count is high.</li>' +
      '</ul>' +
      '<h3>Source and assumptions</h3>' +
      '<p>These are the most widespread "American" rules in online casinos and abroad: not those of one particular casino. Always check the table rules before you play: small differences change the strategy.</p>',
    'rules.edge': (e, per1000) => `<h3>Dealer edge</h3><p>Playing the right move every time, the dealer has an average edge of about <strong>${e}%</strong> on starting bets: ${per1000} for every €1,000 bet. Calculated by our engine from the expected value of every hand (6 decks, strategy by total).</p>`,
    'rules.money': '<h3>Play money, real choices</h3><p>Here you play with €1,000 of play money: it is for learning the moves. In real casinos the Play safe advice applies (Balance tab): in Italy the Telefono Verde Nazionale gambling helpline, free, 800 558 822, or your national gambling helpline.</p>'
  }
};

function tr(key) {
  const tab = I18N[LANG];
  const v = Object.prototype.hasOwnProperty.call(tab, key) ? tab[key] : I18N.it[key];
  if (typeof v === 'function') return v.apply(null, Array.prototype.slice.call(arguments, 1));
  return v === undefined ? key : v;
}
function setLang(l) {
  LANG = l === 'en' ? 'en' : 'it';
  if (typeof syncNames === 'function') syncNames();
  return LANG;
}
function getLang() { return LANG; }
// Nome del profilo nella lingua in uso.
function pname(P) { return tr('prof.' + P.id); }
