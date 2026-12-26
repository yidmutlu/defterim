// Defterim — the Learn tab: ready-made lessons (lessons.js), separate from the notebook.
// Progress is db.learn = { unitId: rounds finished }, so it is backed up and synced with the words.
window.Learn = app => {
  const { $, $$, esc, shuffle, haptic, toast, say, show, db, save, addWord, confetti, SPEAK } = app;
  const KINDS = [['words', 'Words'], ['phrases', 'Phrases'], ['dialogues', 'Dialogues'], ['verbs', 'Verbs'], ['grammar', 'Grammar']];
  const ROUNDS = { words: 3, phrases: 3, dialogues: 1, verbs: 1, grammar: 1 };
  const nb = s => s.replace(/ ([?!:;»])/g, '\u00a0$1'); // French keeps ? and ! on the same line as the word
  const rows = t => t.split('\n').map(l => l.split('|').map(nb));
  const UNITS = [];
  for (const [kind] of KINDS) window.LESSONS[kind].forEach((u, i) => UNITS.push({ id: kind + i, kind, n: i + 1, name: u[0], text: u[1], more: u[2], rounds: ROUNDS[kind] }));
  const items = u => u.items || (u.items = rows(u.text).map(([fr, en, tr]) => ({ fr, en, tr })));
  const done = u => Math.min(u.rounds, (db().learn || {})[u.id] || 0);
  const lang = () => db().settings.learnLang || 'tr';
  const mean = x => x[lang()];
  let kind = db().settings.learnKind || 'words';

  // ---------- home ----------
  function home() {
    const next = UNITS.find(u => u.kind === kind && done(u) < u.rounds), known = UNITS.filter(u => u.kind === kind);
    $('#lnKinds').innerHTML = KINDS.map(([k, n]) => `<button class="chip ${k === kind ? 'on' : ''}" data-k="${k}">${n}</button>`).join('');
    $$('#lnLang button').forEach(b => b.classList.toggle('on', b.dataset.l === lang()));
    $('#lnGo').hidden = !next;
    if (next) { $('#lnGo').dataset.id = next.id; $('#lnGo').textContent = `${done(next) ? 'Continue' : 'Start'}: ${next.name}`; }
    $('#lnReview').hidden = !UNITS.some(u => (u.kind === 'words' || u.kind === 'phrases') && done(u));
    $('#lnList').innerHTML = known.map(u => `<button class="lst" data-id="${u.id}"><span class="nm">${u.n}. ${esc(u.name)}</span><span class="lnd" role="img" aria-label="${done(u)} of ${u.rounds} done">${Array.from({ length: u.rounds }, (_, i) => `<i class="${i < done(u) ? 'on' : ''}"></i>`).join('')}</span></button>`).join('');
  }
  $('#lnKinds').addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; kind = db().settings.learnKind = b.dataset.k; save(); haptic(); home(); });
  $('#lnLang').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; db().settings.learnLang = b.dataset.l; save(); haptic(); home(); });
  $('#lnList').addEventListener('click', e => { const b = e.target.closest('.lst'); if (b) start(UNITS.find(u => u.id === b.dataset.id)); });
  $('#lnGo').onclick = e => start(UNITS.find(u => u.id === e.currentTarget.dataset.id));
  $('#lnReview').onclick = () => {
    const pool = UNITS.filter(u => (u.kind === 'words' || u.kind === 'phrases') && done(u)).flatMap(u => {
      const all = items(u), n = done(u) >= 2 ? all.length : all.length / 2; return all.slice(0, n).map(x => [x, all, u.kind]);
    });
    begin({ name: 'Review' }, null, shuffle(pool).slice(0, 15).map(([x, all, k]) => k === 'words' ? shuffle([pickMean, pickFr, hear, type])[0](x, all) : shuffle([pickMean, tiles, hear])[0](x, all)));
  };

  // ---------- questions: { ask, q, say, opts | tiles | type, ans, full, note } ----------
  const others = (x, pool, f) => { const out = []; for (const o of shuffle(pool)) { const v = f(o); if (v !== f(x) && !out.includes(v)) out.push(v); if (out.length === 3) break; } return out; };
  const choice = (x, pool, f) => ({ ans: f(x), opts: shuffle([f(x), ...others(x, pool, f)]) });
  const both = x => `${x.fr} = ${x.en} · ${x.tr}`;
  const fr = x => x.fr;
  function pickMean(x, pool) { return { ask: 'What does it mean?', q: x.fr, say: x.fr, full: both(x), ...choice(x, pool, mean) }; }
  function pickFr(x, pool) { return { ask: 'Say it in French', q: mean(x), after: x.fr, full: both(x), ...choice(x, pool, fr) }; }
  function hear(x, pool) { return { ask: 'What do you hear?', q: '', say: x.fr, full: both(x), ...choice(x, pool, fr) }; }
  function type(x) { return { ask: 'Write it in French', q: mean(x), type: true, ans: x.fr, after: x.fr, full: both(x) }; }
  function gender(x) { const [, a, n] = /^(une?) (.+)$/.exec(x.fr); return { ask: 'Un or une?', q: `___ ${n}`, opts: ['un', 'une'], ans: a, after: x.fr, full: both(x) }; }
  function tiles(x, pool) {
    const ws = x.fr.split(' ');
    const extra = shuffle(pool.filter(o => o !== x).flatMap(o => o.fr.split(' '))).filter(w => !ws.includes(w)).slice(0, 2);
    return { ask: 'Put the words in order', q: mean(x), tiles: shuffle([...ws, ...extra]), ans: x.fr, after: x.fr, full: both(x) };
  }
  const fill = (s, w) => s.replace('___', w).replace('’ ', '’');

  function start(u) {
    haptic();
    if (u.kind === 'words' || u.kind === 'phrases') {
      const all = items(u), round = Math.min(done(u), 2), half = all.length / 2; // two rounds of new words, then all together
      const part = round === 2 ? all : all.slice(round * half, (round + 1) * half);
      const qs = u.kind === 'words'
        ? round === 2 ? shuffle(all).map((x, i) => (i % 2 ? type : hear)(x, all))
          : [...shuffle(part).map(x => pickMean(x, all)), ...shuffle(part).map((x, i) => i % 3 === 0 ? hear(x, all) : i % 3 === 1 && /^une? /.test(x.fr) ? gender(x) : pickFr(x, all)), ...shuffle(part).slice(0, 4).map(x => type(x))]
        : round === 2 ? shuffle(all).map((x, i) => i % 2 && x.fr.includes(' ') ? tiles(x, all) : hear(x, all))
          : [...shuffle(part).map(x => pickMean(x, all)), ...shuffle(part).map(x => x.fr.split(' ').length > 2 ? tiles(x, all) : pickFr(x, all))];
      const list = part.map((x, i) => `<div class="lnw"><button class="icon" data-say="${esc(x.fr)}" aria-label="Listen">${SPEAK}</button><div><b>${esc(x.fr)}</b><span>${esc(x.en)} · ${esc(x.tr)}</span></div><button class="lnadd" data-add="${all.indexOf(x)}" aria-label="Add to my notebook">+</button></div>`).join('');
      return begin(u, round === 2 ? null : `<p class="lede">Tap to listen. <b>+</b> puts a word in your own notebook.</p>${list}`, qs);
    }
    if (u.kind === 'dialogues') {
      const ls = rows(u.text), long = f => (f.match(/\p{L}+/gu) || []).sort((a, b) => b.length - a.length)[0];
      const gaps = ls.map(([who, f, en, tr]) => ({ who, f, en, tr, w: long(f) })).filter(g => g.w.length > 3);
      const qs = [...rows(u.more).map(([q, ok, a, b]) => ({ ask: 'About the dialogue', q, opts: shuffle([ok, a, b]), ans: ok, full: ok })),
        ...shuffle(gaps).slice(0, 5).map(g => ({ ask: `Complete what ${g.who} says`, q: g.f.replace(g.w, '___'), hint: g[lang()], after: g.f, full: `${g.f} = ${g[lang()]}`, ...choice(g, gaps, x => x.w.toLowerCase()) }))];
      return begin(u, `<p class="lede">Tap a line to hear it and see what it means.</p>${ls.map(([who, f, en, tr]) => `<button class="lnl" data-say="${esc(f)}"><small>${esc(who)}</small><b>${esc(f)}</b><span>${esc(lang() === 'en' ? en : tr)}</span></button>`).join('')}`, qs);
    }
    if (u.kind === 'verbs') {
      const SUBJ = ['je', 'tu', 'il', 'nous', 'vous', 'ils'], vs = rows(u.text).map(([inf, en, tr, f, pp, aux]) => ({ inf, en, tr, f: f.split(','), pp, aux }));
      const join = (i, form) => i === 0 && /^[aeéèêiouyh]/.test(form) ? `j’${form}` : `${SUBJ[i]} ${form}`;
      const past = v => v.aux === 'être' ? `il est ${v.pp}` : `j’ai ${v.pp}`;
      const qs = shuffle(vs.flatMap(v => shuffle([0, 1, 2, 3, 4, 5]).slice(0, 4).map((i, k) => {
        const full = join(i, v.f[i]), base = { q: full.slice(0, full.length - v.f[i].length) + '___', hint: `${v.inf} = ${v[lang()]}`, ans: v.f[i], after: full, full };
        return k < 2 ? { ask: 'Pick the right form', ...base, opts: shuffle([v.f[i], ...shuffle([...new Set(v.f)].filter(f => f !== v.f[i])).slice(0, 3)]) } : { ask: 'Write the right form', ...base, type: true };
      }).concat({ ask: 'In the past', q: past(v).replace(v.pp, '___'), hint: `${v.inf} = ${v[lang()]}`, ...choice(v, vs, x => x.pp), after: past(v), full: past(v) })));
      return begin(u, vs.map(v => `<div class="lnv"><h3>${esc(v.inf)}</h3><p>${esc(v.en)} · ${esc(v.tr)}</p><div>${v.f.map((f, i) => `<button data-say="${esc(join(i, f))}">${esc(join(i, f))}</button>`).join('')}</div><button data-say="${esc(past(v))}">Past: ${esc(past(v))}</button></div>`).join(''), qs);
    }
    begin(u, `<div class="lnn" lang="tr">${u.text.split('\n').map(p => `<p>${esc(nb(p))}</p>`).join('')}</div>`,
      shuffle(rows(u.more)).map(([q, ok, a, b]) => ({ ask: 'Complete the sentence', q, opts: shuffle([ok, a, b]), ans: ok, after: fill(q, ok), full: fill(q, ok) })));
  }

  // ---------- lesson ----------
  let unit = null, queue = [], at = 0, first = 0, right = 0, answered = false, picked = [];
  function begin(u, intro, qs) {
    unit = u; queue = qs; at = 0; first = qs.length; right = 0;
    show('lesson'); $('#topbar').textContent = u.name; $('#lsCount').textContent = u.name; $('#lsBar').style.width = '0%';
    if (!intro) return ask();
    $('#lsBody').innerHTML = `<h2 class="lnh">${esc(u.name)}</h2>${intro}<button class="btn block" data-start style="margin-top:20px">Start</button>`;
  }
  const same = s => s.toLowerCase().replace(/œ/g, 'oe').replace(/[’‘`´]/g, "'").replace(/[\s\u00a0]+/g, ' ').replace(/[.?!]/g, '').trim();
  const plain = s => same(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  function ask() {
    if (at >= queue.length) return finish();
    const c = queue[at]; answered = false; picked = [];
    $('#lsCount').textContent = `${unit.name} · ${Math.min(at + 1, queue.length)} of ${queue.length}`; $('#lsBar').style.width = at / queue.length * 100 + '%';
    $('#lsBody').innerHTML = `<div class="q">${c.say ? `<button class="icon say" data-say="${esc(c.say)}" aria-label="Listen">${SPEAK}</button>` : ''}<span class="ask">${esc(c.ask)}</span><div class="big">${c.q ? esc(c.q) : `<button class="lnear" data-say="${esc(c.say)}" aria-label="Listen again">${SPEAK}</button>`}</div>${c.hint ? `<div class="lnhint">${esc(c.hint)}</div>` : ''}</div>`
      + (c.type ? `<input id="lsType" autocapitalize="off" autocorrect="off" spellcheck="false" autocomplete="off" aria-label="Your answer" enterkeyhint="done"><div class="acc" id="lsAcc">${['é', 'è', 'ê', 'à', 'â', 'ç', 'î', 'ô', 'û', 'œ', '’'].map(a => `<button type="button">${a}</button>`).join('')}</div><button class="btn block" data-check style="margin-top:14px">Check</button>`
        : c.tiles ? `<div class="lnline" id="lsLine"></div><div class="lntiles" id="lsTiles">${c.tiles.map((w, i) => `<button data-t="${i}">${esc(w)}</button>`).join('')}</div><button class="btn block" data-check style="margin-top:14px">Check</button>`
          : `<div class="opts">${c.opts.map((o, i) => `<button class="opt" data-o="${i}">${esc(o)}<span class="dot"></span></button>`).join('')}</div>`)
      + '<div id="lsFb" role="status"></div>';
    $('#main').scrollTop = 0;
    if (c.say) say(c.say);
    if (c.type) { const i = $('#lsType'); i.focus({ preventScroll: true }); i.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); check(i.value); } }; }
  }
  function check(given) {
    if (answered) return;
    const c = queue[at], free = c.type || c.tiles;
    if (free && !given.trim()) { toast(c.type ? 'Write your answer first' : 'Tap the words first'); return; }
    answered = true;
    const ok = free ? plain(given) === plain(c.ans) : given === c.ans, accent = ok && c.type && same(given) !== same(c.ans);
    if (ok) { if (!c.again) right++; } else queue.push({ ...c, again: true, opts: c.opts && shuffle(c.opts) }); // a miss comes back at the end
    $$('#lsBody .opt').forEach(b => { const v = c.opts[b.dataset.o]; if (v === c.ans) { b.classList.add('ok'); b.querySelector('.dot').textContent = '✓'; } else if (v === given) { b.classList.add('bad'); b.querySelector('.dot').textContent = '✕'; } });
    $$('#lsBody [data-check]').forEach(b => b.remove()); if (c.type) { $('#lsType').blur(); $('#lsType').readOnly = true; $('#lsAcc').remove(); }
    $('#lsFb').innerHTML = `<div class="lnfb ${ok ? 'ok' : 'bad'}"><b>${ok ? accent ? 'Right, watch the accents' : 'Right' : 'Not quite'}</b><span>${esc(c.full)}</span></div><button class="btn block" data-next>Continue</button>`;
    $('#lsFb').scrollIntoView({ block: 'end' }); haptic();
    if (c.after) say(c.after);
  }
  function finish() {
    const p = first ? right / first : 1, u = unit;
    if (u.id) { const l = db().learn = db().learn || {}; l[u.id] = Math.min(u.rounds, (l[u.id] || 0) + 1); save(); }
    $('#lsBar').style.width = '100%'; $('#lsCount').textContent = u.name;
    const next = u.id && (done(u) < u.rounds ? u : UNITS.find(x => x.kind === u.kind && x.n === u.n + 1));
    $('#lsBody').innerHTML = `<div class="done"><div class="big">${p >= .9 ? '🏆' : p >= .6 ? '👏' : '💪'}</div><h2>${p >= .9 ? 'Bravo !' : p >= .6 ? 'Pas mal !' : 'Courage !'}</h2><p>${right} of ${first} right on the first try.</p>${next ? `<button class="btn block" data-unit="${next.id}">Next: ${esc(next.name)}${next === u ? `, part ${done(u) + 1}` : ''}</button>` : ''}<button class="btn block soft" data-home>Back to lessons</button></div>`;
    $('#main').scrollTop = 0; if (p >= .7) confetti();
  }
  function goHome() { haptic(); app.quiet(); home(); show('learn'); }
  $('#lsX').onclick = goHome;
  $('#lsBody').addEventListener('pointerdown', e => { if (e.target.closest('#lsAcc')) e.preventDefault(); }); // keep the keyboard open
  $('#lsBody').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.say) { say(d.say); b.classList.add('seen'); }
    else if ('start' in d) { haptic(); ask(); }
    else if (d.o) check(queue[at].opts[d.o]);
    else if ('check' in d) check($('#lsType') ? $('#lsType').value : picked.map(i => queue[at].tiles[i]).join(' '));
    else if ('next' in d) { at++; ask(); }
    else if ('home' in d) goHome();
    else if (d.unit) start(UNITS.find(u => u.id === d.unit));
    else if (d.add) { const x = items(unit)[d.add]; toast(addWord(x, unit.name) ? 'Added to your notebook ✓' : 'Already in your notebook'); b.textContent = '✓'; haptic(); }
    else if (d.t && !answered) { const i = +d.t; picked = picked.includes(i) ? picked.filter(x => x !== i) : [...picked, i]; drawTiles(); haptic(); }
    else if (b.closest('#lsAcc')) { const i = $('#lsType'); i.setRangeText(b.textContent, i.selectionStart, i.selectionEnd, 'end'); i.focus(); }
  });
  function drawTiles() {
    $$('#lsTiles button').forEach(b => b.classList.toggle('used', picked.includes(+b.dataset.t)));
    $('#lsLine').innerHTML = picked.map(i => `<button data-t="${i}">${esc(queue[at].tiles[i])}</button>`).join('');
  }
  return { home };
};
