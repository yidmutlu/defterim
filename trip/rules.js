// Defterim — what belongs to French in more.js: why an answer is wrong, and words that sound alike.
// A rule speaks only when it is sure; otherwise it stays silent. {…} can be tapped to hear it.
window.TRIP_RULES = (() => {
  const SETS = [['un', 'une', 'des'], ['le', 'la', 'les'], ['ce', 'cette', 'ces'], ['mon', 'ma', 'mes'], ['ton', 'ta', 'tes'], ['son', 'sa', 'ses'], ['du', 'de la', 'des'], ['au', 'à la', 'aux'], ['quel', 'quelle', 'quels'], ['tout', 'toute', 'tous']];
  const AVOIR = 'ai as a avons avez ont'.split(' '), ETRE = 'suis es est sommes êtes sont'.split(' '), full = { 'l’': ['le', 'la'], 'j’': ['je'], 'd’': ['de'], 'n’': ['ne'], 'm’': ['me'], 't’': ['te'], 's’': ['se'], 'c’': ['ce'], 'qu’': ['que'] };
  return {
    tenses: ['the present', 'the passé composé', 'the imparfait', 'the future', 'the conditional', 'the subjunctive'],
    who: ['je', 'tu', 'il', 'nous', 'vous', 'ils'], person: { je: [0], 'j’': [0], tu: [1], il: [2], elle: [2], on: [2], nous: [3], vous: [4], ils: [5], elles: [5] },
    small: (a, b) => SETS.some(s => s.includes(a) && s.includes(b)) || [a, b].every(w => /^(un|une|des|le|la|les|l’|du|de|d’)$/.test(w)), // little words whose meaning explains nothing
    noun(f) { const m = /^(une?) (\S+)$/.exec(f) || /^(la|le) (\S+)$/.exec(f); return m && [m[2], /^(une|la)$/.test(m[1]) ? 'f' : 'm']; },
    why({ g, r, G, W, before, after, q, genderOf, help, isVerb, gloss }) {
      const next = after[0] || '', noun = [next, after[1] || ''].find(genderOf) || '', sex = genderOf(noun), last = (before[before.length - 1] || '').toLowerCase(), vowel = /^[aeiouyhàâéèêëîïôûœ]/i.test(next);
      if (full[W] && full[W].includes(G)) return `Before a vowel sound, {${G}} becomes ${W}`;
      if (r.length > 1 && full[r[0].toLowerCase()] && full[r[0].toLowerCase()].includes((g[0] || '').toLowerCase()) && g.slice(1).join() === r.slice(1).join()) return `Before a vowel sound, {${g[0]}} becomes ${r[0]}: ${q(r)}.`;
      if (/^(de|d’)$/.test(W) && /^(un|une|du|des|de la|de l’)$/.test(G) && /^(pas|plus|jamais)$/.test(last)) return `After {${last}}, {un}, {une}, {du} and {des} become {de}.`;
      if (W === 'au' && /^à( le)?$/.test(G)) return '{à} and {le} melt into {au}.'; if (W === 'aux' && /^à( les)?$/.test(G)) return '{à} and {les} melt into {aux}.'; if (W === 'du' && G === 'de le') return '{de} and {le} melt into {du}.';
      for (const [m, f, p] of SETS) {
        const a = [m, f, p].indexOf(G), b = [m, f, p].indexOf(W); if (a < 0 || b < 0 || a === b) continue;
        if (b === 2) return /[sx]$/.test(next) ? `{${next}} is plural here, so {${p}}.` : '';
        if (!sex || noun !== next && /^(de|d’|du|des|et|à)$/i.test(next)) return '';
        if (a === 2) return `Only one {${noun}}, so {${W}}.`;
        if (b === 0 && sex === 'f') return /^(mon|ton|son)$/.test(m) && vowel ? `{${noun}} is feminine, but before a vowel sound it is {${m}}, not {${f}}.` : '';
        if (sex === 'mf'[b]) return `{${noun}} is ${b ? 'feminine' : 'masculine'}, so {${W}}.`;
      }
      const be = ETRE.includes(W) && AVOIR.includes(G), have = AVOIR.includes(W) && ETRE.includes(G), aux = help(next);
      if (be && aux === 'être') return /^(me|te|se|m’|t’|s’)$/.test(last) ? `With {se} verbs, the past is made with {être}, not {avoir}.` : `{${next}} makes its past with {être}, not {avoir}.`;
      if (have && aux === 'avoir') return `{${next}} makes its past with {avoir}, not {être}.`;
      if (G === 'tu' && W === 'vous' || G === 'vous' && W === 'tu') return '{tu} is for one friend, {vous} for a stranger or several people.';
      if (G === 'très' && /^beaucoup/.test(W) || W === 'très' && /^beaucoup/.test(G)) return '{très} goes with adjectives, {beaucoup} with verbs and amounts.';
      if (g.length === 1 && r.length === 1 && G.length > 2 && !isVerb(G) && !isVerb(W) && gloss(G) && gloss(G) === gloss(W)) {
        if (W === G + 'e') return `Here it goes with a feminine word: {${W}}.`; if (G === W + 'e') return `Here it goes with a masculine word: {${W}}.`; if (W === G + 's' || W === G + 'es') return `More than one here: {${W}}.`;
      }
      return '';
    },
    say: {
      and: ' and ', order: 'The right words, in another order.', missing: (r, m) => `${r} is missing${m ? `: “${m}”` : ''}.`, extra: g => `${g} is not needed here.`,
      means: (g, a, r, b) => `${g} means “${a}”.${b ? ` Here it is ${r}, “${b}”.` : ''}`, is: (fr, en) => `${fr} means “${en}”.`, answers: o => `That answers another question: ${o}`,
      person: (who, r, g, mine) => `With ${who} it is ${r}. ${g} goes with ${mine}.`, goes: (g, mine) => `${g} goes with ${mine}.`, tense: (g, a, b) => `${g} is ${a}${b ? `, here it is ${b}` : ''}.`
    },
    sounds: [
      ['{ou}: lips round, tongue far back. {u}: the same lips, but say “ee”.', 'vous|you / vu|seen ; tout|all / tu|you ; sous|under / su|known'],
      ['{an} is open, {on} is round, with the lips almost closed.', 'sans|without / son|his, her ; dans|in / dont|of which ; vent|wind / vont|(they) go ; temps|time, weather / ton|your'],
      ['{in} is a smile, {on} is round. Both go through the nose.', 'pain|bread / pont|bridge ; main|hand / mon|my'],
      ['{oin} goes through the nose, {oi} does not.', 'loin|far / loi|law'],
      ['{é} at the end is heard: a tight “ay”. A silent e is not.', 'parle|speaks / parlé|spoken ; mange|eats / mangé|eaten ; ferme|closes / fermé|closed ; passe|passes / passé|passed ; reste|stays / resté|stayed ; trouve|finds / trouvé|found ; garde|keeps / gardé|kept'],
      ['{le} is short and round, {les} is a smile. That is how you hear one or several.', 'le|the (one) / les|the (several)'],
      ['{b} closes the lips, {v} puts the teeth on the lip.', 'bas|low / vas|(you) go ; bien|well / vient|comes'],
      ['{f} is only air, {v} hums.', 'fille|girl / ville|town'],
      ['{c} before e is an s, {g} before e hums like the s in “measure”.', 'place|seat, place / plage|beach']
    ]
  };
})();
