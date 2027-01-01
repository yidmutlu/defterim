// Defterim — why an answer was wrong, sentences that come back, and the Train page: mistakes, listening, speaking, sounds, listen and repeat.
// The same file is in every Defterim app; what belongs to one language is in rules.js.
window.TripMore = api => {
  const { $, $$, esc, shuffle, app, ALL, NODES, C, A, ic, Q, S, lvl, st, save, some, gloss, bare, plain, low, nb, rich, L: now } = api, R = window.TRIP_RULES, T = R.say;

  // ---------- why: one short line, only when a rule is sure of it ----------
  // {…} is a piece of the language and can be tapped to hear it
  const cut = s => bare((s || '').replace(/[«»"()]/g, ' ')).replace(/’/g, '’ ').split(' ').filter(Boolean), glue = a => a.join(' ').replace(/’ /g, '’'), eq = (a, b) => plain(a) === plain(b), q = s => `{${glue([].concat(s))}}`;
  let NOUN = null, FORM = null, HELP = null;
  function book() { // nouns with their gender and verbs with their forms, read once from the lessons of this app
    if (NOUN) return; NOUN = new Map(); FORM = new Map(); HELP = new Map();
    const noun = f => { const n = R.noun && R.noun(f); if (!n) return; const k = plain(n[0]), was = NOUN.get(k); NOUN.set(k, was && was.g !== n[1] ? { g: '' } : { g: n[1], n: n[0] }); };
    Object.values(ALL).forEach(x => x.word && noun(x.fr)); window.LESSONS.words.forEach(u => u[1].split('\n').forEach(l => noun(l.split('|')[0])));
    for (const v of app.verbs()) { if (v.pp && v.aux) HELP.set(plain(v.pp), v.aux); v.at.forEach((six, t) => six.forEach((f, i) => { if (/[ ’]/.test(f)) return; const k = f.toLowerCase(); // with its accents: a and à are two words
        if (!FORM.has(k)) FORM.set(k, []); FORM.get(k).push({ inf: v.inf, en: v.en, t, i }); })); }
  }
  const genderOf = w => { const n = NOUN.get(plain(w || '')); return n ? n.g : ''; };
  function verb(x) {
    if (x.g.length !== 1 || x.r.length !== 1) return ''; const a = FORM.get(x.g[0].toLowerCase()), b = FORM.get(x.r[0].toLowerCase()); if (!a || !b) return '';
    const inf = b.map(f => f.inf).find(i => a.some(f => f.inf === i)); if (!inf) return ''; const g = a.filter(f => f.inf === inf), r = b.filter(f => f.inf === inf), tense = r.find(f => g.some(h => h.t === f.t));
    if (!tense) return new Set(g.map(f => f.t)).size === 1 ? T.tense(q(x.g), R.tenses[g[0].t], new Set(r.map(f => f.t)).size === 1 ? R.tenses[r[0].t] : '') : '';
    let who = ''; for (const w of x.before.slice(-4).reverse()) { const i = R.person[w.toLowerCase()]; if (i && i.some(k => r.some(f => f.i === k))) { if (i.some(k => g.some(f => f.t === tense.t && f.i === k))) return ''; who = w; break; } }
    const mine = [...new Set(g.filter(f => f.t === tense.t).map(f => R.who[f.i]))].map(w => `{${w}}`).join(T.and);
    return who ? T.person(`{${low(glue([who]))}}`, q(x.r), q(x.g), mine) : T.goes(q(x.g), mine);
  }
  // what you wrote and what it should be, both in the language you learn
  function why(given, right) {
    try {
      book(); const G = cut(given), W = cut(right); if (!G.length || plain(given) === plain(right)) return '';
      const bag = a => a.map(plain).sort().join(' '); if (bag(G) === bag(W)) return (R.order && R.order(W, G, { FORM, q, plain })) || T.order;
      let i = 0, j = 0; while (i < G.length && i < W.length && eq(G[i], W[i])) i++; while (j < G.length - i && j < W.length - i && eq(G[G.length - 1 - j], W[W.length - 1 - j])) j++;
      const x = { g: G.slice(i, G.length - j), r: W.slice(i, W.length - j), before: W.slice(0, i), after: W.slice(W.length - j), all: W }; if (x.g.length > 3 || x.r.length > 3) return '';
      const own = R.why({ ...x, G: glue(x.g).toLowerCase(), W: glue(x.r).toLowerCase(), q, genderOf, plain, help: w => HELP.get(plain(w || '')), isVerb: w => FORM.has((w || '').toLowerCase()), gloss }) || verb(x); if (own) return own;
      if (!x.g.length) return T.missing(q(x.r), gloss(glue(x.r)));
      if (!x.r.length) return T.extra(q(x.g));
      if (x.g.length > 1 || x.r.length > 1 || R.small && R.small(x.g[0].toLowerCase(), x.r[0].toLowerCase())) return ''; const a = gloss(x.g[0]), b = gloss(x.r[0]); return a && a !== b ? T.means(q(x.g), a, q(x.r), b) : '';
    } catch (e) { console.warn('why', e); return ''; }
  }
  const isWord = (fr, en) => T.is(`{${fr.replace(/\.$/, '')}}`, en);
  function forTrip(k, given) { // k: the question, given: the choice or the text
    if (k.tip) return k.tip; const x = k.x, s = x.s;
    if (k.t === 'pic') return isWord(given.fr, given.en);
    if (k.t === 'pick') {
      if (k.sayAns) { const other = C.cities[now().n.ci]?.stops.concat(C.cities.flatMap(c => c.stops)).flatMap(s => s.r).find(r => nb(r.ok) === given); return other ? T.answers(`{${other.raw}}`) : ''; }
      if (k.show && k.show.includes('____')) return why(x.raw.replace(x.gap, given), x.raw) || bold(x);
      const o = (s ? [...s.w, ...s.l] : []).find(o => k.fr ? o.fr === given : o.en === given); return o ? isWord(o.fr, o.en) : '';
    }
    if (k.en) { const G = given.split(' '), W = x.en.split(' ').map(bare); if (G.map(plain).sort().join() === W.map(plain).sort().join()) return T.order; const miss = W.map(w => w.toLowerCase()).filter(w => !G.some(g => g.toLowerCase() === w)); for (const w of cut(x.raw)) { const m = gloss(w); if (m && miss.some(e => e.length > 2 && m.toLowerCase().split(/[ ,/()]+/).includes(e))) return isWord(low(w), m); } return ''; }
    return why(given, x.raw || x.fr) || (x.gap && k.t === 'tiles' ? bold(x) : '');
  }
  const bold = x => { const t = x.s && x.gap && x.s.tip.find(p => p.length < 190 && [...p.matchAll(/\*\*(.+?)\*\*/g)].some(m => plain(m[1]) === plain(x.gap))); return t || ''; }; // the tip of this stop, when it is about the missing word
  function forTopic(c, given) { // the same for All topics
    if (c.who) { const o = c.who(given); return o ? isWord(o.fr, o.en) : ''; }
    return why(c.ov ? c.ov(given) : given, c.ov ? c.ov(c.ans) : c.ans);
  }
  const line = t => t ? `<p class="lwhy">${rich(t.replace(/([.?!…])(}?”?)\.(?= |$)/g, '$1$2'))}</p>` : ''; // no second full stop after a quoted sentence

  // ---------- what comes back ----------
  const seenLines = () => NODES.filter(n => n.type === 'stop' && lvl(n)).flatMap(n => n.stop.l.slice(0, lvl(n) > 1 ? 99 : 5)), seenWords = () => NODES.filter(n => n.type === 'stop' && lvl(n)).flatMap(n => n.stop.w);
  const learned = (n, was) => [...n.stop.w, ...n.stop.l.slice(0, was ? 99 : 5)]; // a stop's sentences come back like its words: the first five after round 1, the rest after round 2
  function again(x) { const s = x.s, hard = (st().rev[x.id] || 0) % 10 > 2, one = a => a[Math.random() * a.length | 0]; return x.word ? hard ? one([Q.type, Q.dict])(x) : one([x.pic && s.w.filter(w => w.pic).length > 3 ? Q.pic : Q.mean, Q.hear, Q.type])(x, s) : one(hard ? [Q.build, Q.listen, Q.type, Q.dict] : [Q.build, Q.listen, Q.gap, Q.read])(x, s); }
  function review() {
    const ids = api.due().slice(0, 15), t = st(); // sentences from stops finished before this existed join a few at a time
    if (ids.length < 15) for (const x of some(seenLines().filter(x => !t.rev[x.id]), Math.min(5, 15 - ids.length), [], x => x.id)) { t.rev[x.id] = app.rev.first(); ids.push(x.id); }
    return shuffle(ids).map(i => again(ALL[i]));
  }
  const wrong = () => { const t = st(); return Object.keys(t.miss).filter(i => ALL[i] && ALL[i].s && t.miss[i] > (t.ok[i] || 0)).sort((a, b) => t.miss[b] - t.miss[a]); };
  const lines = n => { const all = seenLines(); return [...some(all.slice(-40), Math.ceil(n / 2), [], x => x.id), ...some(all, n * 2, [], x => x.id)].filter((x, i, a) => a.indexOf(x) === i).slice(0, n); }; // half of them recent
  const four = (xs, n = 5) => some(xs, n, [], x => x.en);

  // ---------- an answer of your own: no text to read, the model answer comes afterwards ----------
  const reply = r => ({ t: 'talk', free: true, x: { id: '', v: r.v, raw: r.raw, fr: r.q }, ask: 'Answer out loud', show: r.q, hint: 'Say it in your own words', auto: true, tries: 0, sayAns: r.ok, ans: nb(r.ok) });
  function heard(text) { // what you said is shown, never marked wrong: there are many good answers
    const L = now(), k = L.qs[L.at]; L.done = L.heard = true; L.right++; $('#lb').classList.add('locked'); $('#lf').className = 'lf up';
    $('#lf').innerHTML = `<div class="lres"><div><small>You said: “${esc(text)}”</small><b>One good answer</b><p>${esc(k.ans)}</p></div><span class="lagain"><button data-replay aria-label="Listen again">${ic.ear}</button><button data-replay="slow" aria-label="Listen slowly">${ic.slow}</button></span></div><button class="lgo" data-next>Continue</button>`;
    api.speak('I', k.sayAns);
  }

  // ---------- two words that sound alike, both recorded ----------
  const PAIRS = R.sounds.flatMap(([tip, list]) => list.split(' ; ').map(p => ({ tip, two: p.split(' / ').map(w => { const [fr, en] = w.split('|'); return { id: '', v: 'I', raw: fr, fr, en }; }) }))).filter(p => p.two.every(w => S['w|' + w.fr.toLowerCase()]));
  const twin = p => { const x = p.two[Math.random() * 2 | 0]; return { t: 'pick', x, ask: 'Which one do you hear?', fr: 2, auto: true, big: true, ans: x.fr, opts: shuffle(p.two.map(w => w.fr)), tip: p.tip, both: p.two }; };

  // ---------- the Train page ----------
  const KINDS = {
    review: ['Review', () => { const n = api.due().length; return n ? `${n} ${n === 1 ? 'is' : 'are'} due today` : 'Nothing due, a few extra ones'; }, 'again', review],
    wrong: ['Mistakes', () => { const n = wrong().length; return n ? `${n} to put right` : 'None waiting'; }, 'check', () => wrong().slice(0, 15).map(i => again(ALL[i]))],
    ears: ['Listening', () => 'No text, only your ears', 'ear', () => { const l = lines(9), w = four(seenWords()); return [Q.pairsA(w), ...l.slice(0, 3).map(x => Q.hear(x, x.s)), ...l.slice(3, 7).map(x => Q.listen(x, x.s)), ...l.slice(7).map(x => Q.dict(x)), ...some(seenWords(), 2, [], x => x.id).map(x => Q.dict(x))]; }],
    talk: ['Speaking', () => 'Read aloud, then answer', 'mic', () => { const rs = some(NODES.filter(n => n.type === 'stop' && lvl(n)).slice(-12).flatMap(n => n.stop.r), 4, [], r => r.raw), l = lines(4); return l.flatMap((x, i) => [Q.talk(x), ...(rs[i] ? [reply(rs[i])] : [])]); }],
    twins: ['Sounds', () => 'Words that sound alike', 'radio', () => shuffle(PAIRS).slice(0, 10).map(twin)],
    walk: ['Listen and repeat', () => 'Hands free, about 4 minutes', 'flame', null]
  };
  const ready = () => NODES.some(n => n.type === 'stop' && lvl(n));
  const button = () => ready() ? `<button data-hub class="trev">Train${api.due().length ? `<i>${Math.min(99, api.due().length)}</i>` : ''}</button>` : '';
  function hub() {
    api.open(`<div class="lt"><button data-x aria-label="Close">${ic.x}</button><b>Train</b></div><div class="lb"><div class="lq lhub">${Object.entries(KINDS).map(([k, [name, text, icon]]) => `<button data-do="${k}"${k === 'wrong' && !wrong().length || k === 'twins' && !PAIRS.length ? ' disabled' : ''}><span>${ic[icon]}</span><div><b>${name}</b><small>${text()}</small></div></button>`).join('')}</div></div>`);
  }
  function go(k) {
    if (k === 'walk') return walk(); if (k === 'talk') { api.unhush(); if (!api.canTalk()) return app.toast('Speaking is off, or there is no microphone here'); }
    const qs = KINDS[k][3](); if (!qs.length) return; if (k === 'review') save(); api.begin({ id: 'hub-' + k, type: 'review', name: KINDS[k][0], city: C.cities[0], ci: api.cityNow(), max: 0 }, qs);
  }

  // ---------- listen and repeat: one long recording, so it goes on with the screen off ----------
  let tape = null, W = null;
  function slower(x, rate, sr) { // the same voice, only slower: small overlapping pieces, each laid where it fits best
    const N = sr * .04 & ~1, H = N / 2, F = sr * .01 | 0, out = new Float32Array(Math.ceil(x.length / rate) + N), win = Float32Array.from({ length: N }, (_, i) => .5 - .5 * Math.cos(2 * Math.PI * i / N)); let last = 0;
    for (let k = 0; ; k++) {
      const at = Math.round(k * H * rate); if (at + N + F >= x.length) return out.subarray(0, k * H + H); let best = at;
      if (k) { let top = -Infinity; for (let d = -F; d <= F; d += 2) { const p = at + d; if (p < 0) continue; let c = 0, e = 1e-6; for (let i = 0; i < H; i += 3) { const v = x[p + i]; c += v * x[last + H + i]; e += v * v; } c /= Math.sqrt(e); if (c > top) { top = c; best = p; } } }
      for (let i = 0; i < N; i++) out[k * H + i] += x[best + i] * win[i]; last = Math.min(best, x.length - N - H - 1); if (last < 0) return out.subarray(0, k * H + H);
    }
  }
  async function makeTape(xs) {
    const Ctx = window.OfflineAudioContext || window.webkitOfflineAudioContext; let SR = 24000, ctx; try { ctx = new Ctx(1, 1, SR); } catch (e) { ctx = new Ctx(1, 1, SR = 44100); }
    const parts = [], marks = []; let n = 0; const add = a => { parts.push(a); n += a.length; }, rest = s => add(new Float32Array(s * SR | 0)), mark = (i, what) => marks.push([n / SR, i, what]); rest(.4);
    const kept = [], wavs = await Promise.all(xs.map(async x => { try { const b = await new Response(await api.file(x)).arrayBuffer(), d = await new Promise((ok, no) => { const p = ctx.decodeAudioData(b, ok, no); if (p && p.catch) p.catch(no); }); return d.getChannelData(0); } catch (e) { return null; } }));
    for (let i = 0; i < xs.length; i++) {
      const a = wavs[i]; if (!a) continue; const s = a.length / SR, b = slower(a, .72, SR), k = kept.push(xs[i]) - 1;
      mark(k, 'Listen'); add(a); rest(.3); mark(k, 'Your turn'); rest(s * 1.3 + 1); mark(k, 'Slowly'); add(b); rest(.3); mark(k, 'Once more'); rest(s * 1.4 + 1.2); if (i % 4 === 3) await new Promise(r => setTimeout(r));
    }
    const buf = new ArrayBuffer(44 + n * 2), v = new DataView(buf), str = (o, s) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
    str(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); str(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, SR, true); v.setUint32(28, SR * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); str(36, 'data'); v.setUint32(40, n * 2, true);
    const pcm = new Int16Array(buf, 44); let o = 0; for (const p of parts) { for (let i = 0; i < p.length; i++) pcm[o + i] = Math.max(-1, Math.min(1, p[i])) * 32767; o += p.length; }
    return { xs: kept, marks, url: URL.createObjectURL(new Blob([buf], { type: 'audio/wav' })) };
  }
  async function walk() {
    const el = tape = tape || new Audio(); el.setAttribute('playsinline', ''); el.src = app.silent(); el.play().catch(() => {}); // inside the tap, so it may play once the recording is made
    const me = W = { t0: Date.now(), at: -1, stage: -1 }, due = api.due().map(i => ALL[i]).filter(x => !x.word).slice(0, 8), xs = shuffle([...due, ...lines(20).filter(x => !due.includes(x))].slice(0, 20));
    api.quiet(); api.open(`<div class="lt"><button data-x aria-label="Close">${ic.x}</button><div class="lp"><i></i></div></div><div class="lb"><div class="lq lwalk"><div class="lwface"></div><em role="status">One moment…</em><p></p><small></small></div></div><div class="lf lwkeys"><button data-walk="back" aria-label="Back">${SKIP}</button><button data-walk="play" aria-label="Pause">${PAUSE}</button><button data-walk="next" aria-label="Next">${SKIP}</button></div>`);
    let t; try { t = await makeTape(xs); if (!t.xs.length) throw 0; } catch (e) { if (W === me) { stop(); api.close(); app.toast('The voices are not on this phone yet. Try again online.'); } return; }
    if (W !== me) return URL.revokeObjectURL(t.url);
    Object.assign(me, t); el.src = t.url; el.ontimeupdate = () => W === me && show(me, el); el.onended = () => W === me && end(me); el.onplay = el.onpause = () => W === me && face(el);
    const ms = navigator.mediaSession; if (ms) { const on = (k, f) => { try { ms.setActionHandler(k, f); } catch (e) {} }; on('play', () => el.play()); on('pause', () => el.pause()); on('nexttrack', () => jump(1)); on('previoustrack', () => jump(-1)); }
    try { await el.play(); } catch (e) { face(el); }
  }
  const PAUSE = '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4.500" height="14" rx="1.500"/><rect x="13.500" y="5" width="4.500" height="14" rx="1.500"/></svg>', PLAY = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.500v13a1 1 0 0 0 1.500.900l10.500-6.500a1 1 0 0 0 0-1.800L9.500 4.600A1 1 0 0 0 8 5.500z"/></svg>', SKIP = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M5 6.500v11a1 1 0 0 0 1.600.800l8-5.500a1 1 0 0 0 0-1.600l-8-5.500A1 1 0 0 0 5 6.500z"/><rect x="16" y="5" width="3" height="14" rx="1.500"/></svg>';
  function show(me, el) {
    let k = 0; while (k + 1 < me.marks.length && me.marks[k + 1][0] <= el.currentTime + .05) k++; if (k === me.stage) return; me.stage = k; const [, i, what] = me.marks[k], x = me.xs[i], box = $('#tl .lwalk'); if (!box) return;
    if (i !== me.at) { me.at = i; box.querySelector('.lwface').innerHTML = A.char(x.v); box.querySelector('p').textContent = x.fr; box.querySelector('small').textContent = x.en; $('#tl .lp i').style.width = i / me.xs.length * 100 + '%';
      try { navigator.mediaSession.metadata = new MediaMetadata({ title: x.raw, artist: x.en, album: 'Defterim', artwork: [{ src: new URL('icon-512.png', location.href).href, sizes: '512x512', type: 'image/png' }] }); } catch (e) {} }
    const s = box.querySelector('em'), mine = /turn|more/.test(what); s.textContent = what; s.className = mine ? 'mine' : ''; if (!mine && !document.hidden) api.wake(box.querySelector('.ch'), 2600);
  }
  function face(el) { const b = $('#tl [data-walk=play]'); if (!b) return; b.innerHTML = el.paused ? PLAY : PAUSE; b.setAttribute('aria-label', el.paused ? 'Play' : 'Pause'); try { navigator.mediaSession.playbackState = el.paused ? 'paused' : 'playing'; } catch (e) {} }
  function jump(d) { if (!W || !W.marks) return; const i = Math.max(0, W.at + d); if (i >= W.xs.length) return end(W); tape.currentTime = W.marks.find(m => m[1] === i)[0]; W.stage = -1; show(W, tape); if (tape.paused) tape.play().catch(() => {}); }
  function end(me) { const mins = Math.max(1, Math.round((Date.now() - me.t0) / 6e4)); stop(); if (document.hidden) app.leave(); api.reward({ id: 'hub-walk', type: 'review', max: 0 }, { pct: null, title: 'Well said!', xp: 10, mins }); }
  function stop() {
    if (!W) return; const url = W.url; W = null; tape.onended = tape.ontimeupdate = tape.onplay = tape.onpause = null; tape.pause(); tape.removeAttribute('src'); tape.load(); if (url) URL.revokeObjectURL(url);
    const ms = navigator.mediaSession; if (ms) { for (const k of ['play', 'pause', 'nexttrack', 'previoustrack']) try { ms.setActionHandler(k, null); } catch (e) {} ms.metadata = null; ms.playbackState = 'none'; }
  }
  function tap(d) { // taps on what this file draws
    if (d.do) { app.haptic(); go(d.do); return true; }
    if (d.walk) { app.haptic(); if (W && W.marks) d.walk === 'play' ? tape.paused ? tape.play().catch(() => {}) : tape.pause() : jump(d.walk === 'next' ? 1 : -1); return true; }
    return false;
  }
  return { why, forTrip, forTopic, line, learned, review, reply, heard, hub, button, tap, stop, walking: () => !!W && !!W.marks && !tape.paused, PAIRS, wrong };
};
