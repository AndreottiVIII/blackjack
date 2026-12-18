
// ---------- spiegazioni in inglese ----------
// Stesse decisioni di core2.js (le mosse non cambiano), ma le frasi sono scritte da capo in inglese britannico, non tradotte parola per parola.
function handLabelEn(cell, cards) {
  if (cell.kind === 'pair') return 'two ' + nameOfPair(cell.key) + (cell.key === 11 ? '' : 's') + ' (' + (cell.key === 11 ? 12 : cell.key * 2) + ' in total)';
  if (cell.kind === 'soft') return 'soft ' + cell.key;
  return String(cell.key);
}
function nameOfCardEn(up) { return up === 11 ? 'an Ace' : up === 8 ? 'an 8' : 'a ' + up; }

function evLineEn(P, cell, up, L) {
  const ev = evOfCell(P, cell.kind, cell.key, up);
  if (!ev) return '';
  const opts = [];
  if (ev[1] !== null) opts.push([ACTION_NAME.hit, ev[1]]);
  if (ev[0] !== null) opts.push([ACTION_NAME.stand, ev[0]]);
  if (ev[2] !== null && (!L || L.double !== false)) opts.push([ACTION_NAME.double, ev[2]]);
  if (ev[3] !== null && cell.kind === 'pair') opts.push([ACTION_NAME.split, ev[3]]);
  if (ev[4] !== null) opts.push([ACTION_NAME.surrender, ev[4]]);
  opts.sort(function (a, b) { return b[1] - a[1]; });
  if (opts.length < 2) return '';
  const money = function (x) { const r = Math.round(x * 10) / 10; return (r > 0 ? '+' : r < 0 ? '−' : '') + '\u2060€' + fmtNum(Math.abs(r), 1); };
  return 'In numbers, every €100 bet in this situation earns on average: ' + opts.map(function (o) { return o[0] + ' ' + money(o[1]); }).join(', ') +
    '. These are averages over many hands: a single hand can go differently.';
}

function noHoleDoubleEn(t, up) {
  return 'With no hole card you do not double ' + t + ' against ' + (up === 11 ? 'an Ace' : 'a 10') + ': the dealer can still make blackjack after you have doubled, and then you lose twice as much (your whole doubled bet). So take a plain hit.';
}

function explainBodyEn(P, cards, upRank, rec, L, whyDouble) {
  const cell = rec.cell, up = cardValue(upRank), d = dealerCardName(upRank);
  const act = rec.action, t = cell.kind === 'pair' ? (cell.key === 11 ? 12 : cell.key * 2) : cell.key;
  const venezia = P.id === 'venezia';
  const parts = [];
  const lbl = handLabelEn(cell, cards);
  const noHole = venezia && (up === 10 || up === 11);
  const why = function () { return whyDouble ? ' (' + lowerFirst(whyDouble) + ')' : ' (you can only double on your first two cards)'; };

  if (cell.kind === 'pair') {
    const v = cell.key;
    const pn = v === 11 ? 'Aces' : v + 's';
    if (act === 'split') {
      if (v === 11) parts.push('You have two Aces: together they are only worth 12. A single Ace starts from 11, the best possible start, and any 10 or picture card makes 21: split. Each split Ace gets one card only.');
      else if (v === 8) parts.push('You have two 8s, which makes 16: the worst total in the game. Two separate 8s each start from 8 and can improve: split' + (P.id === 'online' && up >= 10 ? ' even against ' + d + ' (online the hand ends at once if the dealer has blackjack, so you only risk your first bet).' : ', even though the dealer shows ' + d + '.'));
      else if (v === 9) parts.push('You have two 9s, making 18, and the dealer shows ' + d + '. Against this card a single 9 is a good start: split and play two strong hands rather than one 18 that wins less often here.');
      else if (v === 7) parts.push('You have two 7s, making 14, and the dealer shows ' + d + '. 14 is a weak hand; against this card two hands starting from 7 earn more: split.');
      else if (v === 6) parts.push('You have two 6s, making 12, and the dealer shows ' + d + ': a weak card, so the dealer is likely to bust. Splitting puts two hands in play just when the dealer is in trouble.');
      else if (v === 4) parts.push('You have two 4s, making 8, and the dealer shows ' + d + ': a very weak card, and the dealer busts often. Two hands starting from 4 earn more than a single 8: split.');
      else parts.push('You have two ' + pn + ' (' + t + ' in total) and the dealer shows ' + d + '. Against this card the dealer often ends on 17 or busts, and two hands starting from ' + v + ' earn more than a single ' + t + ': split.');
    } else {
      if (act === 'surrender') parts.push('You have ' + lbl + ' and the dealer shows ' + d + '. Playing this hand, split or not, costs more than half a bet on average. Surrendering costs half a bet: it is the move that loses least. You can only do it as your very first move' + (venezia ? (noHole ? '. Careful: with no hole card, if the dealer has blackjack the surrender does not count and you lose your whole bet' : '') : '') + '.');
      else if (v === 10) parts.push('You have 20 from two 10-value cards: already almost unbeatable. Splitting would ruin a very strong hand: stand.');
      else if (v === 9 && act === 'stand') parts.push(up === 7 ? 'You have two 9s, making 18, and the dealer shows a 7: they probably have 17, so your 18 already wins. Splitting would spoil a good hand: stand.' : 'You have two 9s, making 18, and the dealer shows ' + d + ': a strong card. Two hands of 9 against it would often both lose: keep the 18 and stand.');
      else if (v === 8 && act === 'hit') parts.push('You have two 8s, making 16, and the dealer shows ' + d + '. In Venice you do not split against a 10 or an Ace: you would put two bets out against a strong dealer and, if the dealer has blackjack, you would lose both. Play the 16 as a normal hand: hit.');
      else if (v === 11 && act === 'hit') parts.push('You have two Aces and the dealer shows an Ace. In Venice splitting is not worth it: you would put two bets at risk and, if the dealer has blackjack, you would lose both. Play it as a soft 12: hit.');
      else if (v === 7 && act === 'hit') parts.push('You have two 7s, making 14, and the dealer shows ' + d + ': a strong card. Two hands of 7 would often both end up beaten: play the 14 as a normal hand and hit.');
      else if (v === 6 && act === 'hit') parts.push('You have two 6s, making 12, and the dealer shows ' + d + '. ' + (up === 7 ? 'Against a 7 two hands of 6 are two weak hands: play the 12 and hit.' : 'Two hands of 6 would be two weak hands against a card like this: play the 12 and hit.'));
      else if (v === 5) parts.push('You have two 5s, making 10: an excellent starting point for 20. Do not split (two hands of 5 are much weaker): ' + (act === 'double' ? 'double, as with any 10.' : 'hit.'));
      else if (v === 4) parts.push('You have two 4s, making 8: low, but two hands of 4 are worse. Hit: with 8 you cannot bust.');
      else if (v <= 3) parts.push('You have two ' + v + 's (' + t + ' in total) and the dealer shows ' + d + '. Splitting earns little here: play the ' + t + ' as a normal hand and hit; with ' + t + ' you cannot bust.');
      else parts.push('You have ' + lbl + ' and the dealer shows ' + d + '. Splitting is not worth it here: play the hand as a normal total (' + ACTION_NAME_LOW[act] + ').');
    }
    if (v === 5 && noHole && act === 'hit') parts.push(noHoleDoubleEn(10, up));
    return parts.join(' ');
  }

  // ----- hands without a split -----
  if (act === 'surrender' && venezia) {
    parts.push('You have ' + lbl + ' and the dealer shows ' + d + '. Surrendering costs half a bet; playing this hand costs more on average. You can only do it as your very first move, on your first two cards' + (noHole ? '. Careful: with no hole card, if the dealer has blackjack the surrender does not count and you lose your whole bet' : '') + '.');
  } else if (act === 'surrender') {
    parts.push('You have ' + lbl + ' and the dealer shows ' + d + '. This is one of the worst situations: hitting or standing loses more than half a bet on average. Surrendering costs exactly half a bet, so here it is the move that loses least. You can only do it as your very first move.');
  } else if (act === 'double') {
    if (cell.kind === 'hard') {
      parts.push('You have ' + t + ': with just one more card you have a good chance of reaching ' + Math.min(21, t + 10) + ' (any 10 or picture card will do), and the dealer shows ' + d + ', a ' + dealerWord(up) + ' card. When you are ahead it pays to put twice as much on the table: double. You will get one card only.');
      if (t === 11 && venezia) parts.push('Against a 2 to 9 you double; against a 10 or an Ace you do not (see below).');
    } else {
      parts.push('You have ' + lbl + ': the Ace protects you from busting, so one more card cannot make you lose straight away. The dealer shows ' + d + ', a weak card: this is the moment to double. You will get one card only' + (rec.code.charAt(2) === 'S' ? ' (if you cannot double, stand on ' + t + ').' : ' (if you cannot double, hit).'));
    }
  } else if (act === 'hit') {
    if (cell.kind === 'hard' && t <= 11) {
      parts.push('You have ' + t + ': whatever card comes, you stay on 21 or less. Hitting is risk-free and you can only improve.' + (t >= 10 ? ' With ' + t + ' a 10 or picture card takes you very close to 21.' : ''));
      if (rec.code.charAt(0) === 'R' && rec.fallback) parts.push('Doubling would be even better here, but it is not possible now' + why() + ': so hit.');
      else if (t >= 9 && t <= 11 && noHole && t >= 10) parts.push(noHoleDoubleEn(t, up));
      else if (t >= 9 && t <= 11 && up >= 10 && !venezia) parts.push('Against ' + d + ' the dealer is strong: a plain hit earns more than doubling.');
      else if (t === 9 && (up === 2 || up >= 7)) parts.push('Against ' + d + ' doubling earns less than a plain hit.');
    } else if (cell.kind === 'hard' && t === 12 && up <= 3) {
      parts.push('You have 12 and the dealer shows ' + d + '. It is a weak card, but with 12 you only bust by drawing a 10 or picture card (4 card types out of 13). The risk is small and 12 is worth little: hitting is better here.');
    } else if (cell.kind === 'hard') {
      parts.push('You have ' + t + ' and the dealer shows ' + d + ': a strong card, and the dealer has a good chance of reaching 17 or more. Standing on ' + t + ' loses almost every time, so it pays to take the risk and hit.');
      if (rec.code.charAt(0) === 'A' && rec.fallback) parts.push('As a first move you could also surrender (it costs half a bet): now that it is no longer possible, hit.');
      if (venezia && !P.surrender) {
        const on = codeOf(PROFILES.online, 'hard', t, up);
        if (on && on.charAt(0) === 'A') parts.push('Online you surrender here (losing half your bet); in Venice surrender does not exist, so you hit.' + (noHole ? ' What is more, with no hole card the dealer showing ' + d + ' can still have blackjack, which makes the hand even worse.' : ''));
      }
    } else { // soft
      if (t === 18) parts.push('You have soft 18 and the dealer shows ' + d + ': a strong card, and the dealer often reaches 19 or 20. With the flexible Ace one more card cannot bust you, so try to improve.');
      else parts.push('You have soft ' + t + ': the Ace can drop from 11 to 1, so one more card is safe from busting. ' + (t === 17 ? 'Even soft 17 should be improved: it is a low total and only wins if the dealer busts, while with one more card you can climb at no risk.' : t + ' is not much to win with: hit.'));
      if (rec.code.charAt(0) === 'R' && rec.fallback) parts.push('Doubling would be even better here, but it is not possible now' + why() + ': so hit.');
    }
  } else if (act === 'stand') {
    if (cell.kind === 'hard' && t >= 17) {
      if (t === 21) parts.push('You have 21: the maximum. Stand.');
      else parts.push('You have ' + t + ': a good total. From ' + t + ' any card from ' + (22 - t) + ' upwards would bust you, so one more card is too big a risk. Stand, whatever the dealer shows (now ' + d + ').');
    } else if (cell.kind === 'hard') {
      parts.push('You have ' + t + ' and the dealer shows ' + d + ': a weak card. The dealer has to draw until reaching at least 17 and has a good chance of busting, so stand and let them make the mistake.');
    } else {
      if (t >= 19) parts.push('You have soft ' + t + ': a high total. Stand and keep your advantage.');
      else if (rec.code.charAt(0) === 'R') parts.push('You have soft 18 and the dealer shows ' + d + ': against a weak card doubling earns more, but it is not possible now' + (whyDouble ? ' (' + lowerFirst(whyDouble) + ')' : '') + ': so stand, 18 often wins.');
      else parts.push('You have soft 18 and the dealer shows ' + d + ': against this card 18 often wins. Stand.');
    }
  }
  return parts.join(' ');
}

function whyWorseEn(P, cell, up, chosen, best) {
  const venezia = P.id === 'venezia', noHole = venezia && up >= 10;
  const name = nameOfCardEn(up);
  const soft = cell.kind === 'soft';
  const t = cell.kind === 'pair' ? (cell.key === 11 ? 12 : cell.key * 2) : cell.key;
  const v = cell.kind === 'pair' ? cell.key : 0;
  const hand = soft ? 'soft ' + t : String(t);
  const pn = v === 11 ? 'Ace' : String(v);
  const risk = (!soft && t >= 12) ? ' From ' + t + ' you bust with ' + bustRanks(t) + ' cards out of 13.' : '';
  const W = ACTION_NAME[chosen] + ' is worse here: ';
  if (chosen === 'double') {
    if (noHole) return W + 'in Venice the dealer has no hole card, so against ' + name + ' they can still make blackjack after you have doubled, and then you lose twice as much (your whole doubled bet). One extra card does not make up for that risk.';
    if (best === 'stand') return W + 'with ' + hand + ' you already have a good total, and with one more card you risk busting, with no chance to stop.' + risk;
    if (best === 'surrender') return W + 'by doubling you put two bets out in a situation where you already lose more than half of one.';
    if (best === 'split') return W + 'two hands starting from ' + pn + ' earn more than a single double.';
    if (best === 'hit') return W + 'against ' + name + ' the dealer is not weak enough, or your hand is not strong enough: putting twice as much on the table costs more than it earns, and after doubling you cannot draw more cards.' + risk;
    return W + 'after doubling you get one card and no choices: here it is better to keep the bet simple.';
  }
  if (chosen === 'hit') {
    if (best === 'stand') {
      if (soft) return W + hand + ' is already a total that often wins against ' + name + ', and one more card risks making it worse.';
      return up <= 6
        ? W + 'the dealer shows ' + name + ', a weak card that often leads them to bust. If you hit you risk busting first and throwing that advantage away.' + risk
        : W + 'with ' + t + ' your total is already good and hitting risks busting you.' + risk;
    }
    if (best === 'double') return W + 'you are ahead and doubling earns more: with a plain hit you put only one bet out.';
    if (best === 'split') return W + 'two hands starting from ' + pn + ' against ' + name + ' earn more than a single hand of ' + t + '.';
    if (best === 'surrender') return W + 'with ' + hand + ' against ' + name + ' hitting loses more than half a bet on average; surrendering costs exactly half a bet.';
  }
  if (chosen === 'stand') {
    if (best === 'hit') {
      if (soft) return W + 'standing on ' + hand + ' only wins if the dealer busts, and with the flexible Ace one more card cannot bust you: you can only improve.';
      if (t <= 11) return W + 'with ' + t + ' you cannot bust with one card: standing on it is too low a total.';
      return W + 'the dealer shows ' + name + ', a ' + dealerWord(up) + ' card: they have a good chance of reaching 17 or more, and standing on ' + t + ' loses almost every time.';
    }
    if (best === 'double') return W + 'by standing you leave an advantage on the table: doubling is better here.';
    if (best === 'split') return W + 'two hands starting from ' + pn + ' earn more than a single ' + t + '.';
    if (best === 'surrender') return W + 'with ' + hand + ' against ' + name + ' standing loses more than half a bet on average.';
  }
  if (chosen === 'split') {
    if (noHole && (v === 8 || v === 11)) return W + 'in Venice the dealer has no hole card, so against ' + name + ' they can still have blackjack: by splitting you would have two bets out and lose both.';
    if (v === 10) return W + 'splitting two 10s ruins a 20, which wins almost every time.';
    if (v === 5) return W + 'two 5s make 10, ideal for doubling or making 20; two hands of 5 are much weaker.';
    if (v === 4) return W + 'two 4s make 8 and with 8 you cannot bust: two hands of 4 are weaker than a single 8 played well.';
    return W + 'against ' + name + ' two hands starting from ' + pn + ' earn less than playing ' + t + ' as a single hand.';
  }
  if (chosen === 'surrender') return W + 'surrendering always costs half a bet, and here ' + ACTION_NAME_LOW[best] + ' loses less on average.';
  return W + ACTION_NAME_LOW[best] + ' is the move that earns most in this situation.';
}

function insuranceExplainEn(P, shoeCards, tc, usingCount, isEvenMoney) {
  let s = '';
  if (isEvenMoney) {
    s += 'Even money: you collect 1 bet straight away instead of waiting. But blackjack pays 3 to 2 and the dealer has blackjack only about 31% of the time: by refusing you win on average 1.5 × 69% ≈ 1.04 bets, by accepting exactly 1. So on average it is better to refuse (and in Venice the hand is settled after the dealer takes the second card).';
  } else {
    s += 'Insurance pays 2 to 1 and wins only if the dealer has a 10 or picture card under the Ace. To break even, 10-value cards would have to be at least 1 in 3 (33.3%). With 6 full decks they are about 30.9% (96 out of 311): so on average you lose. It is a side bet that the casino pays badly.';
  }
  if (usingCount) {
    s += ' With the true count at ' + fmtNum(tc, 1) + (tc >= 3 ? ' (+3 or more) there are plenty of 10-value cards left: here insurance pays.' : ' (below +3) there are not enough 10-value cards: it does not pay.');
  } else {
    s += ' Only by counting cards (Count tab), with a true count of +3 or more, does this change.';
  }
  return s;
}

function qualityLineEn(dec, result) {
  const allGood = dec.every(function (x) { return x; });
  const many = dec.length > 1, won = result === 'win';
  if (allGood) {
    if (won) return (many ? 'Right choices' : 'Right choice') + ' and the hand won: that is how to play.';
    if (result === 'push') return (many ? 'Right choices' : 'Right choice') + '. The push comes down to the cards.';
    return (many ? 'Right choices' : 'Right choice') + ', but sometimes the cards go against you: in the long run it pays.';
  }
  if (won) return 'You won by luck: there was a choice to avoid. In the long run that move loses.';
  if (result === 'push') return 'A push, but with a choice to avoid: look again at the advice above.';
  return 'There was a choice to avoid: with the right move you had a better chance.';
}
