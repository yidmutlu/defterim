// Defterim — a gentle look at the French you type when adding a word: a missing accent, or a verb form instead of the verb.
// It knows the French inside this app, and words-fr.txt: 120,000 written forms made from Lexique 3.83 (lexique.org, CC BY-SA 4.0).
// The list stays one piece of text and is searched in place, so it costs the phone next to nothing. No advice is better than wrong advice.
window.Spell = verbs => {
  const low = s => s.toLowerCase().replace(/'/g, '’'), plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe').replace(/æ/g, 'ae'), split = s => low(s).match(/[a-zà-ÿœæ]+/g) || [];
  const D = new Map(), P = new Map(), V = new Map(), names = new Set(), EN = new Set(); // every form and how often it is met; by its letters without accents; form -> verb; words that are not only verbs
  const put = (w, n = 1) => { if (!D.has(w)) { const k = plain(w); P.has(k) ? P.get(k).push(w) : P.set(k, [w]); } D.set(w, (D.get(w) || 0) + n); };
  const L = window.LESSONS, T = window.TRIP;
  for (const x of window.TRIP_WORDS.split(';')) { split(x.split('=')[0]).forEach(w => put(w)); split(x.split('=')[1]).forEach(w => EN.add(w)); }
  const TO = new Map(), whole = new Map(), key = s => plain(low(s)).replace(/[^a-z]+/g, ' ').trim();
  const item = (fr, en) => { if (/^to /.test(en || '') && !/ /.test(fr)) TO.set(low(fr), en); const k = key(fr); whole.has(k) ? whole.get(k).includes(fr) || whole.get(k).push(fr) : whole.set(k, [fr]); split(fr).forEach(w => put(w)); split(en || '').forEach(w => EN.add(w)); if (!/^to /.test(en || '')) { const n = split(fr); names.add(n[n.length - 1]); } };
  for (const r of T.raw) for (const l of r.split('\n')) {
    if (l.startsWith('= ')) l.slice(2).split(' ; ').forEach(x => item(...x.split('|')));
    else if (/^[A-Z]:/.test(l)) { const [f, e] = l.slice(2).split('|'); split(f.replace(/[\[\]]/g, '')).forEach(w => put(w)); split(e).forEach(w => EN.add(w)); }
    else if (/^[A-Z?]\|/.test(l)) split(l.split('|')[1]).forEach(w => put(w));
  }
  L.words.forEach(u => u[1].split('\n').forEach(x => item(...x.split('|')))); L.phrases.forEach(u => u[1].split('\n').forEach(x => split(x.split('|')[0]).forEach(w => put(w))));
  for (const { inf, en, forms } of verbs) { split(inf).forEach(w => put(w)); for (const f of forms) { put(f, .5); if (f !== inf && !V.has(f)) V.set(f, { inf, en }); } }
  const REAL = new Set('a à ou où la là sur sûr du dû des dès cote côte côté pecheur pécheur pêcheur jeune jeûne mur mûr tache tâche roti rôti cru crû ca ça foret forêt mais maïs peche pêche péché pecher marche fatigue'.split(' ').filter(w => !['ca', 'peche', 'pecher', 'pecheur', 'foret'].includes(w))); // pairs where both are real words: never touched
  let big = ''; // one line for each spelling without accents: "cote côté9 côte9 coté6 6". The digit says how common; then, for a verb form, how to make the verb
  function look(k) {
    let lo = 0, hi = big.length; while (lo < hi) {
      const a = big.lastIndexOf('\n', (lo + hi >> 1) - 1) + 1, z = big.indexOf('\n', a), sp = big.indexOf(' ', a), x = big.slice(a, sp);
      if (x === k) return big.slice(sp + 1, z).split(' ').map(e => { const m = /^([^\d]*)(\d)(?:>(.+)|([a-z])(.*))?$/.exec(e), w = m[1] || k; return { w, c: +m[2], inf: m[3] || (m[4] ? w.slice(0, w.length - (m[4].charCodeAt(0) - 97)) + m[5] : '') }; });
      if (x < k) lo = z + 1; else hi = a;
    } return [];
  }
  function near(w, one) { // one letter missing, too many, swapped or wrong: only when one common word clearly stands out
    const k = plain(w), out = new Map(), n = k.length, seen = new Set(), z = 'abcdefghijklmnopqrstuvwxyz', at = (s, bonus) => { if (seen.has(s) || s[0] !== k[0]) return; seen.add(s); const e = look(s)[0]; if (e && e.c > 2) out.set(e.w, Math.max(out.get(e.w) || 0, e.c + bonus - (one && /[sx]$/.test(e.w) && !/[sx]$/.test(w) ? 4 : 0))); };
    for (let i = 1; i < n; i++) if (i < n - 1) at(k.slice(0, i) + k[i + 1] + k[i] + k.slice(i + 2), 2);
    for (let i = 1; i <= n; i++) { for (const l of z) at(k.slice(0, i) + l + k.slice(i), k[i - 1] === l ? 2 : 1); if (i < n) at(k.slice(0, i) + k.slice(i + 1), k[i - 1] === k[i] ? 2 : 1); }
    for (let i = 1; i < n; i++) for (const l of z) at(k.slice(0, i) + l + k.slice(i + 1), 0);
    const r = [...out].sort((a, b) => b[1] - a[1]); return r.length && (r.length < 2 || r[0][1] > r[1][1]) ? r[0][0] : null;
  }
  function word(w, name, one) { // the same word with its accents, or null
    if (big && w.length > 1 && !D.has(w)) { const e = look(plain(w)); return e.some(x => x.w === w) ? null : e.length ? e[0].w : w.length > 4 && !name ? near(w, one) : null; }
    if (D.has(w) || REAL.has(w) || w.length < 2) return null; const c = P.get(plain(w)); const g = c && c.slice().sort((a, b) => D.get(b) - D.get(a))[0]; return g && !(/e$/.test(w) && g === w.slice(0, -1) + 'é' && !names.has(g)) ? g : null; // regarde and regardé are both right: only a noun such as café is offered
  }
  return {
    get size() { return big.length; },
    async more(url) { // fetched once, then kept on the phone
      if (big) return; let r; try { const c = await caches.open('defterim-words'); r = await c.match(url); if (!r) { r = await fetch(url); if (r.ok) await c.put(url, r.clone()); } } catch (e) { r = r || await fetch(url).catch(() => null); }
      if (r && r.ok) { const t = await r.text(); if (t.endsWith('\n') && t.length > 1e6) big = t; }
    },
    check(text) {
      const t = text.trim(); if (!t) return null; let changed = false;
      const all = whole.get(key(t)); if (all && all.length === 1 && / /.test(t) && plain(low(all[0])) === plain(low(t)) && low(all[0]) !== low(t)) return { fix: all[0], why: 'accent' }; // a whole phrase: à bientôt, à côté de
      const fix = t.replace(/[A-Za-zÀ-ÿœæŒÆ]+/g, w => { const g = word(low(w), /^[A-ZÀ-Ý]/.test(w) && w !== t, /^(une?|la?e?|ma|mon) /i.test(t)); if (!g) return w; changed = true; return w[0] !== low(w)[0] ? g[0].toUpperCase() + g.slice(1) : g; });
      if (changed) return { fix, why: 'accent' };
      const m = /^(?:(?:je|tu|il|elle|on|nous|vous|ils|elles) |j[’'])?([a-zà-ÿœ]+)$/i.exec(t), one = m && m[1].length > 2 && low(m[1]), e = one && big && look(plain(one)).find(x => x.w === one), v = one && (V.get(one) || e && e.inf && { inf: e.inf, en: TO.get(e.inf) || '' }); // one verb form on its own
      if (v && low(m[1]) !== v.inf && !(names.has(low(m[1])) && m[1].length === t.length)) return { fix: v.inf, why: 'verb', en: v.en };
      return null;
    },
    french(text) { const w = split(text); return w.length > 0 && w.length < 6 && w.every(x => D.has(x)) && w.some(x => !EN.has(x)) && !w.some(x => EN.has(x) && !D.has(x)); }
  };
};
