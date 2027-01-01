// Defterim — Le Voyage: the train trip inside Learn (course.js: texts, words.js: meanings, art.js: drawings, sounds.js: voices).
// Saved in db.trip = { d: {stop: times finished}, days: {date: {xp, l: lessons, p: perfect ones, s: stories, by: {device: the same}}}, miss/ok: {item: last time}, rev: {word: when and how well you last knew it} }.
// Every number only grows, so two devices can be joined by taking the larger one.
window.Trip = app => {
  const { $, $$, esc, shuffle, haptic, toast, db, save, confetti } = app, C = window.TRIP, A = window.TRIP_ART, S = window.TRIP_SOUNDS, ic = A.icon;
  const root = $('#trip'), box = $('#tl');
  const st = () => { const t = db().trip = db().trip || {}; for (const k of ['d', 'days', 'miss', 'ok', 'rev']) t[k] = t[k] || {}; return t; };
  const set = () => db().settings;
  let calm = false; // the trip has its own switch: many devices ask for less motion without their owner knowing
  function motion() { calm = set().tripAnim === false; root.classList.toggle('calm', calm); box.classList.toggle('calm', calm); }
  motion();
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const nb = s => s.replace(/ ([?!:;»])/g, '\u00a0$1');
  const bare = s => s.replace(/[\u00a0]/g, ' ').replace(/[.,!?…:;]/g, '').replace(/ +/g, ' ').trim();
  const same = s => bare(s).toLowerCase().replace(/œ/g, 'oe').replace(/[’‘`´]/g, "'");
  const plain = s => same(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const pick = a => a[Math.random() * a.length | 0];
  const NAMES = /^(d’|l’)?(Moustache|Inès|Gaston|Zoé|Malik|Lucie|Paul|Nino|Mamie|Rose|Amara|Hugo|Théo|Biscuit|Lyon|Paris|Marseille|Nice|Bordeaux|Dakar|Turquie|Turkey|France|Italie|Italy|Espagne|Spain|Canada|Noël|Christmas|Mars|Coupe|World|Cup|I|I’m|I’ve|I’ll|I’d|French|English|Sundays?|Mondays?|Tuesdays?|Wednesdays?|Thursdays?|Fridays?|Saturdays?|March|Rose’s)$/;

  // ---------- course: texts to items, cities to a line of stops ----------
  const ALL = {}, NODES = [], WORDV = 'ILHCKP'; // six clear voices take turns with the single words
  C.cities = C.raw.map((raw, ci) => {
    const rows = raw.split('\n'), [id, name, level, about] = rows[0].slice(2).split('|'), c = { id, name, level, about, ci, stops: [] }; let s = null, part = null;
    for (const l of rows.slice(1)) {
      if (l.startsWith('## ')) { const [k, n] = l.slice(3).split('|'); part = c[k] = { name: n, text: [] }; s = null; }
      else if (part) part.text.push(l);
      else if (l.startsWith('@ ')) { const [n, g] = l.slice(2).split('|'); s = { name: n, goal: g, w: [], l: [], r: [], ci, key: id + c.stops.length }; c.stops.push(s); }
      else if (l.startsWith('? ')) s.tip = l.slice(2).split('|');
      else if (l.startsWith('= ')) l.slice(2).split(' ; ').forEach((x, i) => { const [fr, en, pic] = x.split('|'), k = s.key + 'w' + i; s.w.push(ALL[k] = { id: k, fr, en, pic, v: WORDV[i % 6], word: true, s }); });
      else if (l.startsWith('> ')) { const [q, ok] = l.slice(4).split('|'); s.r.push({ v: l[2], raw: q, q: nb(q), ok }); }
      else { const [f, en] = l.slice(2).split('|'), gap = /\[(.+)\]/.exec(f)[1], raw = f.replace(/[\[\]]/g, ''), k = s.key + 'l' + s.l.length; s.l.push(ALL[k] = { id: k, v: l[0], raw, fr: nb(raw), gapped: nb(f.replace(/\[.+\]/, '____')), gap, en, s }); }
    }
    return c;
  });
  C.cities.forEach((c, ci) => {
    const n = (type, key, x) => NODES.push({ id: `${c.id}-${key}`, type, city: c, ci, ...x });
    const stop = i => n('stop', 's' + i, { name: c.stops[i].name, goal: c.stops[i].goal, stop: c.stops[i], max: 3 });
    stop(0); stop(1); n('chest', 'c0', { name: 'A little present', max: 1 }); stop(2);
    n('story', 'story', { ...c.story, goal: 'Story', max: 1 }); stop(3); n('practice', 'p', { name: 'Practice', goal: 'Your mistakes and older words', max: 1 }); stop(4);
    n('radio', 'radio', { ...c.radio, goal: 'Listen to the radio', max: 1 }); stop(5); n('story', 'story2', { ...c.story2, goal: 'Story', max: 1 }); n('chest', 'c1', { name: 'A little present', max: 1 });
    n('final', 'final', { name: `Goodbye, ${c.name}`, goal: 'A mix of everything. Then your passport stamp!', max: 1 });
  });
  const LEVELS = { A1: 'First words and simple talks', A2: 'Everyday life, past and future', B1: 'Opinions, stories and what ifs', B2: 'Nuance, debate and idioms' };
  const lvl = n => Math.min(n.max, st().d[n.id] || 0);
  const current = () => { let k = -1; NODES.forEach((n, i) => { if (lvl(n)) k = i; }); return k + 1 < NODES.length ? k + 1 : -1; }; // the stop after the furthest one finished

  // ---------- days, streak, goal ----------
  const key = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  // each device counts its own points of a day (by), so a day worked on two devices adds up when they join
  let dev = localStorage.getItem('defterim.device'); if (!dev) { dev = Math.random().toString(36).slice(2, 7); try { localStorage.setItem('defterim.device', dev); } catch (e) {} }
  const total = d => { const o = {}; for (const x of [d, ...Object.values(d.by || {})]) for (const k in x) if (k !== 'by') o[k] = (o[k] || 0) + x[k]; return o; };
  const days = () => Object.fromEntries(Object.entries(st().days).map(([k, d]) => [k, total(d)]));
  const dueWords = () => { const r = st().rev; return Object.keys(r).filter(id => ALL[id] && app.rev.due(r[id])).sort((a, b) => r[a] - r[b]); }; // words and sentences of finished stops, on the day they should come back
  const today = () => total(st().days[key()] || {});
  const xpAll = () => Object.values(days()).reduce((a, d) => a + (d.xp || 0), 0);
  function streak() { const d = new Date(), ds = days(); let n = 0; if (!ds[key(d)]?.xp) d.setDate(d.getDate() - 1); while (ds[key(d)]?.xp) { n++; d.setDate(d.getDate() - 1); } return n; }
  const goal = () => set().tripGoal || 30;
  function earn(xp, more = {}) { const t = st(), o = t.days[key()] = t.days[key()] || {}, by = o.by = o.by || {}, d = by[dev] = by[dev] || {}; d.xp = (d.xp || 0) + xp; for (const k in more) d[k] = (d[k] || 0) + more[k]; }
  const QUESTS = [['Reach your daily goal', () => today().xp || 0, () => goal()], ['Finish 2 lessons', () => today().l || 0, () => 2], ['One lesson with 90% or more', () => today().p || 0, () => 1]];
  const sum = k => Object.values(days()).reduce((a, d) => a + (d[k] || 0), 0);
  function best() { let m = 0, n = 0, prev = null; const ds = days(); for (const k of Object.keys(ds).filter(k => ds[k].xp).sort()) { const t = Date.parse(k + 'T12:00'); n = prev && Math.round((t - prev) / 864e5) === 1 ? n + 1 : 1; prev = t; m = Math.max(m, n); } return m; }
  const learnedWords = () => NODES.filter(n => n.type === 'stop' && lvl(n)).length * 10;
  const BADGES = [['First trip', 'Finish 1 lesson', () => sum('l') >= 1, 'stop'], ['Three days', '3 days in a row', () => best() >= 3, 'flame'], ['A whole week', '7 days in a row', () => best() >= 7, 'flame'], ['Sharp ear', 'Finish 2 stories or radios', () => sum('s') >= 2, 'radio'], ['50 words', 'Learn 50 words', () => learnedWords() >= 50, 'story'], ['250 words', 'Learn 250 words', () => learnedWords() >= 250, 'story'], ['500 words', 'Learn 500 words', () => learnedWords() >= 500, 'story'], ['Precise', '5 lessons with 90% or more', () => sum('p') >= 5, 'check'], ['500 points', 'Collect 500 points', () => xpAll() >= 500, 'bolt'], ['A2 traveller', 'Get all four A1 stamps', () => ['paris', 'lyon', 'marseille', 'nice'].every(c => st().d[c + '-final']), 'final'], ['B1 traveller', 'Get every A2 stamp', () => ['bordeaux', 'toulouse', 'strasbourg'].every(c => st().d[c + '-final']), 'final'], ['Bout du voyage', 'Reach the end in Annecy', () => !!st().d['annecy-final'], 'final']];

  // ---------- sounds: small effects made on the spot, voices from files ----------
  let ac = null;
  const fxOn = () => set().tripFx !== false;
  let out = null, rest = 0;
  function studio() { // every small sound goes through a soft room, so nothing is a bare electronic beep
    ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state !== 'running') ac.resume();
    clearTimeout(rest); rest = setTimeout(() => ac.suspend(), 4000); // the sound engine sleeps between effects
    if (out) return; out = ac.createGain(); const soft = ac.createDynamicsCompressor(), room = ac.createConvolver(), wet = ac.createGain(), n = ac.sampleRate * .7 | 0, b = ac.createBuffer(2, n, ac.sampleRate);
    for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let y = 0; for (let i = 0; i < n; i++) { y += ((Math.random() * 2 - 1) - y) * .35; d[i] = y * (1 - i / n) ** 4; } }
    room.buffer = b; wet.gain.value = .3; out.connect(soft); out.connect(room).connect(wet).connect(soft); soft.connect(ac.destination);
  }
  function tone(f, t, len, vol, type = 'sine', to) {
    const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + len);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .004); g.gain.exponentialRampToValueAtTime(.0004, t + len); o.connect(g).connect(out); o.start(t); o.stop(t + len + .02);
  }
  function knock(t, vol, hz, len = .03) { // the touch of a mallet, a tile or a stamp
    const n = ac.sampleRate * len | 0, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0), s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 3; s.buffer = b; f.type = 'lowpass'; f.frequency.value = hz; g.gain.value = vol; s.connect(f).connect(g).connect(out); s.start(t);
  }
  const play = fn => { if (!fxOn()) return; try { studio(); fn(ac.currentTime + .005); } catch (e) {} };
  const note = (f, at = 0, len = .16, type = 'sine', vol = .16, to) => play(t => tone(f, t + at, len, vol, type, to));
  const bell = (f, at = 0, vol = .16, len = .7) => play(t => { t += at; tone(f, t, len, vol); tone(f * 2, t, len * .55, vol * .35); tone(f * 3, t, len * .25, vol * .14); }); // small, bright and clean
  const pluck = (f, at = 0, vol = .2, len = .3) => play(t => { t += at; tone(f, t, len, vol, 'triangle'); tone(f * 2, t, len * .4, vol * .18); });
  const wood = (f, at = 0, vol = .2, len = .13) => play(t => { t += at; tone(f, t, len, vol, 'sine', f * .94); tone(f * 2.4, t, len * .4, vol * .2); knock(t, vol * .6, 1500, .018); });
  const UP = [0, 2, 4, 5, 7]; // right answers in a row climb a little
  const fx = {
    tap: () => wood(620 + Math.random() * 40, 0, .15, .06), drop: () => wood(440, 0, .14, .08),
    good: (n = 1) => { const k = 2 ** (UP[Math.min(4, Math.max(0, n - 1))] / 12); bell(1046.5 * k, 0, .15, .3); bell(1568 * k, .085, .2, .8); bell(2093 * k, .17, .07, .9); },
    bad: () => { pluck(311.1, 0, .2, .22); pluck(233.1, .13, .2, .34); },
    pair: () => { bell(1318.5, 0, .11, .3); bell(1760, .07, .12, .45); },
    win: () => { [784, 1046.5, 1318.5, 1568].forEach((f, i) => bell(f, i * .09, .16, .5)); [1046.5, 1318.5, 1568, 2093].forEach(f => bell(f, .42, .11, 1.5)); },
    chest: () => [784, 987.8, 1174.7, 1568, 1975.5, 2349.3].forEach((f, i) => bell(f, i * .055, .12, .8)), stamp: () => play(t => { knock(t, 2.2, 520, .12); tone(130, t, .16, .5, 'sine', 60); }), count: () => wood(900, 0, .04, .03)
  };
  const el = new Audio(); el.setAttribute('playsinline', ''); el.preload = 'auto';
  let primed = false, playing = 0, talker = null;
  function prime() { if (primed) return; primed = true; el.src = app.silent(); const p = el.play(); if (p) p.catch(e => { if (e.name === 'NotAllowedError') primed = false; }); } // a tap lets this player speak later without one
  const STORE = 'defterim-voice-trip2'; // kept across updates, like the other voice
  try { caches.delete('defterim-voice-trip'); } catch (e) {} // the first recordings, replaced by better ones
  const low = t => t[0].toLowerCase() + t.slice(1);
  const find = (v, t) => S[v + '|' + t] || (t.includes(' ') ? null : S['w|' + t.toLowerCase()]) || Object.keys(C.cast).map(k => S[k + '|' + t]).find(Boolean) || S['w|' + low(t)];
  const url = s => `audio/${s.slice(0, 2)}/${s.slice(2, 12)}.mp3`;
  async function file(u) {
    try { const c = await caches.open(STORE), hit = await c.match(u); if (hit) return hit.blob(); const r = await fetch(u); if (!r.ok) throw 0; await c.put(u, r.clone()); return r.blob(); }
    catch (e) { const r = await fetch(u); if (!r.ok) throw e; return r.blob(); }
  }
  async function speak(v, text, slow, who) {
    const me = ++playing; hush(); if (telling) { telling = false; app.hush(); }
    const s = find(v, text.replace(/\u00a0/g, ' ').trim());
    if (!s) { if (!/^\S{1,2}’$/.test(text)) app.say(text); return; } // l’ and t’ have no sound of their own
    try {
      const b = await file(url(s)); if (me !== playing) return;
      if (el.dataset.u) URL.revokeObjectURL(el.dataset.u);
      el.src = el.dataset.u = URL.createObjectURL(b); el.preservesPitch = true; el.playbackRate = slow ? .68 : 1;
      talker = who || null; if (talker) wake(talker, 3200); const env = s.slice(12); let was = '';
      await el.play();
      (function lips() { if (me !== playing || el.paused || el.ended) { if (me === playing) hush(); return; } const m = env[el.currentTime * 14 | 0] || '0'; if (talker && m !== was) talker.style.setProperty('--m', (was = m) / 9); setTimeout(lips, 45); })();
      await new Promise(r => { const t = setInterval(() => { if (me !== playing || el.ended || el.paused) { clearInterval(t); r(); } }, 60); });
    } catch (e) { if (me === playing && !(e && e.name === 'NotAllowedError')) app.say(text); }
  }
  // a sentence you have put together yourself is read by the app's own voice, right or wrong: the recorded voice would give the right one away
  let telling = false; const gapped = (q, w) => q.show.replace('____', w), isGap = q => q.t === 'pick' && !!q.show && q.show.includes('____');
  const EAR = (off = '') => `<button data-built aria-label="Listen to your sentence"${off}>${ic.ear}</button>`;
  async function sayBuilt(t) {
    t = (t || '').replace(/\u00a0/g, ' ').trim(); if (!t) return; quiet(); t = t.replace(/\p{L}/u, c => c.toUpperCase());
    if (app.voiced()) { app.say(t); telling = true; return; }
    const ws = t.split(' ').map(w => bare(w).toLowerCase()).filter(w => w && find('w', w)); if (!ws.length) return app.say(t); // no voice on this phone: the recorded words, one after another
    let mine = playing; for (const w of ws) { mine++; await speak('w', w); if (playing !== mine) return; }
  }
  function myWords() { const q = L.qs[L.at]; return isGap(q) ? L.done ? '' : gapped(q, L.sel === null ? '…' : q.opts[L.sel]) : q.t === 'tiles' ? L.picked.map(i => q.tiles[i]).join(' ') : q.t === 'type' ? $('#lin').value : ''; }
  function hush() { if (talker) talker.style.setProperty('--m', 0); talker = null; }
  function quiet() { playing++; hush(); el.pause(); if (telling) { telling = false; app.hush(); } }
  let got = null; // which voice files are already on this device (looked up once)
  async function fetchCity(ids, onStep) { // voices for offline use, a few at a time
    if (!got) try { got = new Set((await (await caches.open(STORE)).keys()).map(r => r.url.slice(r.url.indexOf('/audio/') + 1))); } catch (e) { got = new Set(); }
    const urls = [...new Set(Object.values(S).filter(s => !ids || ids.includes(s.slice(0, 2))).map(url))].filter(u => !got.has(u)); if (!urls.length && onStep) onStep(1); let i = 0, n = 0, failed = 0;
    await Promise.all(Array.from({ length: 5 }, async () => { while (i < urls.length) { const u = urls[i++]; try { await file(u); got.add(u); } catch (e) { failed++; } onStep && onStep(++n / urls.length); } }));
    return !failed;
  }

  // ---------- the line on the map ----------
  const PALS = { paris: 'PNLGIB', lyon: 'TCRHKZ', marseille: 'INPTLM', nice: 'HCKRZB', bordeaux: 'TGRKCI', toulouse: 'LGZNHR', strasbourg: 'KTPLNC', lille: 'HICKZL', nantes: 'RNGIPT', montpellier: 'PKRGLB', rennes: 'CHLTIR', annecy: 'GZKNRI' }; // who waits beside the line
  const PAINT = { paris: ['#e0485a', '#a02a39'], lyon: ['#ec7a3c', '#a94c1b'], marseille: ['#f0a020', '#a96c0a'], nice: ['#1fa3a8', '#11696d'], bordeaux: ['#d5587f', '#93304f'], toulouse: ['#f0a93c', '#a86d12'], strasbourg: ['#d8505a', '#93303a'], lille: ['#e08a3a', '#9b5613'], nantes: ['#e2596a', '#9c3040'], montpellier: ['#3a9bc0', '#1f6482'], rennes: ['#ec8a5c', '#a5532c'], annecy: ['#5cb070', '#2f7442'] };
  const GAP = 90, TOP = 92, WAVE = [0, -44, -70, -44, 0, 44, 70, 44], X = i => 170 + WAVE[i % 8], per = NODES.length / C.cities.length, ROOM = 52, H = TOP + per * GAP + ROOM - 16;
  const Y = k => { const cur = current(), i = k % per; return TOP + i * GAP + (cur >= 0 && NODES[cur].ci === NODES[k].ci && k >= cur ? ROOM : 0); }; // room for the Start sign above the next stop
  let openNode = null, stopAt = null, eye = null;
  function line_(ci) {
    const cur = current(), o = ci * per;
    return NODES.slice(o, o + per).map((n, i) => { const k = o + i, done = lvl(n), state = done ? done >= n.max && n.max > 1 ? 'full' : 'done' : k === cur ? 'now' : k < cur ? 'done' : 'shut'; return `<button class="tn ${state} k-${n.type}" data-n="${k}" style="left:${X(i) - 36}px;top:${Y(k) - 33}px" aria-label="${esc(n.name)}${state === 'shut' ? ', locked' : ''}">${done >= n.max && n.type !== 'chest' ? ic.check : ic[n.type]}${n.max > 1 && done ? `<span class="pips">${[0, 1, 2].map(p => `<i class="${p < done ? 'on' : ''}"></i>`).join('')}</span>` : ''}${state === 'now' ? '<em>Start</em>' : ''}</button>`; }).join('')
      + [2, 6, 10].map((i, j) => `<div class="tpal" style="left:${X(i) > 170 ? 0 : 232}px;top:${Y(o + i) - 88}px">${A.char(PALS[C.cities[ci].id][j])}</div>`).join('');
  }
  function fill(c, on) { const ci = +c.dataset.ci, l = c.querySelector('.tline'); if (on === !!l.firstChild) return; l.innerHTML = on ? line_(ci) : ''; }
  function home(moved) {
    const cur = current(), t = today(); let last = ''; openNode = null;
    root.innerHTML = `<div class="tbar"><button data-pass aria-label="Passport and streak"><span class="${t.xp ? '' : 'off'}">${ic.flame}</span><b>${streak()}</b></button><button data-pass aria-label="Points today"><span>${ic.bolt}</span><b>${t.xp || 0} / ${goal()}</b><i class="tgoal"><i style="width:${Math.min(100, (t.xp || 0) / goal() * 100)}%"></i></i></button>${more.button()}<button data-pass class="tpass">Passport</button></div>`
      + C.cities.map((c, ci) => {
        const [node, edge] = PAINT[c.id], sec = c.level === last ? '' : `<div class="tsec"><b>${c.level}</b><span>${LEVELS[c.level]}</span></div>`; last = c.level;
        return `${sec}<div class="tcity" data-ci="${ci}" style="--node:${node};--edge:${edge}"><div class="tsign"><div><small>${esc(c.name)}, ${c.level}</small><h2>${esc(c.about)}</h2></div><button data-guide="${ci}" aria-label="Guidebook">${ic.story}</button></div><div class="tline" style="height:${H}px"></div></div>`;
      }).join('') + `<div class="tend">${A.char('M')}<p>Terminus! Annecy is the last stop, for now.</p></div>`;
    if (eye) eye.disconnect();
    eye = new IntersectionObserver(es => es.forEach(e => fill(e.target, e.isIntersecting)), { root: $('#main'), rootMargin: '500px 0px' });
    const at_ = NODES[cur < 0 ? NODES.length - 1 : cur].ci;
    $$('#trip .tcity').forEach((c, i) => { if (Math.abs(i - at_) < 2) fill(c, true); eye.observe(c); });
    place(cur < 0 ? NODES.length - 1 : cur, moved);
  }
  function place(k, moved) { // bring the next stop into view; when a new one has just opened, it lands with a small bounce
    const c = $(`#trip [data-ci="${NODES[k].ci}"]`), l = c && c.querySelector('.tline'); if (!l) return;
    const fresh = moved && stopAt !== null && stopAt !== k; stopAt = k;
    if (moved || moved === undefined) requestAnimationFrame(() => { const m = $('#main'); m.scrollTo({ top: c.offsetTop + l.offsetTop + Y(k) - m.clientHeight * .45, behavior: moved && !calm ? 'smooth' : 'auto' }); });
    if (fresh && !calm) { const b = $(`#trip [data-n="${k}"]`); setTimeout(fx.pair, 420); if (b) b.animate([{ transform: 'scale(.4)', opacity: 0 }, { transform: 'scale(1.14)', opacity: 1, offset: .6 }, { transform: 'scale(.96)', offset: .8 }, { transform: 'none' }], { duration: 520, delay: 260, fill: 'backwards', easing: 'ease-out' }); }
  }
  function bubble(k) {
    const n = NODES[k], old = $('#trip .tpop'); if (old) old.remove();
    if (openNode === k) { openNode = null; return; } openNode = k;
    const b = $(`#trip [data-n="${k}"]`), done = lvl(n), shut = !done && k !== current(), x = parseFloat(b.style.left) + 36;
    const p = document.createElement('div'); p.className = 'tpop'; p.style.top = parseFloat(b.style.top) + 92 + 'px'; p.style.setProperty('--x', x + 'px');
    const go = paused && paused.n === n ? 'Continue' : n.type === 'chest' ? done ? '' : 'Open' : n.type === 'stop' ? done >= 3 ? 'Practise again' : done ? `Round ${done + 1} of 3` : 'Start' : done ? 'Play again' : 'Start';
    p.innerHTML = `<b>${n.stop || n.text ? ear_(esc(n.name), esc(n.name)) : esc(n.name)}</b><p>${esc(n.goal || (done ? 'Already opened.' : 'Something nice is inside.'))}</p>${go ? `<button data-go="${k}">${shut ? 'Skip ahead to here' : go}</button>` : ''}`;
    b.parentElement.append(p); fx.tap(); p.scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' });
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) { const p = $('#trip .tpop'); if (p && !e.target.closest('.tpop')) { p.remove(); openNode = null; } return; }
    prime(); haptic(); const d = b.dataset;
    if ('pass' in d) passport(); else if ('hub' in d) more.hub(); else if (d.guide) guide(+d.guide); else if (d.n) bubble(+d.n); else if (d.go) { openNode = null; start(NODES[+d.go]); }
  });

  // ---------- making a lesson ----------
  const mean = x => x.en;
  const some = (arr, n, not = [], f = x => x) => { const out = []; for (const x of shuffle(arr)) { const v = f(x); if (!not.includes(v) && !out.some(o => f(o) === v)) out.push(x); if (out.length === n) break; } return out; };
  const cutup = t => { const w = t.split(' ').map(bare).filter(x => x && x !== '«' && x !== '»'); if (!NAMES.test(w[0])) w[0] = low(w[0]); return w; };
  const tok = s => cutup(s.raw), tokEn = s => cutup(s.en);
  const REPLIES = C.cities.map(c => c.stops.flatMap(s => s.r));
  const kind = t => /^(oui|non|bien sûr|mais oui|volontiers|d’accord|certes)/i.test(t) ? 1 : 0; // wrong replies come from other talks; yes/no answers never compete with each other
  // tap a French word to see what it means
  const LEX = new Map(window.TRIP_WORDS.split(';').map(x => x.split('='))); for (const k in ALL) if (ALL[k].word) { const f = ALL[k].fr.toLowerCase().replace(/^(une?|des|du|de la|la|le|les) |^(de l’|l’)/, ''); if (!f.includes(' ') && !LEX.has(f)) LEX.set(f, ALL[k].en); }
  function gloss(w) { const t = bare(w).toLowerCase().replace(/[«»()]/g, ''); if (LEX.has(t)) return LEX.get(t); const m = /^(\w+’|[a-zà-ÿ]+’)(.+)$/.exec(t); return m && LEX.has(m[2]) ? (LEX.get(m[1]) ? LEX.get(m[1]).split(',')[0] + ' + ' : '') + LEX.get(m[2]) : ''; }
  const tips = fr => fr.split(' ').map(w => { const g = gloss(w); return g ? `<button class="hw" data-hw="${esc(g)}">${esc(w)}</button>` : esc(w); }).join(' ');
  // English has one "you" and one "we": say which French one is meant, so a right answer is never marked wrong
  const which = x => { if (x.word) return ''; const f = ' ' + plain(x.raw) + ' ', e = x.en.toLowerCase(), has = r => r.test(f); return / il faut /.test(f) && /\b(you|we)\b/.test(e) ? 'il faut' : /\b(we|let’s|us|our)\b/.test(e) && has(/ on /) ? 'on' : /\bwe\b/.test(e) && has(/ nous /) ? 'nous' : has(/ (vous|votre|vos|[a-z]+-vous) /) || /^ (?!chez )[a-z]+ez /.test(f) ? 'vous' : /^ (tourne|parle|pose|souffle|dis-moi|eteins|clique|allume|attends|mets|prends|reste|regarde) /.test(f) ? 'tu' : (/\byour?\b/.test(e) || / t'| toi |-toi /.test(f)) && has(/ (tu|te|toi|ton|ta|tes|t'[a-z]+|[a-z]+-tu|[a-z]+-toi) /) ? 'tu' : ''; };
  const Q = {
    pic: (x, s) => ({ t: 'pic', x, ask: `Which one of these is “${mean(x)}”?`, opts: shuffle([x, ...some(s.w.filter(w => w.pic), 3, [x.pic], w => w.pic)]) }),
    mean: (x, s) => ({ t: 'pick', x, ask: 'What does it mean?', show: x.fr, auto: true, ans: mean(x), opts: shuffle([mean(x), ...some(x.word ? s.w : s.l, 2, [mean(x)], mean).map(mean)]) }),
    hear: (x, s) => ({ t: 'pick', x, ask: 'What do you hear?', fr: 2, auto: true, big: true, ans: x.fr, opts: shuffle([x.fr, ...some(x.word ? s.w : s.l, 2, [x.fr], w => w.fr).map(w => w.fr)]) }),
    gap: (x, s) => ({ t: 'pick', x, ask: 'Fill in the blank', fr: 1, show: x.gapped, hint: mean(x), ans: x.gap, opts: shuffle([x.gap, ...some(s.l, 2, [x.gap], w => w.gap).map(w => w.gap)]) }),
    reply: (r, s) => ({ t: 'pick', x: { id: '', v: r.v, raw: r.raw, fr: r.q }, ask: 'What do you answer?', fr: 1, show: r.q, auto: true, ans: nb(r.ok), opts: shuffle([r.ok, ...some(REPLIES[s.ci].filter(o => !s.r.includes(o) && !(kind(o.ok) && kind(r.ok))), 2, [r.ok], o => o.ok).map(o => o.ok)].map(nb)), sayAns: r.ok }),
    read: (x, s) => ({ t: 'tiles', x, ask: 'Write this in English', show: x.fr, auto: true, en: true, tiles: shuffle([...tokEn(x), ...some(s.l.flatMap(tokEn), 3, tokEn(x).map(t => t.toLowerCase()), t => t.toLowerCase())]) }),
    build: (x, s) => ({ t: 'tiles', x, ask: 'Write this in French', show: mean(x), hint: which(x), tiles: shuffle([...tok(x), ...some(s.l.flatMap(tok), 3, tok(x).map(t => t.toLowerCase()), t => t.toLowerCase())]) }),
    listen: (x, s) => ({ t: 'tiles', x, ask: 'Tap what you hear', auto: true, big: true, tiles: shuffle([...tok(x), ...some(s.l.flatMap(tok), 2, tok(x).map(t => t.toLowerCase()), t => t.toLowerCase())]) }),
    type: x => ({ t: 'type', x, ask: 'Write it in French', show: mean(x), hint: which(x) }),
    dict: x => ({ t: 'type', x, ask: 'Write what you hear', auto: true, big: true }),
    pairs: xs => ({ t: 'pairs', xs, ask: 'Tap the matching pairs' }),
    pairsA: xs => ({ t: 'pairs', xs, heard: true, ask: 'Tap what you hear and its meaning' }),
    talk: x => ({ t: 'talk', x, ask: 'Speak this sentence', show: x.fr, hint: mean(x), auto: true, tries: 0 })
  };
  // Speaking: the phone's own speech recognition listens and marks the words it hears. Where it is missing or stays deaf
  // (some iPhone versions, above all from the home screen), the learner records and compares instead.
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition, APPLE = /iP(hone|ad|od)/.test(navigator.userAgent) || navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
  let ear = null, deaf = 0, hushTill = 0;
  const canRec = () => !!(navigator.mediaDevices && window.MediaRecorder), canCheck = () => !!SR && deaf < 2 && navigator.onLine;
  const canTalk = () => set().tripMic !== false && Date.now() > hushTill && (canCheck() || canRec()), aloud = (...xs) => canTalk() ? xs.map(Q.talk) : [];
  const word = (x, s) => x.pic && s.w.filter(w => w.pic).length > 3 ? Q.pic(x, s) : Q.mean(x, s);
  const intoFour = xs => { const out = [], seen = new Set(); for (const x of xs) { if (seen.has(mean(x))) continue; seen.add(mean(x)); out.push(x); if (out.length === 5) break; } return out; };
  const older = (n, k) => { const pool = NODES.slice(0, NODES.indexOf(n)).filter(x => x.type === 'stop' && lvl(x)).slice(-8).flatMap(x => x.stop.l); return some(pool, k, [], x => x.id); };
  function lesson(n) {
    if (n.type === 'stop') {
      const s = n.stop, l = s.l, w = s.w, r = lvl(n), old = s.ci > 0 || n.stop !== n.city.stops[0] ? older(n, 2) : [];
      const fresh = q => ({ ...q, tag: 'new' }), hard = q => ({ ...q, tag: 'hard' });
      if (r === 0) return [...w.slice(0, 4).map(x => fresh(word(x, s))), Q.pairs(w.slice(0, 5)), Q.read(l[0], s), Q.gap(l[2], s), Q.build(l[0], s), ...aloud(l[0]), ...w.slice(5, 8).map(x => fresh(word(x, s))), Q.pairsA(w.slice(5)), Q.listen(l[3], s), Q.read(l[1], s), Q.build(l[4], s), ...aloud(l[4]), Q.reply(s.r[0], s)];
      if (r === 1) return [Q.pairsA(some(w, 5)), Q.read(l[5], s), Q.hear(some(w, 1)[0], s), Q.build(l[6], s), ...aloud(l[6]), Q.gap(l[7], s), ...old.slice(0, 1).map(x => Q.read(x, x.s)), Q.listen(l[8], s), Q.reply(s.r[1], s), hard(Q.type(some(w, 1)[0])), ...aloud(l[8]), Q.read(l[9], s), Q.build(l[2], s), hard(Q.dict(some(w, 1)[0])), Q.build(l[3], s)];
      const m = shuffle(l); return [Q.listen(m[0], s), Q.build(m[1], s), hard(Q.type(m[2])), Q.gap(m[3], s), Q.pairsA(some(w, 5)), hard(Q.dict(m[4])), ...old.map(x => Q.build(x, x.s)), Q.read(m[5], s), ...aloud(m[6]), Q.hear(m[7], s), Q.reply(pick(s.r), s), hard(Q.type(m[8])), ...(canTalk() ? [more.reply(pick(s.r))] : []), Q.listen(m[9], s)];
    }
    const mix = (x, s, hard) => x.word ? pick([word, Q.hear, Q.type])(x, s) : pick(hard ? [Q.build, Q.listen, Q.gap, Q.dict, Q.read] : [Q.build, Q.listen, Q.gap, Q.read])(x, s);
    const of = x => x.s;
    if (n.type === 'final') { const l = shuffle(n.city.stops.flatMap(s => some(s.l, 2))), w = n.city.stops.map(s => some(s.w, 1)[0]); return [Q.pairs(intoFour(shuffle(w))), ...l.slice(0, 5).map(x => mix(x, of(x), true)), ...aloud(l[9]), ...l.slice(5, 9).map(x => mix(x, of(x), true)), ...aloud(l[0]), ...[pick(n.city.stops)].map(s => Q.reply(pick(s.r), s)), ...w.slice(0, 3).map(x => mix(x, of(x))), Q.build(l[10], of(l[10])), Q.listen(l[11], of(l[11]))]; }
    // practice: what went wrong lately, then words from finished stops
    const t = st(), homeOf = id => ALL[id].s;
    const bad = Object.keys(t.miss).filter(id => ALL[id] && t.miss[id] > (t.ok[id] || 0)).sort((a, b) => t.miss[b] - t.miss[a]).slice(0, 8);
    const seen = NODES.filter(x => x.type === 'stop' && lvl(x)).flatMap(x => [...x.stop.w, ...x.stop.l]), pool = seen.length ? seen : [...n.city.stops[0].w, ...n.city.stops[0].l];
    const rest = some(pool, 11 - bad.length, bad, x => x.id), xs = [...bad.map(id => ALL[id]), ...rest], w = pool.filter(x => x.word);
    const said = some(xs.filter(x => !x.word), 2, [], x => x.id); return [...shuffle(xs).map(x => mix(x, homeOf(x.id))), ...aloud(...said), Q.pairs(intoFour(shuffle(w)))];
  }

  // ---------- playing a lesson ----------
  let paused = null; // a lesson you left keeps its place until the app is closed
  let L = null; // { n, qs, at, right, first, combo, t0 }
  function open(html, cls = '') { document.documentElement.classList.add('inlesson'); box.className = 'on ' + cls + (calm ? ' calm' : ''); box.hidden = false; box.innerHTML = html; }
  function close(moved) { more.stop(); quiet(); stopMic(); stopEar(); L = null; document.documentElement.classList.remove('inlesson'); box.hidden = true; box.innerHTML = ''; box.className = ''; home(moved); }
  function start(n) {
    prime(); fetchCity([String(n.ci + 1).padStart(2, '0')]); haptic();
    if (n.type === 'chest') return openChest(n);
    if (n.type === 'story' || n.type === 'radio') return story(n);
    const back = paused && paused.n === n && paused; paused = null; begin(n, back ? back.qs : lesson(n), back);
  }
  function begin(n, qs, back) {
    if (!qs.length) return; L = back || { n, qs, at: 0, right: 0, first: qs.length, combo: 0, t0: Date.now() };
    open(`<div class="lt"><button data-x aria-label="Close">${ic.x}</button><div class="lp"><i></i><em></em></div></div><div class="lb" id="lb"></div><div class="lf" id="lf"></div>`); ask();
  }
  const scene = (q, body) => `<div class="lsc"><div class="lchar">${A.char(q.x.v || 'I')}</div><div class="lbub">${body}</div></div>`;
  const ears = q => `<span class="lear ${q.big ? 'only' : ''}"><button data-hear class="${q.big ? 'big' : ''}" aria-label="Listen">${ic.ear}</button>${q.big ? `<button data-slow aria-label="Listen slowly">${ic.slow}</button>` : ''}</span>`;
  function ask() {
    const q = L.qs[L.at]; quiet(); stopEar(); L.done = L.heard = false; L.sel = null; L.picked = [];
    $('#tl .lp i').style.width = L.at / L.qs.length * 100 + '%';
    if (q.again && !L.told) { L.told = true; return interlude(); }
    const tag = q.again ? ['miss', 'Previous mistake'] : q.tag === 'new' ? ['new', 'New word'] : q.tag === 'hard' ? ['hard', 'Hard exercise'] : null;
    let h = `${tag ? `<div class="ltag ${tag[0]}">${ic[tag[0] === 'miss' ? 'again' : tag[0] === 'new' ? 'stop' : 'bolt']}${tag[1]}</div>` : ''}<h2>${esc(q.ask)}</h2>`;
    if (q.t === 'pic') h += `<div class="lpics">${q.opts.map((o, i) => `<button data-o="${i}"><span>${o.pic}</span>${esc(o.fr)}</button>`).join('')}</div>`;
    if (q.t === 'pick') h += scene(q, `${q.auto || q.big ? ears(q) : ''}${isGap(q) ? `<span class="lear">${EAR()}</span>` : ''}${q.show ? `<p>${q.sayAns || q.show === q.x.fr ? tips(q.show) : esc(q.show).replace('____', '<u></u>')}</p>` : ''}${q.hint ? `<small>${esc(q.hint)}</small>` : ''}`) + `<div class="lopts">${q.opts.map((o, i) => `<button data-o="${i}" class="${q.fr ? 'fr' + q.fr : ''}">${q.fr ? ic.ear : ''}<span>${esc(o)}</span></button>`).join('')}</div>`;
    if (q.t === 'tiles') h += scene(q, `${q.auto ? ears(q) : ''}${q.show ? `<p>${q.en ? tips(q.show) : esc(q.show)}</p>` : ''}${q.hint ? `<small class="lwho">with “${q.hint}”</small>` : ''}`) + `<div class="lline"></div>${q.en ? '' : `<div class="lsayit">${EAR(' disabled')}</div>`}<div class="ltiles">${q.tiles.map((w, i) => `<span><button data-t="${i}">${esc(w)}</button></span>`).join('')}</div>`;
    if (q.t === 'type') h += scene(q, `${q.auto ? ears(q) : ''}${q.show ? `<p>${esc(q.show)}</p>` : ''}${q.hint ? `<small class="lwho">with “${q.hint}”</small>` : ''}`) + `<input id="lin" autocapitalize="off" autocorrect="off" spellcheck="false" autocomplete="off" enterkeyhint="done" aria-label="Your answer" placeholder="Type in French"><div class="lacc">${['é', 'è', 'ê', 'à', 'â', 'ç', 'î', 'ô', 'û', 'œ', '’'].map(a => `<button data-a="${a}">${a}</button>`).join('')}${EAR()}</div>`;
    if (q.t === 'pairs') { L.left = q.xs.length; h += `<div class="lpairs"><div>${shuffle(q.xs).map(x => `<button data-p="${x.id}" data-side="${q.heard ? 'f' : 'm'}" ${q.heard ? `aria-label="Sound"` : ''}>${q.heard ? `${ic.ear}<i class="wave2"><b></b><b></b><b></b><b></b><b></b><b></b></i>` : esc(mean(x))}</button>`).join('')}</div><div>${shuffle(q.xs).map(x => `<button data-p="${x.id}" data-side="${q.heard ? 'm' : 'f'}">${esc(q.heard ? mean(x) : x.fr)}</button>`).join('')}</div></div>`; }
    if (q.t === 'talk') h += scene(q, `${ears(q)}<p class="said">${q.show.split(' ').map(w => `<span>${tips(w)}</span>`).join(' ')}</p><small>${esc(q.hint)}</small>`) + ((q.cmp = q.cmp || !canCheck()) ? '' : `<div class="lmic"><button data-ear>${ic.mic}<b>${q.free ? 'Tap to answer' : 'Tap to speak'}</b></button><p role="status"></p></div>`) + `<div class="lmic" ${q.cmp ? '' : 'hidden'}><button data-mic aria-label="Record">${ic.mic}</button><p>${SR ? 'Your phone can’t check speech right now. ' : ''}Tap, ${q.free ? 'answer' : 'say the sentence'}, tap again. Then compare.</p><div hidden><button data-mine>My voice</button>${q.free ? `<button data-os="${esc(q.sayAns)}">${esc(q.ans)}</button>` : `<button data-hear>${esc(C.cast[q.x.v])}</button>`}</div></div>`;
    $('#lb').innerHTML = `<div class="lq">${h}</div>`; $('#lb').scrollTop = 0;
    $('#lf').className = 'lf'; $('#lf').innerHTML = q.t === 'pairs' ? '' : q.t === 'talk' ? '<button class="lgo soft" data-nomic>I can’t speak now</button>' + (q.cmp ? '<button class="lgo" data-ok disabled>Done</button>' : '') : '<button class="lgo" data-check disabled>Check</button>';
    wake(who(), 2800); if (q.auto) hear();
    if (q.t === 'type') { const i = $('#lin'); i.focus({ preventScroll: true }); i.oninput = () => { $('#lf [data-check]').disabled = !i.value.trim(); }; i.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); if (L.done) next(); else if (i.value.trim()) check(); } }; }
  }
  function hint(b) { const old = $('#tl .lhint'), was = old && old.parentElement === b; if (old) old.remove(); if (was) return; const p = document.createElement('i'); p.className = 'lhint'; p.textContent = b.dataset.hw; b.append(p); const x = p.getBoundingClientRect(); if (x.left < 8) p.style.marginLeft = 8 - x.left + 'px'; else if (x.right > innerWidth - 8) p.style.marginLeft = innerWidth - 8 - x.right + 'px'; if (!L || !L.done) speak('w', bare(b.firstChild.textContent).toLowerCase()); }
  // Characters rest between small moments of life: one or two of those in view move at a time, the rest cost the phone nothing.
  const within = e => { const r = e.getBoundingClientRect(); return r.width && r.bottom > 0 && r.top < innerHeight; };
  let beat = 0;
  function wake(c, ms = 2600) { if (!c || calm) return; c.classList.add('alive'); clearTimeout(c.nap); c.nap = setTimeout(() => c.classList.remove('alive'), ms); }
  function blink(c) { c.classList.add('blk'); setTimeout(() => c.classList.remove('blk'), 280); }
  setInterval(() => {
    if (document.hidden || calm || $('#s-learn').hidden || root.hidden) return;
    const pool = $$(box.hidden ? '#trip .ch' : '#tl .ch').filter(within); if (!pool.length) return; beat++;
    blink(pool[Math.random() * pool.length | 0]);
    if (pool.length === 1) { if (beat % 3) wake(pool[0], 1600); } else if (beat % 3 === 1) for (const c of shuffle(pool).slice(0, pool.length > 4 ? 2 : 1)) wake(c, 2300);
  }, 1500);
  let lastMood = 0;
  function react(c, ok, big) { // one short reaction, never the same twice in a row, then back to normal
    if (!c) return; c.classList.remove('happy', 'sad', 'dance', 'h1', 'h2', 'h3'); void c.getBoundingClientRect(); clearTimeout(c.mood);
    lastMood = 1 + (lastMood + (Math.random() * 2 | 0)) % 3; c.classList.add(...(!ok ? ['sad'] : big ? ['dance'] : ['happy', 'h' + lastMood]));
    c.mood = setTimeout(() => c.classList.remove('happy', 'sad', 'dance', 'h1', 'h2', 'h3'), !ok ? 1500 : big ? 1920 : 1250);
  }
  const who = () => $('#tl .lchar .ch');
  const hear = slow => { const q = L.qs[L.at]; speak(q.x.v, q.x.raw || q.x.fr, slow, who()); };
  function interlude() {
    $('#lb').innerHTML = `<div class="lq lmid">${A.char('M', 'happy')}<h2>Let’s correct the exercises you missed!</h2></div>`; $('#lf').className = 'lf'; $('#lf').innerHTML = '<button class="lgo" data-again>Continue</button>'; speak('M', pick(C.cheers.bad), false, $('#lb .ch'));
  }
  function check() {
    const q = L.qs[L.at]; if (L.done) return;
    let ok, note = '';
    if (q.t === 'pic') { ok = q.opts[L.sel] === q.x; }
    else if (q.t === 'pick') ok = q.opts[L.sel] === q.ans;
    else if (q.t === 'tiles') ok = plain(L.picked.map(i => q.tiles[i]).join(' ')) === plain((q.en ? tokEn(q.x) : tok(q.x)).join(' '));
    else { const v = $('#lin').value, a = q.x.raw || q.x.fr; ok = plain(v) === plain(a); if (ok && same(v) !== same(a)) note = 'Watch the accents'; if (!ok && app.slip(plain(v), plain(a))) { ok = true; note = 'Almost, check the spelling'; } $('#lin').blur(); $('#lin').readOnly = true; }
    result(ok, note);
  }
  function result(ok, note) {
    const q = L.qs[L.at], t = st(), ids = q.xs ? q.xs.map(x => x.id) : [q.x.id]; L.done = true; if (!q.again && !q.xs && t.rev[q.x.id]) t.rev[q.x.id] = app.rev.mark(t.rev[q.x.id], ok);
    if (ok) { if (!q.again) L.right++; L.combo++; L.best = Math.max(L.best || 0, L.combo); ids.forEach(i => { if (i && t.miss[i]) t.ok[i] = Date.now(); }); fx.good(L.combo); }
    else { L.combo = 0; if (q.x.id) t.miss[q.x.id] = Date.now(); L.qs.push({ ...q, again: true, ...(q.opts ? { opts: shuffle(q.opts) } : {}), ...(q.tiles ? { tiles: shuffle(q.tiles) } : {}) }); fx.bad(); }
    const given = q.t === 'tiles' ? L.picked.map(i => q.tiles[i]).join(' ') : q.t === 'type' ? $('#lin').value : q.opts && q.opts[L.sel], whyNot = ok && !q.tip || given == null ? '' : more.line(more.forTrip(q, given)); // before the same question is mixed again
    haptic(); $('#lb').classList.add('locked');
    const bar = $('#tl .lp'); bar.classList.toggle('hot', L.combo >= 5); bar.querySelector('em').textContent = L.combo > 1 ? `${L.combo} in a row` : ''; if (ok) { bar.classList.remove('hit'); void bar.offsetWidth; bar.classList.add('hit'); }
    if (q.opts) $$('#lb [data-o]').forEach(b => { const o = q.opts[b.dataset.o]; if (o === (q.t === 'pic' ? q.x : q.ans)) b.classList.add('ok'); else if (+b.dataset.o === L.sel) b.classList.add('bad'); });
    react(who(), ok, L.combo && L.combo % 5 === 0);
    const u = $('#lb u'); if (u) u.textContent = q.ans;
    const full = q.xs ? '' : q.sayAns ? `${q.show} – ${q.ans}` : q.x.fr, m = q.xs || q.sayAns ? '' : mean(q.x);
    $('#tl .lp i').style.width = (L.at + (ok ? 1 : 0)) / L.qs.length * 100 + '%';
    $('#lf').className = 'lf up ' + (ok ? 'ok' : 'bad');
    $('#lf').innerHTML = `<div class="lres"><span>${ok ? ic.check : ic.x}</span><div><b>${ok ? note || pick(['Correct!', 'Great!', 'Nicely done!', 'Excellent!', 'Amazing!']) : 'Correct answer:'}</b>${full ? `<p>${esc(q.en ? q.x.en : full)}</p>` : ''}${m ? `<small>${ok ? 'Meaning: ' : ''}${esc(q.en ? q.x.fr : m)}</small>` : ''}${whyNot}</div>${q.xs ? '' : `<span class="lagain"><button data-replay aria-label="Listen again">${ic.ear}</button><button data-replay="slow" aria-label="Listen slowly">${ic.slow}</button></span>`}</div><button class="lgo" data-next>Continue</button>`;
    if (ok && L.combo && L.combo % 5 === 0) banner(`${L.combo} in a row`);
    if (!q.xs) setTimeout(() => { if (L && L.done && !L.heard && L.qs && L.qs[L.at] === q) q.sayAns ? speak('I', q.sayAns) : hear(); }, ok ? 800 : 1000); // after the sound and the reaction, not on top of them
  }
  function banner(text) { const b = document.createElement('div'); b.className = 'lcombo'; b.innerHTML = `${ic.flame}<b>${text}</b>`; box.append(b); fx.pair(); setTimeout(() => b.remove(), 1500); }
  function next() { if (!L || !L.done) return; L.at++; $('#lb').classList.remove('locked'); L.at >= L.qs.length ? finish() : ask(); }

  // tiles fly between the bank and the line
  function tile(i) {
    const q = L.qs[L.at], b = $(`#lb .ltiles [data-t="${i}"]`), put = !L.picked.includes(i), src = put ? b : $(`#lb .lline [data-l="${i}"]`), a = src.getBoundingClientRect();
    if (put) { L.picked.push(i); fx.tap(); if (!q.en) speak('w', q.tiles[i]); } else { L.picked = L.picked.filter(x => x !== i); fx.drop(); }
    $('#lb .lline').innerHTML = L.picked.map(j => `<button data-l="${j}">${esc(q.tiles[j])}</button>`).join('');
    b.classList.toggle('used', put);
    const to = put ? $(`#lb .lline [data-l="${i}"]`) : b, z = to.getBoundingClientRect();
    if (!calm) to.animate([{ transform: `translate(${a.left - z.left}px,${a.top - z.top}px)` }, { transform: 'none' }], { duration: 230, easing: 'cubic-bezier(.2,.8,.2,1)' });
    $('#lf [data-check]').disabled = !L.picked.length; const e = $('#lb [data-built]'); if (e) e.disabled = !L.picked.length;
  }
  function pair(b) {
    if (b.classList.contains('gone')) return; const q = L.qs[L.at], on = $('#lb .lpairs .sel');
    if (b.dataset.side === 'f') speak(ALL[b.dataset.p].v, ALL[b.dataset.p].fr);
    if (!on || on.dataset.side === b.dataset.side) { if (on) on.classList.remove('sel'); if (on !== b) b.classList.add('sel'); fx.tap(); return; }
    on.classList.remove('sel');
    if (on.dataset.p === b.dataset.p) { for (const x of [on, b]) x.classList.add('gone'); fx.pair(); if (!--L.left) setTimeout(() => L && L.qs[L.at] === q && result(true), 350); }
    else { for (const x of [on, b]) { x.classList.add('no'); setTimeout(() => x.classList.remove('no'), 450); } st().miss[b.dataset.p] = Date.now(); fx.drop(); }
  }

  // ---------- say it out loud, checked word by word ----------
  const ONES = 'zero un deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize dix-sept dix-huit dix-neuf'.split(' '), TENS = { 20: 'vingt', 30: 'trente', 40: 'quarante', 50: 'cinquante', 60: 'soixante', 80: 'quatre-vingt' };
  function num(n) { // the recogniser writes figures, the course writes words
    if (n < 20) return ONES[n]; if (n > 1e6 - 1) return String(n);
    if (n < 100) { const t = n >= 60 && n < 80 ? 60 : n >= 80 ? 80 : n - n % 10, r = n - t; return TENS[t] + (r ? (r === 1 || r === 11 && t === 60 ? (t === 80 ? '-' : ' et ') : '-') + ONES[r] : n === 80 ? 's' : ''); }
    const u = n < 1000 ? 100 : 1000, k = n / u | 0, r = n % u; return (k > 1 ? num(k) + ' ' : '') + (u === 100 ? 'cent' + (k > 1 && !r ? 's' : '') : 'mille') + (r ? ' ' + num(r) : '');
  }
  const words = t => plain(t.replace(/(\d) ?€/g, '$1 euros').replace(/(\d) ?h\b/gi, '$1 heures').replace(/(\d) (?=\d{3}\b)/g, '$1').replace(/\d+/g, d => num(+d))).split(/[ '’«»"()-]+/).filter(Boolean);
  const key_ = w => w.replace(/(aient|ait|ais|ent|er|ez|es|e|s|t|d|x|z)$/, '').replace(/[std]$/, '').replace(/eau|au/g, 'o').replace(/ph/g, 'f').replace(/ai|ei/g, 'e').replace(/qu/g, 'k').replace(/^h/, '').replace(/(.)\1/g, '$1') || w; // words that sound the same count as the same
  function near(a, b) { // one slip is fine in a longer word
    if (a === b || key_(a) === key_(b)) return true; if (Math.min(a.length, b.length) < 5 || Math.abs(a.length - b.length) > 1) return false;
    let i = 0, j = 0, n = 0; while (i < a.length && j < b.length) { if (a[i] === b[j]) { i++; j++; } else { if (++n > 1) return false; if (a.length >= b.length) i++; if (b.length >= a.length) j++; } } return n + (a.length - i) + (b.length - j) < 2;
  }
  function heardIn(want, got) { // which wanted words were said, in order
    const n = want.length, m = got.length, T = Array.from({ length: n + 1 }, () => new Uint8Array(m + 1)); for (let i = n; i--;) for (let j = m; j--;) T[i][j] = Math.max(T[i + 1][j], T[i][j + 1], near(want[i], got[j]) ? T[i + 1][j + 1] + 1 : 0);
    const hit = new Set(); let i = 0, j = 0; while (i < n && j < m) if (near(want[i], got[j]) && T[i][j] === T[i + 1][j + 1] + 1) { hit.add(i++); j++; } else if (T[i + 1][j] >= T[i][j + 1]) i++; else j++; return hit;
  }
  const enough = (hit, n) => hit >= (n < 3 ? n : Math.round(n * .7)); // kind, like a patient friend
  const sound = on => { try { if (navigator.audioSession) navigator.audioSession.type = on ? 'playback' : 'play-and-record'; } catch (e) {} };
  function stopEar() { if (!ear) return; const e = ear; ear = null; clearTimeout(e.dog); if (!APPLE) try { e.r.abort(); } catch (x) {} sound(true); } // on iPhone a session cut short can leave the next ones deaf, so it ends by itself
  async function listen(b) {
    if (ear) { if (!APPLE) try { ear.r.stop(); } catch (e) {} clearTimeout(ear.dog); const e = ear; ear.dog = setTimeout(() => e.end(), 2500); b.querySelector('b').textContent = 'One moment…'; return; } // tapped again: finished speaking
    const q = L.qs[L.at], me = ear = { r: new SR(), text: '', hit: new Set(), err: '' }, r = me.r, note_ = $('#lb .lmic p'), spans = q.free ? [] : $$('#lb .said>span'), want = [], home = [];
    (q.free ? q.sayAns : q.show).split(' ').forEach((w, i) => words(w).forEach(x => { want.push(x); home.push(i); }));
    quiet(); sound(false); b.classList.add('rec'); b.querySelector('b').textContent = 'Listening…'; note_.textContent = '';
    r.lang = 'fr-FR'; r.interimResults = true; r.maxAlternatives = 4; r.continuous = false;
    const paint = () => spans.forEach((x, i) => { const mine = home.map((h, k) => h === i ? k : -1).filter(k => k >= 0); x.classList.toggle('yes', mine.length > 0 && mine.every(k => me.hit.has(k))); });
    r.onresult = e => {
      if (ear !== me) return; const parts = [...e.results], all = [parts.map(p => p[0].transcript).join(' ')]; const l = parts.at(-1); for (let i = 1; i < l.length; i++) all.push([...parts.slice(0, -1).map(p => p[0].transcript), l[i].transcript].join(' '));
      for (const t of all) { const h = heardIn(want, words(t)); if (h.size > me.hit.size || !me.text) { me.hit = h; me.text = t.trim(); } } paint();
      if (!me.ok && enough(me.hit.size, want.length)) { me.ok = true; clearTimeout(me.dog); me.dog = setTimeout(() => me.end(), me.hit.size === want.length ? 350 : 1500); }
    };
    r.onerror = e => { me.err = e.error; };
    me.end = lost => {
      if (ear !== me) return; stopEar(); if (!b.isConnected || L.done) return; b.classList.remove('rec'); b.querySelector('b').textContent = q.free ? 'Tap to answer' : 'Tap to speak';
      if (me.ok) { L.heard = true; return result(true); }
      if (/not-allowed/.test(me.err) && me.err !== 'service-not-allowed') { toast('The microphone is off for this app. Skipping the speaking part.'); hushTill = Date.now() + 9e5; return skipTalk(); }
      if (/service-not-allowed|language|audio-capture|network|start/.test(me.err)) deaf = 2; else if (!me.text && (lost || me.err === 'aborted' || (q.mute = (q.mute || 0) + 1) > 1)) deaf++; else if (!me.text) { note_.textContent = 'I didn’t hear anything. Tap and try again.'; return; }
      if (!me.text) { if (!canRec()) { hushTill = Date.now() + 9e5; return skipTalk(); } q.cmp = true; return ask(); }
      if (q.free) return more.heard(me.text);
      react(who(), false); if (++q.tries < 3) { fx.drop(); note_.textContent = `I heard: “${me.text}”. Try once more!`; return; }
      L.done = L.heard = true; L.first--; $('#lb').classList.add('locked'); $('#lf').className = 'lf up'; $('#lf').innerHTML = `<div class="lres"><div><b>Good effort! Let’s move on.</b><p>${esc(q.show)}</p></div><span class="lagain"><button data-replay aria-label="Listen again">${ic.ear}</button><button data-replay="slow" aria-label="Listen slowly">${ic.slow}</button></span></div><button class="lgo" data-next>Continue</button>`; // three tries and no penalty
    };
    r.onend = () => me.end(); me.dog = setTimeout(() => me.end(true), 10000);
    if (APPLE && deaf && window.speechSynthesis) await new Promise(ok => { const u = new SpeechSynthesisUtterance('oui'); u.lang = 'fr-FR'; u.volume = .01; u.onend = u.onerror = ok; speechSynthesis.speak(u); setTimeout(ok, 1200); }); // known to wake a deaf recogniser on some iPhones
    if (ear !== me) return; try { r.start(); } catch (e) { me.err = 'start'; me.end(); }
  }

  // or record, then compare with the character
  let rec = null, mine = null;
  function stopMic() { try { if (rec && rec.state !== 'inactive') rec.stop(); } catch (e) {} rec = null; try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {} }
  async function mic(b) {
    if (rec) { stopMic(); b.classList.remove('rec'); return; }
    quiet(); try { if (navigator.audioSession) navigator.audioSession.type = 'play-and-record'; } catch (e) {}
    try {
      const s = await navigator.mediaDevices.getUserMedia({ audio: true }); if (!b.isConnected) { s.getTracks().forEach(t => t.stop()); return stopMic(); }
      const parts = []; rec = new MediaRecorder(s); rec.ondataavailable = e => parts.push(e.data);
      rec.onstop = () => { s.getTracks().forEach(t => t.stop()); mine = new Blob(parts, { type: parts[0]?.type || 'audio/mp4' }); const d = $('#lb .lmic div'); if (d) { d.hidden = false; $('#lf [data-ok]').disabled = false; b.classList.remove('rec'); playMine(); } };
      rec.start(); b.classList.add('rec'); setTimeout(() => { if (rec) { stopMic(); } }, 8000);
    } catch (e) { stopMic(); toast('No microphone. Skipping the speaking part.'); skipTalk(); }
  }
  function playMine() { if (!mine) return; quiet(); if (el.dataset.u) URL.revokeObjectURL(el.dataset.u); el.src = el.dataset.u = URL.createObjectURL(mine); el.playbackRate = 1; el.play().catch(() => {}); }
  function skipTalk() { if (!L) return; stopEar(); L.first -= L.qs.filter((q, i) => i >= L.at && q.t === 'talk').length; L.qs = L.qs.filter((q, i) => i < L.at || q.t !== 'talk'); L.at >= L.qs.length ? finish() : ask(); }

  // ---------- the end of a lesson ----------
  function count(node, to) { if (calm) { node.textContent = to; return; } let i = 0; const s = Math.max(1, Math.round(to / 20)), t = setInterval(() => { i = Math.min(to, i + s); node.textContent = i; fx.count(); if (i >= to || !node.isConnected) clearInterval(t); }, 45); }
  function reward(n, { pct, title, xp, mins }) {
    const t = st(), firstToday = !today().xp, was = t.d[n.id] || 0, before = BADGES.filter(b => b[2]()).length, stops = n.type === 'stop' ? 'l' : n.type === 'story' || n.type === 'radio' ? 's' : 'l';
    earn(xp, { [stops]: 1, ...(pct >= 90 && stops === 'l' ? { p: 1 } : {}) }); if (n.max) t.d[n.id] = Math.min(n.max, was + 1); if (n.stop) more.learned(n, was).forEach(x => { t.rev[x.id] = t.rev[x.id] || app.rev.first(); }); save();
    const steps = [];
    steps.push(() => { fx.win(); if (pct >= 70) confetti(); open(`<div class="lend">${A.char(n.type === 'radio' ? 'M' : pick(Object.keys(C.cast)), 'dance')}<h2>${esc(title)}</h2><div class="lstats"><div class="s1"><span>Points</span><b data-c="${xp}">0</b></div>${pct == null ? '' : `<div class="s2"><span>${pct >= 90 ? 'Amazing' : 'Good'}</span><b><i data-c="${pct}">0</i>%</b></div>`}<div class="s3"><span>${mins < 3 ? 'Speedy' : 'Committed'}</span><b>${mins}<i>m</i></b></div></div></div><div class="lf"><button class="lgo" data-step>Continue</button></div>`, 'end'); const c = $('#tl .ch'), v = Object.keys(C.cast).find(k => c.classList.contains('ch-' + k)); setTimeout(() => c.isConnected && speak(v, pick(C.cheers.end), false, c), 900); $$('#tl [data-c]').forEach(b => count(b, +b.dataset.c)); });
    if (firstToday) steps.push(() => { fx.chest(); const s = streak(), ds = days(), d = new Date(); open(`<div class="lend"><div class="bigflame">${ic.flame}</div><h2>${s === 1 ? 'Day 1. Here we go!' : `${s} days in a row`}</h2><div class="lweek">${Array.from({ length: 7 }, (_, i) => { const x = new Date(d); x.setDate(d.getDate() - 6 + i); return `<div class="${ds[key(x)]?.xp ? 'on' : ''}"><span>${ds[key(x)]?.xp ? ic.check : ''}</span>${x.toLocaleDateString('en', { weekday: 'short' })}</div>`; }).join('')}</div><p>A few minutes a day is enough.</p></div><div class="lf"><button class="lgo" data-step>Continue</button></div>`, 'end'); });
    if (n.type === 'final' && !was) steps.push(() => { open(`<div class="lend"><h2>${esc(n.city.name)} is in your passport</h2><div class="lpage"><div class="slam">${A.stamp(n.city.name.toUpperCase(), PAINT[n.city.id][1], new Date().toLocaleDateString('fr-FR'))}</div></div></div><div class="lf"><button class="lgo" data-step>Continue</button></div>`, 'end'); setTimeout(fx.stamp, calm ? 0 : 420); });
    const fresh = BADGES.filter(b => b[2]()); if (fresh.length > before) steps.push(() => { fx.chest(); const b = fresh.at(-1); open(`<div class="lend"><div class="lbadge">${ic[b[3]]}</div><h2>New badge: ${b[0]}</h2><p>${b[1]}</p></div><div class="lf"><button class="lgo" data-step>Continue</button></div>`, 'end'); });
    L = { steps }; step();
  }
  function step() { const f = L.steps.shift(); f ? f() : close(true); }
  function finish() { const pct = L.first > 0 ? Math.round(L.right / L.first * 100) : 100; reward(L.n, { pct, title: pct === 100 ? 'Perfect lesson!' : pct >= 80 ? 'Lesson complete!' : 'You made it!', xp: 10 + (pct >= 90 ? 5 : 0) + (L.n.type === 'final' ? 10 : 0), mins: Math.max(1, Math.round((Date.now() - L.t0) / 6e4)) }); }
  function openChest(n) {
    open(`<div class="lend"><h2>A present on the platform</h2><button class="lchest" data-lid aria-label="Open the chest">${A.chest}</button><p>Tap to open</p></div><div class="lf"></div>`, 'end'); L = { chest: n };
  }
  function lid(b) { if (!L.chest) return; const n = L.chest, t = st(); L.chest = null; b.classList.add('open'); fx.chest(); if (!t.d[n.id]) { t.d[n.id] = 1; earn(20); save(); } confetti(); $('#tl .lend p').innerHTML = '<b class="lgain">+20 points</b>'; $('#tl .lf').innerHTML = '<button class="lgo" data-step>Continue</button>'; L = { steps: [] }; }

  // ---------- stories and radio ----------
  function story(n) {
    const radio = n.type === 'radio', rows = n.text.map(l => l.split('|'));
    L = { story: n, rows, at: -1, right: 0, first: rows.filter(r => r[0] === '?').length, t0: Date.now(), radio };
    open(`<div class="lt"><button data-x aria-label="Close">${ic.x}</button><div class="lp"><i></i></div></div><div class="lb" id="lb"><div class="lq"><h2>${esc(n.name)}</h2>${radio ? `<div class="lradio">${A.radio}${A.char('M')}</div><p class="lsub">Listen first. The text comes after each question.</p>` : `<p class="lsub">Tap a line to hear it again and see the meaning.</p>`}<div class="lstory"></div></div></div><div class="lf" id="lf"></div>`, radio ? 'onair' : ''); line();
  }
  async function line() {
    const me = L; L.at++; $('#tl .lp i').style.width = L.at / L.rows.length * 100 + '%'; const r = L.rows[L.at], list = $('#tl .lstory');
    if (!r) return reward(L.story, { pct: Math.round(L.right / L.first * 100), title: L.radio ? 'Sharp ears!' : 'Story complete!', xp: 15, mins: Math.max(1, Math.round((Date.now() - L.t0) / 6e4)) });
    const f = $('#lf'); f.className = 'lf'; f.innerHTML = '<button class="lgo" data-line disabled>Continue</button>';
    const d = document.createElement('div');
    if (r[0] === '?') {
      if (L.radio) $$('#tl .lsl.veil').forEach(x => x.classList.remove('veil'));
      L.ans = nb(r[2]); d.className = 'lsq'; d.innerHTML = `<b>${esc(nb(r[1]))} <button data-os="${esc(r[1])}" class="qear" aria-label="Listen to the question">${ic.ear}</button></b>${shuffle([r[2], r[3], r[4]]).map(o => `<div class="osq"><button data-sq="${esc(nb(o))}">${esc(nb(o))}</button><button data-os="${esc(nb(o))}" aria-label="Listen">${ic.ear}</button></div>`).join('')}`; list.append(d); speak('I', r[1]);
    } else {
      d.className = 'lsl' + (L.radio ? ' veil' : ''); d.innerHTML = `<span class="lface">${A.char(r[0], '', 1)}</span><button data-sl="${L.at}"><small>${esc(C.cast[r[0]])}</small><b>${esc(nb(r[1]))}</b><i>${esc(r[2])}</i></button>`; list.append(d);
    }
    d.scrollIntoView({ block: 'end', behavior: calm ? 'auto' : 'smooth' });
    if (r[0] !== '?') { const face = L.radio && r[0] === 'M' ? $('#tl .lradio .ch') : d.querySelector('.ch'); if (L.radio) $('#tl .radio').classList.add('live'); await Promise.race([speak(r[0], r[1], false, face), wait(9000)]); if (L !== me || !box.contains(f)) return; $('#tl .radio')?.classList.remove('live'); const b = $('#lf [data-line]'); if (b) b.disabled = false; }
  }
  function answerStory(b) { if (!L.ans) return speak('I', b.dataset.sq); const ok = b.dataset.sq === L.ans, face = $$('#tl .lstory .ch').at(-1); react(face, ok); if (ok) { if (!b.closest('.lsq').querySelector('.bad')) L.right++; b.classList.add('ok'); L.ans = null; fx.good(); $('#lf [data-line]').disabled = false; } else { b.classList.add('bad'); b.disabled = true; fx.bad(); } haptic(); const me = L; setTimeout(() => { if (L === me && b.isConnected) speak('I', b.dataset.sq); }, 420); }

  // ---------- guidebook and passport ----------
  const strong = s => s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>'), ear_ = (t, inner) => `<button type="button" class="hear" data-fr="${t.replace(/\*\*/g, '').replace(/…/g, '').trim()}">${inner}</button>`;
  const rich = s => esc(s).split(/(\{.+?\})/).map(x => x[0] === '{' ? ear_(x.slice(1, -1), strong(x.slice(1, -1))) : x.replace(/\*\*(.+?)\*\*/g, (_, b) => /^-|^h$/.test(b) ? `<strong>${b}</strong>` : ear_(b, `<strong>${b}</strong>`))).join(''); // every French piece of a tip can be heard
  function guide(ci) {
    const c = C.cities[ci];
    open(`<div class="lt"><button data-x aria-label="Close">${ic.x}</button><b>Guidebook: ${esc(c.name)}</b></div><div class="lb"><div class="lq lguide">${c.stops.map((s, i) => `<details ${i ? '' : 'open'}><summary>${i + 1}. ${esc(s.name)}<small>${esc(s.goal)}</small></summary>${s.l.slice(0, 4).map((x, j) => `<button class="lgb ${j % 2 ? 'me' : ''}" data-say="${x.id}">${ic.ear}<span><b>${esc(x.fr)}</b><small>${esc(x.en)}</small></span></button>`).join('')}<div class="ltip"><em>Tip</em>${s.tip.map(p => `<p>${rich(p)}</p>`).join('')}</div>${s.w.map(x => `<div class="lgl"><button data-say="${x.id}" aria-label="Listen">${ic.ear}</button><div><b>${esc(x.fr)}</b><span>${esc(mean(x))}</span></div>${x.word ? `<button data-add="${x.id}" aria-label="Add to my notebook">+</button>` : ''}</div>`).join('')}<button class="lgo soft" data-addall="${ci}.${i}">Add these ${s.w.length} words to my notebook</button></details>`).join('')}</div></div>`);
  }
  function passport() {
    const t = today();
    open(`<div class="lt"><button data-x aria-label="Close">${ic.x}</button><b>Passport</b></div><div class="lb"><div class="lq lpass">
      <div class="lnums"><div>${ic.flame}<b>${streak()}</b><span>day streak</span></div><div>${ic.bolt}<b>${xpAll()}</b><span>points</span></div><div>${ic.story}<b>${learnedWords()}</b><span>words</span></div></div>
      <h3>My progress</h3><div class="lmine">${app.progress().map(([n, a, b]) => `<div><span>${n}</span><small>${a}${b ? ` of ${b}` : ''}</small>${b ? `<i><i style="width:${Math.min(100, a / b * 100)}%"></i></i>` : ''}</div>`).join('')}</div>
      <h3>Today</h3>${QUESTS.map(([n, a, b]) => `<div class="lquest"><span>${n}</span><small>${Math.min(a(), b())} / ${b()}</small><i><i style="width:${Math.min(100, a() / b() * 100)}%"></i></i></div>`).join('')}
      <h3>Stamps</h3><div class="lpage">${C.cities.map((c, i) => st().d[c.id + '-final'] ? A.stamp(c.name.toUpperCase(), PAINT[c.id][1], c.level) : `<div class="lempty">${esc(c.name)}</div>`).join('')}</div>
      <h3>Friends</h3><div class="lrow">${Object.keys(C.friends).slice(0, 6).map(k => A.char(k, '', 1)).join('')}</div><button class="lgo soft" data-friends>Meet everyone</button>
      <h3>Badges</h3><div class="lbadges">${BADGES.map(b => `<div class="${b[2]() ? 'on' : ''}"><span>${ic[b[3]]}</span><b>${b[0]}</b><small>${b[1]}</small></div>`).join('')}</div>
      <h3>Settings</h3><div class="lset"><span>Daily goal</span><div class="lseg">${[15, 30, 50].map(g => `<button data-goal="${g}" class="${g === goal() ? 'on' : ''}">${g}</button>`).join('')}</div></div>
      <div class="lset"><span>Animations</span><div class="lseg">${[['1', 'On'], ['', 'Off']].map(([k, v]) => `<button data-anim="${k}" class="${!!k === !calm ? 'on' : ''}">${v}</button>`).join('')}</div></div>
      <div class="lset"><span>Sound effects</span><div class="lseg">${[['1', 'On'], ['', 'Off']].map(([k, v]) => `<button data-fx="${k}" class="${!!k === fxOn() ? 'on' : ''}">${v}</button>`).join('')}</div></div>
      <div class="lset"><span>Speaking exercises</span><div class="lseg">${[['1', 'On'], ['', 'Off']].map(([k, v]) => `<button data-mics="${k}" class="${!!k === (set().tripMic !== false) ? 'on' : ''}">${v}</button>`).join('')}</div></div><p class="lsub">Your phone’s own speech service (Apple or Google) checks what you say. Defterim keeps no recording.</p>
      <button class="lgo soft" data-dl>Download every city (about 32 MB)</button></div></div>`);
  }

  function friends() {
    open(`<div class="lt"><button data-x aria-label="Close">${ic.x}</button><b>Friends on the trip</b></div><div class="lb"><div class="lq"><p class="lsub">Tap someone to hear them.</p><div class="lcast">${Object.keys(C.friends).map(k => { const f = C.friends[k].split('|'); return `<button data-friend="${k}">${A.char(k)}<b>${esc(C.cast[k] || 'Biscuit')}</b><span>${esc(f[0])}</span></button>`; }).join('')}</div></div></div>`);
  }
  function meet(b) {
    const k = b.dataset.friend, f = C.friends[k].split('|'), c = b.querySelector('.ch'); $$('#tl .lcast .ch').forEach(x => x.classList.remove('dance')); void c.getBoundingClientRect(); c.classList.add('dance'); setTimeout(() => c.classList.remove('dance'), 2700);
    if (!f[1]) { note(420, 0, .09, 'square', .06, 180); note(400, .2, .1, 'square', .06, 170); return; } // Biscuit only barks
    if (!b.querySelector('p')) b.insertAdjacentHTML('beforeend', `<p>${esc(nb(f[1]))}</p><span>${esc(f[2])}</span>`);
    speak(k, f[1], false, c);
  }

  // ---------- taps inside the full-screen part ----------
  box.addEventListener('pointerdown', e => { if (e.target.closest('.lacc')) e.preventDefault(); });
  box.addEventListener('click', async e => {
    const b = e.target.closest('button'); if (!b || b.disabled || b.classList.contains('hear')) return; const d = b.dataset; prime(); if (more.tap(d)) return;
    if ('x' in d) {
      if (L && L.qs && (L.at > 0 || L.done)) { if (L.done && L.at + 1 >= L.qs.length) return next(); if (L.n.type !== 'review') { if (L.done) L.at++; paused = L; toast('Your place is kept'); } save(); }
      haptic(); return close(false);
    }
    if ('next' in d) return next(); if ('check' in d) return check(); if ('again' in d) return ask(); if ('step' in d) { haptic(); quiet(); return step(); } if ('line' in d) { haptic(); return line(); }
    if ('hw' in d) return hint(b); if ('friends' in d) return friends(); if (d.friend) return meet(b); if ('hear' in d) return hear(); if ('slow' in d) return hear(true); if ('lid' in d) return lid(b);
    if (d.sq) return answerStory(b); if (d.sl) { b.classList.toggle('open'); const r = L.rows[+d.sl]; return speak(r[0], r[1], false, b.parentElement.querySelector('.ch')); }
    if (d.say) { const x = ALL[d.say]; return speak(x.v, x.raw || x.fr); }
    if (d.add) { const x = ALL[d.add], s = C.cities.flatMap(c => c.stops).find(s => s.w.includes(x)); toast(app.addWord(x, s.name) ? 'Added to your notebook ✓' : 'Already in your notebook'); b.textContent = '✓'; return haptic(); }
    if (d.addall) { const [c, i] = d.addall.split('.'), s = C.cities[c].stops[i], n = s.w.filter(x => app.addWord(x, s.name, true)).length; save(); app.refresh(); b.textContent = n ? `${n} added ✓` : 'All of them are already there ✓'; b.disabled = true; return haptic(); }
    if (d.goal) { set().tripGoal = +d.goal; save(); return passport(); } if ('anim' in d) { set().tripAnim = !!d.anim; save(); motion(); return passport(); } if ('fx' in d) { set().tripFx = !!d.fx; save(); return passport(); } if ('mics' in d) { set().tripMic = !!d.mics; hushTill = deaf = 0; save(); return passport(); }
    if ('dl' in d) { b.disabled = true; const ok = await fetchCity(null, p => { b.textContent = `Downloading… ${Math.round(p * 100)}%`; }); b.textContent = ok ? 'All voices are on this device ✓' : 'Some are missing, tap to try again'; b.disabled = ok; return; }
    if ('ear' in d) return L.done ? 0 : listen(b); if ('mic' in d) return mic(b); if ('mine' in d) return playMine(); if ('nomic' in d) { stopMic(); hushTill = Date.now() + 9e5; toast('No speaking for 15 minutes'); return skipTalk(); } if ('ok' in d) { stopMic(); L.right++; L.done = true; fx.good(); return next(); }
    if ('replay' in d) { const q = L.qs[L.at], slow = d.replay === 'slow'; L.heard = true; return q.sayAns ? speak('I', q.sayAns, slow) : hear(slow); }
    if ('built' in d) { const t = myWords(); if (L.done) L.heard = true; return t ? sayBuilt(t) : isGap(L.qs[L.at]) ? hear() : 0; }
    if (d.os) return speak('I', d.os);
    if (L && L.done && d.o && L.qs) { const q = L.qs[L.at]; L.heard = true; if (q.t === 'pic') speak(q.x.v, q.opts[d.o].fr); else if (q.fr) speak('I', q.opts[d.o]); return; } // after the answer every choice can still be heard
    if (!L || L.done) return;
    if (d.o) { const q = L.qs[L.at]; L.sel = +d.o; $$('#lb [data-o]').forEach(x => x.classList.toggle('sel', x === b)); $('#lf [data-check]').disabled = false; fx.tap(); if (q.t === 'pic') speak(q.x.v, q.opts[L.sel].fr); else if (isGap(q)) { const u = $('#lb u'); if (u) u.textContent = q.opts[L.sel]; speak('I', q.opts[L.sel]); } else if (q.fr === 1) speak('I', q.opts[L.sel]); }
    else if (d.t) { if (!b.classList.contains('used')) tile(+d.t); } else if (d.l) tile(+d.l); else if (d.p) pair(b);
    else if (d.a) { const i = $('#lin'); i.setRangeText(d.a, i.selectionStart, i.selectionEnd, 'end'); i.focus(); i.oninput(); }
  });
  const more = window.TripMore({ $, $$, esc, shuffle, app, ALL, NODES, C, A, ic, Q, S, lvl, st, save, some, gloss, bare, plain, low, nb, rich, open, close: () => close(false), begin, reward, speak, quiet, wake, canTalk, L: () => L, due: dueWords, unhush: () => { hushTill = 0; }, cityNow: () => NODES[Math.max(0, current())].ci, file: x => { const s = find(x.v, x.raw || x.fr); return s ? file(url(s)) : Promise.reject(Error('no voice')); } });
  return { why: more.forTopic, line: more.line, walking: more.walking, mood() { const ds = days(), w = Object.keys(ds).filter(k => ds[k].xp).sort().pop(); return { xp: today().xp || 0, streak: streak(), away: w ? Math.round((Date.parse(key() + 'T12:00') - Date.parse(w + 'T12:00')) / 864e5) : 0 }; }, release: letGo => { quiet(); letGo(el); primed = false; if (ac) try { ac.suspend(); } catch (e) {} }, bump: xp => { earn(xp); save(); }, home, quiet, sayBuilt, close: () => { if (!box.hidden) close(false); } };
};
