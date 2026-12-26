// Defterim — Le Voyage: the train trip inside Learn (course.js: texts, art.js: drawings, sounds.js: voices).
// Saved in db.trip = { d: {stop: times finished}, days: {date: {xp, l: lessons, p: perfect ones, s: stories}}, miss/ok: {item: last time} }.
// Every number only grows, so two devices can be joined by taking the larger one.
window.Trip = app => {
  const { $, $$, esc, shuffle, haptic, toast, db, save, confetti } = app, C = window.TRIP, A = window.TRIP_ART, S = window.TRIP_SOUNDS, ic = A.icon;
  const root = $('#trip'), box = $('#tl');
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const st = () => { const t = db().trip = db().trip || {}; for (const k of ['d', 'days', 'miss', 'ok']) t[k] = t[k] || {}; return t; };
  const set = () => db().settings;
  const lang = () => set().learnLang || 'tr';
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const nb = s => s.replace(/ ([?!:;»])/g, '\u00a0$1');
  const bare = s => s.replace(/[\u00a0]/g, ' ').replace(/[.,!?…:;]/g, '').replace(/ +/g, ' ').trim();
  const same = s => bare(s).toLowerCase().replace(/œ/g, 'oe').replace(/[’‘`´]/g, "'");
  const plain = s => same(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const pick = a => a[Math.random() * a.length | 0];
  const NAMES = /^(Moustache|Inès|Gaston|Zoé|Malik|Lyon|Paris|Turquie|France|d’Italie|l’Italie)$/;

  // ---------- course: texts to items, cities to a line of stops ----------
  const ALL = {}, NODES = [];
  C.cities.forEach((c, ci) => {
    c.stops.forEach((s, si) => {
      const id = c.id + si;
      s.w = s.words.split('\n').map((l, i) => { const [fr, en, tr, pic] = l.split('|'); return ALL[id + 'w' + i] = { id: id + 'w' + i, fr, en, tr, pic, v: 'I', word: true }; });
      s.l = s.lines.split('\n').map((l, i) => { const [f, en, tr] = l.slice(2).split('|'), gap = /\[(.+)\]/.exec(f)[1], raw = f.replace(/[\[\]]/g, ''); return ALL[id + 'l' + i] = { id: id + 'l' + i, v: l[0], raw, fr: nb(raw), gapped: nb(f.replace(/\[.+\]/, '____')), gap, en, tr }; });
      s.r = s.replies.split('\n').map(l => { const [q, ok, a, b] = l.slice(2).split('|'); return { v: l[0], raw: q, q: nb(q), ok, bad: [a, b] }; });
    });
    const n = (type, key, x) => NODES.push({ id: `${c.id}-${key}`, type, city: c, ci, ...x });
    const stop = i => n('stop', 's' + i, { name: c.stops[i].name, goal: c.stops[i].goal, stop: c.stops[i], max: 3 });
    stop(0); stop(1); n('chest', 'c0', { name: 'A little present', max: 1 }); stop(2);
    n('story', 'story', { ...c.story, max: 1 }); stop(3); n('practice', 'p', { name: 'Practice', goal: 'Your mistakes and older words', max: 1 }); stop(4);
    n('radio', 'radio', { ...c.radio, max: 1 }); stop(5); n('story', 'story2', { ...c.story2, max: 1 }); n('chest', 'c1', { name: 'A little present', max: 1 });
    n('final', 'final', { name: `Goodbye, ${c.name}`, goal: 'A mix of everything. Then your passport stamp!', max: 1 });
  });
  const lvl = n => Math.min(n.max, st().d[n.id] || 0);
  const current = () => NODES.findIndex(n => !lvl(n));

  // ---------- days, streak, goal ----------
  const key = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const today = () => st().days[key()] || {};
  const xpAll = () => Object.values(st().days).reduce((a, d) => a + (d.xp || 0), 0);
  function streak() { const d = new Date(), days = st().days; let n = 0; if (!days[key(d)]?.xp) d.setDate(d.getDate() - 1); while (days[key(d)]?.xp) { n++; d.setDate(d.getDate() - 1); } return n; }
  const goal = () => set().tripGoal || 30;
  function earn(xp, more = {}) { const t = st(), d = t.days[key()] = t.days[key()] || {}; d.xp = (d.xp || 0) + xp; for (const k in more) d[k] = (d[k] || 0) + more[k]; }
  const QUESTS = [['Reach your daily goal', () => today().xp || 0, () => goal()], ['Finish 2 lessons', () => today().l || 0, () => 2], ['One lesson with 90% or more', () => today().p || 0, () => 1]];
  const sum = k => Object.values(st().days).reduce((a, d) => a + (d[k] || 0), 0);
  function best() { let m = 0, n = 0, prev = null; for (const k of Object.keys(st().days).filter(k => st().days[k].xp).sort()) { const t = Date.parse(k + 'T12:00'); n = prev && Math.round((t - prev) / 864e5) === 1 ? n + 1 : 1; prev = t; m = Math.max(m, n); } return m; }
  const learnedWords = () => NODES.filter(n => n.type === 'stop' && lvl(n)).length * 10;
  const BADGES = [['First trip', 'Finish 1 lesson', () => sum('l') >= 1, 'stop'], ['Three days', '3 days in a row', () => best() >= 3, 'flame'], ['A whole week', '7 days in a row', () => best() >= 7, 'flame'], ['Sharp ear', 'Finish 2 stories or radios', () => sum('s') >= 2, 'radio'], ['50 words', 'Learn 50 words', () => learnedWords() >= 50, 'story'], ['100 words', 'Learn 100 words', () => learnedWords() >= 100, 'story'], ['Precise', '5 lessons with 90% or more', () => sum('p') >= 5, 'check'], ['500 points', 'Collect 500 points', () => xpAll() >= 500, 'bolt']];

  // ---------- sounds: small effects made on the spot, voices from files ----------
  let ac = null;
  const fxOn = () => set().tripFx !== false;
  function note(f, at = 0, len = .16, type = 'sine', vol = .16, to) {
    if (!fxOn()) return; try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
      const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + len);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(.0008, t + len); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len + .02);
    } catch (e) {}
  }
  const fx = {
    tap: () => note(520, 0, .07, 'triangle', .1, 700), drop: () => note(420, 0, .07, 'triangle', .08, 300),
    good: () => { note(660, 0, .13, 'triangle', .2); note(990, .1, .26, 'triangle', .2); }, bad: () => { note(240, 0, .18, 'triangle', .2, 190); note(180, .15, .28, 'triangle', .2, 140); },
    pair: () => { note(780, 0, .1, 'triangle', .14); note(1170, .07, .16, 'triangle', .14); },
    win: () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => note(f, i * .12, i === 5 ? .6 : .2, 'triangle', .18)),
    whistle: () => { for (const f of [740, 880, 1108]) { note(f, 0, .22, 'triangle', .07); note(f, .3, .7, 'triangle', .07); } },
    chug: () => { for (let i = 0; i < 9; i++) note(150 - i * 3, i * .13, .08, 'square', .035, 70); },
    chest: () => [392, 523, 659, 784, 1047, 1319].forEach((f, i) => note(f, i * .07, .3, 'sine', .15)), stamp: () => { note(110, 0, .22, 'square', .2, 50); }, count: () => note(1200, 0, .04, 'square', .03)
  };
  const el = new Audio(); el.setAttribute('playsinline', ''); el.preload = 'auto';
  let primed = false, playing = 0, talker = null;
  function prime() { if (primed) return; primed = true; el.src = app.silent(); const p = el.play(); if (p) p.catch(e => { if (e.name === 'NotAllowedError') primed = false; }); } // a tap lets this player speak later without one
  const STORE = 'defterim-voice-trip'; // kept across updates, like the other voice
  const find = (v, t) => S[v + '|' + t] || S['I|' + t] || S['I|' + t.toLowerCase()] || S['I|' + t[0].toUpperCase() + t.slice(1)];
  const url = s => `audio/${s[0] === 'p' ? 'paris' : 'lyon'}/${s.slice(1, 11)}.mp3`;
  async function file(u) {
    try { const c = await caches.open(STORE), hit = await c.match(u); if (hit) return hit.blob(); const r = await fetch(u); if (!r.ok) throw 0; await c.put(u, r.clone()); return r.blob(); }
    catch (e) { const r = await fetch(u); if (!r.ok) throw e; return r.blob(); }
  }
  async function speak(v, text, slow, who) {
    const me = ++playing; hush();
    const s = find(v, text.replace(/\u00a0/g, ' ').trim());
    if (!s) { app.say(text); return; }
    try {
      const b = await file(url(s)); if (me !== playing) return;
      if (el.dataset.u) URL.revokeObjectURL(el.dataset.u);
      el.src = el.dataset.u = URL.createObjectURL(b); el.preservesPitch = true; el.playbackRate = slow ? .68 : 1;
      talker = who || null; const env = s.slice(11);
      await el.play();
      (function lips() { if (me !== playing || el.paused || el.ended) { if (me === playing) hush(); return; } if (talker) talker.style.setProperty('--m', (+env[el.currentTime * 14 | 0] || 0) / 9); requestAnimationFrame(lips); })();
      await new Promise(r => { const t = setInterval(() => { if (me !== playing || el.ended || el.paused) { clearInterval(t); r(); } }, 60); });
    } catch (e) { if (me === playing && !(e && e.name === 'NotAllowedError')) app.say(text); }
  }
  function hush() { if (talker) talker.style.setProperty('--m', 0); talker = null; }
  function quiet() { playing++; hush(); el.pause(); }
  async function fetchCity(ids, onStep) { // voices for offline use, a few at a time
    const urls = [...new Set(Object.values(S).filter(s => !ids || ids.includes(s[0])).map(url))]; let i = 0, n = 0, failed = 0;
    await Promise.all(Array.from({ length: 5 }, async () => { while (i < urls.length) { const u = urls[i++]; try { await file(u); } catch (e) { failed++; } onStep && onStep(++n / urls.length); } }));
    return !failed;
  }

  // ---------- the line on the map ----------
  const PALS = { paris: 'PNLGIB', lyon: 'TCRHKZ' }; // who waits beside the line
  const GAP = 104, TOP = 84, X = i => 170 + Math.round(Math.sin(i * .95 + .5) * 92);
  let openNode = null, trainAt = null;
  function home(moved) {
    const cur = current(), t = today();
    root.innerHTML = `<div class="tbar"><button data-pass aria-label="Passport and streak"><span class="${t.xp ? '' : 'off'}">${ic.flame}</span><b>${streak()}</b></button><button data-pass aria-label="Points today"><span>${ic.bolt}</span><b>${t.xp || 0} / ${goal()}</b><i class="tgoal"><i style="width:${Math.min(100, (t.xp || 0) / goal() * 100)}%"></i></i></button><button data-pass class="tpass">Passport</button></div>`
      + C.cities.map((c, ci) => {
        const ns = NODES.filter(n => n.ci === ci), h = TOP + ns.length * GAP + 26;
        const pts = ns.map((n, i) => [X(i), TOP + i * GAP]), d = `M170 -10C170 ${TOP / 2} ${pts[0][0]} ${TOP / 3} ${pts[0]}` + pts.slice(1).map((p, i) => `C${pts[i][0]} ${pts[i][1] + GAP / 2} ${p[0]} ${p[1] - GAP / 2} ${p}`).join('') + `C${pts.at(-1)[0]} ${pts.at(-1)[1] + 60} 170 ${h - 40} 170 ${h + 10}`;
        return `<div class="tcity t-${c.id}" data-city="${c.id}">${A.view(c.sky)}<div class="tsign"><div><h2>${esc(c.name)}</h2><p>${esc(c.fr)}</p></div><button data-guide="${ci}">Guidebook</button></div>
        <div class="tline" style="height:${h}px"><svg viewBox="0 0 340 ${h}" width="340" height="${h}" aria-hidden="true"><path class="r1" d="${d}"/><path class="r2" d="${d}"/><path class="r3" d="${d}"/><path class="r4" d="${d}"/><path class="r2 r5" d="${d}"/></svg>
        ${ns.map((n, i) => { const k = NODES.indexOf(n), done = lvl(n), state = done ? done >= n.max ? 'full' : 'done' : k === cur ? 'now' : 'shut'; return `<button class="tn ${state} k-${n.type}" data-n="${k}" style="left:${X(i) - 36}px;top:${TOP + i * GAP - 36}px" aria-label="${esc(n.name)}${state === 'shut' ? ', locked' : ''}">${ic[n.type]}${n.max > 1 && done ? `<span class="pips">${[0, 1, 2].map(p => `<i class="${p < done ? 'on' : ''}"></i>`).join('')}</span>` : ''}${state === 'now' ? '<em>Start</em>' : ''}</button>`; }).join('')}
        ${[...PALS[c.id]].map((p, j) => { const i = 1 + j * 2; return `<div class="tpal" style="left:${X(i) > 170 ? 4 : 230}px;top:${TOP + i * GAP - 62}px">${A.char(p)}</div>`; }).join('')}</div></div>`;
      }).join('') + `<div class="tend">${A.char('M')}<p>The next cities are on their way.</p></div><div class="ttrain" hidden>${A.train}<i></i><i></i><i></i></div>`;
    place(cur < 0 ? NODES.length - 1 : cur, moved);
  }
  const spot = k => { const n = $(`#trip [data-n="${k}"]`); if (!n) return null; const l = n.closest('.tcity'), i = NODES[k], x = parseFloat(n.style.left) + 36, y = parseFloat(n.style.top) + 36; return { x: l.querySelector('.tline').offsetLeft + x + (x > 170 ? -70 : 70), y: l.offsetTop + l.querySelector('.tline').offsetTop + y, city: i.ci }; };
  async function place(k, moved) {
    const tr = $('#trip .ttrain'), to = spot(k); if (!tr || !to) return;
    const from = moved && trainAt !== null && trainAt !== k ? spot(trainAt) : null; trainAt = k; tr.hidden = false;
    tr.style.left = to.x - 30 + 'px'; tr.style.top = to.y - 38 + 'px';
    const n = $(`#trip [data-n="${k}"]`);
    if (moved || moved === undefined) requestAnimationFrame(() => n.scrollIntoView({ block: 'center', behavior: moved && !calm ? 'smooth' : 'auto' }));
    if (from && !calm) { fx.whistle(); setTimeout(fx.chug, 350); tr.classList.add('go'); const dx = from.x - to.x, dy = from.y - to.y; tr.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: `translate(${dx * .4}px,${dy * .65}px)`, offset: .4 }, { transform: 'none' }], { duration: 1500, easing: 'cubic-bezier(.45,0,.2,1)' }).onfinish = () => tr.classList.remove('go'); }
  }
  function bubble(k) {
    const n = NODES[k], old = $('#trip .tpop'); if (old) old.remove();
    if (openNode === k) { openNode = null; return; } openNode = k;
    const b = $(`#trip [data-n="${k}"]`), done = lvl(n), shut = !done && k !== current(), x = parseFloat(b.style.left) + 36;
    const p = document.createElement('div'); p.className = 'tpop'; p.style.top = parseFloat(b.style.top) + 86 + 'px'; p.style.setProperty('--x', x + 'px');
    const go = n.type === 'chest' ? done ? '' : 'Open' : n.type === 'stop' ? done >= 3 ? 'Practise again' : done ? `Round ${done + 1} of 3` : 'Start' : done ? 'Play again' : 'Start';
    p.innerHTML = `<b>${esc(n.name)}</b><p>${esc(n.goal || (done ? 'Already opened.' : 'Something nice is inside.'))}</p>${go ? `<button data-go="${k}">${shut ? 'Skip ahead to here' : go}</button>` : ''}`;
    b.parentElement.append(p); fx.tap(); p.scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' });
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) { const p = $('#trip .tpop'); if (p && !e.target.closest('.tpop')) { p.remove(); openNode = null; } return; }
    prime(); haptic(); const d = b.dataset;
    if ('pass' in d) passport(); else if (d.guide) guide(+d.guide); else if (d.n) bubble(+d.n); else if (d.go) { openNode = null; start(NODES[+d.go]); }
  });

  // ---------- making a lesson ----------
  const mean = x => x[lang()];
  const some = (arr, n, not = [], f = x => x) => { const out = []; for (const x of shuffle(arr)) { const v = f(x); if (!not.includes(v) && !out.some(o => f(o) === v)) out.push(x); if (out.length === n) break; } return out; };
  const tok = s => { const w = s.raw.split(' ').map(bare).filter(Boolean); if (!NAMES.test(w[0])) w[0] = w[0][0].toLowerCase() + w[0].slice(1); return w; };
  const Q = {
    pic: (x, s) => ({ t: 'pic', x, ask: 'Which one is it?', opts: shuffle([x, ...some(s.w.filter(w => w.pic), 3, [x.pic], w => w.pic)]) }),
    mean: (x, s) => ({ t: 'pick', x, ask: 'What does it mean?', show: x.fr, auto: true, ans: mean(x), opts: shuffle([mean(x), ...some(x.word ? s.w : s.l, 2, [mean(x)], mean).map(mean)]) }),
    hear: (x, s) => ({ t: 'pick', x, ask: 'What do you hear?', auto: true, big: true, ans: x.fr, opts: shuffle([x.fr, ...some(x.word ? s.w : s.l, 2, [x.fr], w => w.fr).map(w => w.fr)]) }),
    gap: (x, s) => ({ t: 'pick', x, ask: 'Fill in the blank', show: x.gapped, hint: mean(x), ans: x.gap, opts: shuffle([x.gap, ...some(s.l, 2, [x.gap], w => w.gap).map(w => w.gap)]) }),
    reply: r => ({ t: 'pick', x: { id: '', v: r.v, raw: r.raw, fr: r.q }, ask: 'What do you answer?', show: r.q, auto: true, ans: nb(r.ok), opts: shuffle([r.ok, ...r.bad].map(nb)), sayAns: r.ok }),
    build: (x, s) => ({ t: 'tiles', x, ask: 'Say it in French', show: mean(x), tiles: shuffle([...tok(x), ...some(s.l.flatMap(tok), 3, tok(x).map(t => t.toLowerCase()), t => t.toLowerCase())]) }),
    listen: (x, s) => ({ t: 'tiles', x, ask: 'Tap what you hear', auto: true, big: true, tiles: shuffle([...tok(x), ...some(s.l.flatMap(tok), 2, tok(x).map(t => t.toLowerCase()), t => t.toLowerCase())]) }),
    type: x => ({ t: 'type', x, ask: 'Write it in French', show: mean(x) }),
    dict: x => ({ t: 'type', x, ask: 'Write what you hear', auto: true, big: true }),
    pairs: xs => ({ t: 'pairs', xs, ask: 'Match the pairs' }),
    talk: x => ({ t: 'talk', x, ask: 'Say it out loud', show: x.fr, hint: mean(x), auto: true })
  };
  const canTalk = () => set().tripMic !== false && navigator.mediaDevices && window.MediaRecorder;
  const word = (x, s) => x.pic && s.w.filter(w => w.pic).length > 3 ? Q.pic(x, s) : Q.mean(x, s);
  const intoFour = xs => { const out = [], seen = new Set(); for (const x of xs) { if (seen.has(mean(x))) continue; seen.add(mean(x)); out.push(x); if (out.length === 5) break; } return out; };
  function lesson(n) {
    if (n.type === 'stop') {
      const s = n.stop, l = s.l, w = s.w, r = lvl(n);
      if (r === 0) return [...w.slice(0, 4).map(x => word(x, s)), Q.pairs(w.slice(0, 5)), Q.gap(l[0], s), Q.build(l[2], s), Q.mean(l[1], s), ...w.slice(5, 8).map(x => word(x, s)), Q.pairs(w.slice(5)), Q.listen(l[3], s), Q.gap(l[4], s), Q.build(l[5], s), Q.reply(s.r[0])];
      if (r === 1) return [...some(w, 2).map(x => Q.hear(x, s)), Q.pairs(some(w, 5)), Q.mean(l[6], s), Q.build(l[6], s), Q.gap(l[7], s), Q.listen(l[8], s), Q.reply(s.r[1]), ...some(w, 2).map(x => Q.type(x)), Q.build(l[9], s), ...(canTalk() ? [Q.talk(l[8])] : []), Q.listen(l[5], s), Q.dict(some(w, 1)[0])];
      const m = shuffle(l); return [Q.listen(m[0], s), Q.type(m[1]), Q.gap(m[2], s), Q.dict(m[3]), Q.pairs(some(w, 5)), Q.build(m[4], s), Q.type(m[5]), Q.hear(m[6], s), ...(canTalk() ? [Q.talk(m[6])] : []), Q.dict(m[7]), Q.reply(pick(s.r)), Q.build(m[8], s), Q.type(some(w, 1)[0])];
    }
    const mix = (x, s, hard) => x.word ? pick([word, Q.hear, Q.type])(x, s) : pick(hard ? [Q.build, Q.listen, Q.gap, Q.dict] : [Q.build, Q.listen, Q.gap, Q.mean])(x, s);
    const of = x => n.city.stops[+x.id.slice(n.city.id.length, n.city.id.length + 1)] || n.city.stops[0];
    if (n.type === 'final') { const l = shuffle(n.city.stops.flatMap(s => some(s.l, 2))), w = n.city.stops.map(s => some(s.w, 1)[0]); return [Q.pairs(intoFour(shuffle(w))), ...l.slice(0, 9).map(x => mix(x, of(x), true)), Q.reply(pick(pick(n.city.stops).r)), ...w.slice(0, 3).map(x => mix(x, of(x))), Q.build(l[10], of(l[10])), Q.listen(l[11], of(l[11]))]; }
    // practice: what went wrong lately, then words from finished stops
    const t = st(), homeOf = id => { const c = C.cities.find(c => id.startsWith(c.id)); return c && c.stops[+id[c.id.length]]; };
    const bad = Object.keys(t.miss).filter(id => ALL[id] && t.miss[id] > (t.ok[id] || 0)).sort((a, b) => t.miss[b] - t.miss[a]).slice(0, 8);
    const seen = NODES.filter(x => x.type === 'stop' && lvl(x)).flatMap(x => [...x.stop.w, ...x.stop.l]), pool = seen.length ? seen : [...n.city.stops[0].w, ...n.city.stops[0].l];
    const rest = some(pool, 11 - bad.length, bad, x => x.id), xs = [...bad.map(id => ALL[id]), ...rest], w = pool.filter(x => x.word);
    return [...shuffle(xs).map(x => mix(x, homeOf(x.id))), Q.pairs(intoFour(shuffle(w)))];
  }

  // ---------- playing a lesson ----------
  let L = null; // { n, qs, at, right, first, combo, t0 }
  function open(html, cls = '') { box.className = 'on ' + cls; box.hidden = false; box.innerHTML = html; }
  function close(moved) { quiet(); stopMic(); L = null; box.hidden = true; box.innerHTML = ''; box.className = ''; home(moved); }
  function start(n) {
    prime(); fetchCity([n.city.id[0]]); haptic();
    if (n.type === 'chest') return openChest(n);
    if (n.type === 'story' || n.type === 'radio') return story(n);
    const qs = lesson(n); L = { n, qs, at: 0, right: 0, first: qs.length, combo: 0, t0: Date.now() };
    open(`<div class="lt"><button data-x aria-label="Close">${ic.x}</button><div class="lp"><i></i></div></div><div class="lb" id="lb"></div><div class="lf" id="lf"></div>`); ask();
  }
  const scene = (q, body) => `<div class="lsc"><div class="lchar">${A.char(q.x.v || 'I')}</div><div class="lbub">${body}</div></div>`;
  const ears = q => `<span class="lear"><button data-hear class="${q.big ? 'big' : ''}" aria-label="Listen">${ic.ear}</button>${q.big ? `<button data-slow aria-label="Listen slowly">${ic.slow}</button>` : ''}</span>`;
  function ask() {
    const q = L.qs[L.at]; quiet(); L.done = false; L.sel = null; L.picked = [];
    $('#tl .lp i').style.width = L.at / L.qs.length * 100 + '%';
    if (q.again && !L.told) { L.told = true; return interlude(); }
    let h = `<h2>${q.again ? '<small>One more time</small>' : ''}${esc(q.ask)}</h2>`;
    if (q.t === 'pic') h += `<div class="lword">${esc(mean(q.x))}</div><div class="lpics">${q.opts.map((o, i) => `<button data-o="${i}"><span>${o.pic}</span>${esc(o.fr)}</button>`).join('')}</div>`;
    if (q.t === 'pick') h += scene(q, `${q.auto || q.big ? ears(q) : ''}${q.show ? `<p>${esc(q.show).replace('____', '<u></u>')}</p>` : ''}${q.hint ? `<small>${esc(q.hint)}</small>` : ''}`) + `<div class="lopts">${q.opts.map((o, i) => `<button data-o="${i}">${esc(o)}</button>`).join('')}</div>`;
    if (q.t === 'tiles') h += scene(q, `${q.auto ? ears(q) : ''}${q.show ? `<p>${esc(q.show)}</p>` : ''}`) + `<div class="lline"></div><div class="ltiles">${q.tiles.map((w, i) => `<span><button data-t="${i}">${esc(w)}</button></span>`).join('')}</div>`;
    if (q.t === 'type') h += scene(q, `${q.auto ? ears(q) : ''}${q.show ? `<p>${esc(q.show)}</p>` : ''}`) + `<input id="lin" autocapitalize="off" autocorrect="off" spellcheck="false" autocomplete="off" enterkeyhint="done" aria-label="Your answer" placeholder="En français…"><div class="lacc">${['é', 'è', 'ê', 'à', 'â', 'ç', 'î', 'ô', 'û', 'œ', '’'].map(a => `<button data-a="${a}">${a}</button>`).join('')}</div>`;
    if (q.t === 'pairs') { L.left = q.xs.length; h += `<div class="lpairs"><div>${shuffle(q.xs).map(x => `<button data-p="${x.id}" data-side="m">${esc(mean(x))}</button>`).join('')}</div><div>${shuffle(q.xs).map(x => `<button data-p="${x.id}" data-side="f">${esc(x.fr)}</button>`).join('')}</div></div>`; }
    if (q.t === 'talk') h += scene(q, `${ears(q)}<p>${esc(q.show)}</p><small>${esc(q.hint)}</small>`) + `<div class="lmic"><button data-mic aria-label="Record">${ic.mic}</button><p>Tap, say the sentence, tap again. Then compare.</p><div hidden><button data-mine>My voice</button><button data-hear>${esc(C.cast[q.x.v])}</button></div></div>`;
    $('#lb').innerHTML = `<div class="lq">${h}</div>`; $('#lb').scrollTop = 0;
    $('#lf').className = 'lf'; $('#lf').innerHTML = q.t === 'pairs' ? '' : q.t === 'talk' ? '<button class="lgo soft" data-nomic>I can’t speak now</button><button class="lgo" data-ok disabled>Done</button>' : '<button class="lgo" data-check disabled>Check</button>';
    if (q.auto) hear();
    if (q.t === 'type') { const i = $('#lin'); i.focus({ preventScroll: true }); i.oninput = () => { $('#lf [data-check]').disabled = !i.value.trim(); }; i.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); if (L.done) next(); else if (i.value.trim()) check(); } }; }
  }
  const who = () => $('#tl .lchar .ch');
  const hear = slow => { const q = L.qs[L.at]; speak(q.x.v, q.x.raw || q.x.fr, slow, who()); };
  function interlude() {
    $('#lb').innerHTML = `<div class="lq lmid">${A.char('M', 'happy')}<h2>Let’s fix the ones you missed</h2></div>`; $('#lf').className = 'lf'; $('#lf').innerHTML = '<button class="lgo" data-again>Continue</button>'; speak('M', pick(C.cheers.bad), false, $('#lb .ch'));
  }
  function check() {
    const q = L.qs[L.at]; if (L.done) return;
    let ok, note = '';
    if (q.t === 'pic') { ok = q.opts[L.sel] === q.x; }
    else if (q.t === 'pick') ok = q.opts[L.sel] === q.ans;
    else if (q.t === 'tiles') ok = plain(L.picked.map(i => q.tiles[i]).join(' ')) === plain(q.x.raw);
    else { const v = $('#lin').value, a = q.x.raw || q.x.fr; ok = plain(v) === plain(a); if (ok && same(v) !== same(a)) note = 'Watch the accents'; $('#lin').blur(); $('#lin').readOnly = true; }
    result(ok, note);
  }
  function result(ok, note) {
    const q = L.qs[L.at], t = st(), ids = q.xs ? q.xs.map(x => x.id) : [q.x.id]; L.done = true;
    if (ok) { if (!q.again) L.right++; L.combo++; ids.forEach(i => { if (i && t.miss[i]) t.ok[i] = Date.now(); }); fx.good(); }
    else { L.combo = 0; if (q.x.id) t.miss[q.x.id] = Date.now(); L.qs.push({ ...q, again: true, ...(q.opts ? { opts: shuffle(q.opts) } : {}), ...(q.tiles ? { tiles: shuffle(q.tiles) } : {}) }); fx.bad(); }
    haptic(); $('#lb').classList.add('locked');
    if (q.opts) $$('#lb [data-o]').forEach(b => { const o = q.opts[b.dataset.o]; if (o === (q.t === 'pic' ? q.x : q.ans)) b.classList.add('ok'); else if (+b.dataset.o === L.sel) b.classList.add('bad'); });
    const c = who(); if (c) c.classList.add(ok ? 'happy' : 'sad');
    const u = $('#lb u'); if (u) u.textContent = q.ans;
    const full = q.xs ? '' : q.sayAns ? `${q.show} – ${q.ans}` : q.x.fr, m = q.xs || q.sayAns ? '' : mean(q.x);
    $('#tl .lp i').style.width = (L.at + (ok ? 1 : 0)) / L.qs.length * 100 + '%';
    $('#lf').className = 'lf up ' + (ok ? 'ok' : 'bad');
    $('#lf').innerHTML = `<div class="lres"><span>${ok ? ic.check : ic.x}</span><div><b>${ok ? note || pick(C.cheers.good) : pick(C.cheers.bad)}</b>${full ? `<p>${esc(full)}</p>` : ''}${m ? `<small>${esc(m)}</small>` : ''}</div></div><button class="lgo" data-next>Continue</button>`;
    if (ok && L.combo && L.combo % 5 === 0) banner(`${L.combo} in a row`);
    if (!q.xs) setTimeout(() => { if (L && L.done && L.qs && L.qs[L.at] === q) q.sayAns ? speak('I', q.sayAns) : hear(); }, 450);
  }
  function banner(text) { const b = document.createElement('div'); b.className = 'lcombo'; b.innerHTML = `${ic.flame}<b>${text}</b>`; box.append(b); fx.pair(); setTimeout(() => b.remove(), 1500); }
  function next() { if (!L || !L.done) return; L.at++; $('#lb').classList.remove('locked'); L.at >= L.qs.length ? finish() : ask(); }

  // tiles fly between the bank and the line
  function tile(i) {
    const q = L.qs[L.at], b = $(`#lb .ltiles [data-t="${i}"]`), put = !L.picked.includes(i), src = put ? b : $(`#lb .lline [data-l="${i}"]`), a = src.getBoundingClientRect();
    if (put) { L.picked.push(i); fx.tap(); speak('I', q.tiles[i]); } else { L.picked = L.picked.filter(x => x !== i); fx.drop(); }
    $('#lb .lline').innerHTML = L.picked.map(j => `<button data-l="${j}">${esc(q.tiles[j])}</button>`).join('');
    b.classList.toggle('used', put);
    const to = put ? $(`#lb .lline [data-l="${i}"]`) : b, z = to.getBoundingClientRect();
    if (!calm) to.animate([{ transform: `translate(${a.left - z.left}px,${a.top - z.top}px)` }, { transform: 'none' }], { duration: 230, easing: 'cubic-bezier(.2,.8,.2,1)' });
    $('#lf [data-check]').disabled = !L.picked.length;
  }
  function pair(b) {
    if (b.classList.contains('gone')) return; const q = L.qs[L.at], on = $('#lb .lpairs .sel');
    if (b.dataset.side === 'f') speak('I', ALL[b.dataset.p].fr);
    if (!on || on.dataset.side === b.dataset.side) { if (on) on.classList.remove('sel'); if (on !== b) b.classList.add('sel'); fx.tap(); return; }
    on.classList.remove('sel');
    if (on.dataset.p === b.dataset.p) { for (const x of [on, b]) x.classList.add('gone'); fx.pair(); if (!--L.left) setTimeout(() => L && L.qs[L.at] === q && result(true), 350); }
    else { for (const x of [on, b]) { x.classList.add('no'); setTimeout(() => x.classList.remove('no'), 450); } st().miss[b.dataset.p] = Date.now(); fx.drop(); }
  }

  // say it yourself: record, then compare with the character. Nothing leaves the phone.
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
  function skipTalk() { if (!L) return; L.first--; L.qs.splice(L.at, 1); L.qs = L.qs.filter((q, i) => i < L.at || q.t !== 'talk'); L.at >= L.qs.length ? finish() : ask(); }

  // ---------- the end of a lesson ----------
  function count(node, to) { if (calm) { node.textContent = to; return; } let i = 0; const s = Math.max(1, Math.round(to / 20)), t = setInterval(() => { i = Math.min(to, i + s); node.textContent = i; fx.count(); if (i >= to || !node.isConnected) clearInterval(t); }, 45); }
  function reward(n, { pct, title, xp, mins }) {
    const t = st(), firstToday = !today().xp, was = t.d[n.id] || 0, before = BADGES.filter(b => b[2]()).length, stops = n.type === 'stop' ? 'l' : n.type === 'story' || n.type === 'radio' ? 's' : 'l';
    earn(xp, { [stops]: 1, ...(pct >= 90 && stops === 'l' ? { p: 1 } : {}) }); t.d[n.id] = Math.min(n.max, was + 1); save();
    const steps = [];
    steps.push(() => { fx.win(); if (pct >= 70) confetti(); open(`<div class="lend">${A.char(n.type === 'radio' ? 'M' : pick(Object.keys(C.cast)), 'dance')}<h2>${esc(title)}</h2><div class="lstats"><div><b data-c="${xp}">0</b><span>points</span></div>${pct == null ? '' : `<div><b><i data-c="${pct}">0</i>%</b><span>right first time</span></div>`}<div><b>${mins}</b><span>${mins === 1 ? 'minute' : 'minutes'}</span></div></div></div><div class="lf"><button class="lgo" data-step>Continue</button></div>`, 'end'); const c = $('#tl .ch'), v = Object.keys(C.cast).find(k => c.classList.contains('ch-' + k)); setTimeout(() => c.isConnected && speak(v, pick(C.cheers.end), false, c), 900); $$('#tl [data-c]').forEach(b => count(b, +b.dataset.c)); });
    if (firstToday) steps.push(() => { fx.chest(); const s = streak(), d = new Date(); open(`<div class="lend"><div class="bigflame">${ic.flame}</div><h2>${s === 1 ? 'Day 1. Here we go!' : `${s} days in a row`}</h2><div class="lweek">${Array.from({ length: 7 }, (_, i) => { const x = new Date(d); x.setDate(d.getDate() - 6 + i); return `<div class="${st().days[key(x)]?.xp ? 'on' : ''}"><span>${st().days[key(x)]?.xp ? ic.check : ''}</span>${x.toLocaleDateString('en', { weekday: 'short' })}</div>`; }).join('')}</div><p>A few minutes a day is enough.</p></div><div class="lf"><button class="lgo" data-step>Continue</button></div>`, 'end'); });
    if (n.type === 'final' && !was) steps.push(() => { open(`<div class="lend"><h2>${esc(n.city.name)} is in your passport</h2><div class="lpage"><div class="slam">${A.stamp(n.city.name.toUpperCase(), n.ci ? '#1f8a70' : '#d8434e', new Date().toLocaleDateString('fr-FR'))}</div></div></div><div class="lf"><button class="lgo" data-step>Continue</button></div>`, 'end'); setTimeout(fx.stamp, calm ? 0 : 420); });
    const fresh = BADGES.filter(b => b[2]()); if (fresh.length > before) steps.push(() => { fx.chest(); const b = fresh.at(-1); open(`<div class="lend"><div class="lbadge">${ic[b[3]]}</div><h2>New badge: ${b[0]}</h2><p>${b[1]}</p></div><div class="lf"><button class="lgo" data-step>Continue</button></div>`, 'end'); });
    L = { steps }; step();
  }
  function step() { const f = L.steps.shift(); f ? f() : close(true); }
  function finish() { const pct = L.first > 0 ? Math.round(L.right / L.first * 100) : 100; reward(L.n, { pct, title: pct >= 90 ? 'Bravo !' : pct >= 60 ? 'Bien joué !' : 'Courage, ça vient !', xp: 10 + (pct >= 90 ? 5 : 0) + (L.n.type === 'final' ? 10 : 0), mins: Math.max(1, Math.round((Date.now() - L.t0) / 6e4)) }); }
  function openChest(n) {
    open(`<div class="lend"><h2>A present on the platform</h2><button class="lchest" data-lid aria-label="Open the chest">${A.chest}</button><p>Tap to open</p></div><div class="lf"></div>`, 'end'); L = { chest: n };
  }
  function lid(b) { if (!L.chest) return; const n = L.chest, t = st(); L.chest = null; b.classList.add('open'); fx.chest(); if (!t.d[n.id]) { t.d[n.id] = 1; earn(20); save(); } confetti(); $('#tl .lend p').innerHTML = '<b class="lgain">+20 points</b>'; $('#tl .lf').innerHTML = '<button class="lgo" data-step>Continue</button>'; L = { steps: [] }; }

  // ---------- stories and radio ----------
  function story(n) {
    const radio = n.type === 'radio', rows = n.text.split('\n').map(l => l.split('|'));
    L = { story: n, rows, at: -1, right: 0, first: rows.filter(r => r[0] === '?').length, t0: Date.now(), radio };
    open(`<div class="lt"><button data-x aria-label="Close">${ic.x}</button><div class="lp"><i></i></div></div><div class="lb" id="lb"><div class="lq"><h2>${esc(n.name)}</h2>${radio ? `<div class="lradio">${A.radio}${A.char('M')}</div><p class="lsub">Listen first. The text comes after each question.</p>` : `<p class="lsub">Tap a line to hear it again and see what it means.</p>`}<div class="lstory"></div></div></div><div class="lf" id="lf"></div>`, radio ? 'onair' : ''); line();
  }
  async function line() {
    const me = L; L.at++; $('#tl .lp i').style.width = L.at / L.rows.length * 100 + '%'; const r = L.rows[L.at], list = $('#tl .lstory');
    if (!r) return reward(L.story, { pct: Math.round(L.right / L.first * 100), title: L.radio ? 'Bien écouté !' : 'Fin !', xp: 15, mins: Math.max(1, Math.round((Date.now() - L.t0) / 6e4)) });
    const f = $('#lf'); f.className = 'lf'; f.innerHTML = '<button class="lgo" data-line disabled>Continue</button>';
    const d = document.createElement('div');
    if (r[0] === '?') {
      if (L.radio) $$('#tl .lsl.veil').forEach(x => x.classList.remove('veil'));
      L.ans = nb(r[2]); d.className = 'lsq'; d.innerHTML = `<b>${esc(nb(r[1]))}</b>${shuffle([r[2], r[3], r[4]]).map(o => `<button data-sq="${esc(nb(o))}">${esc(nb(o))}</button>`).join('')}`; list.append(d); speak('I', r[1]);
    } else {
      d.className = 'lsl' + (L.radio ? ' veil' : ''); d.innerHTML = `<span class="lface">${A.char(r[0])}</span><button data-sl="${L.at}"><small>${esc(C.cast[r[0]])}</small><b>${esc(nb(r[1]))}</b><i>${esc(lang() === 'en' ? r[2] : r[3])}</i></button>`; list.append(d);
    }
    d.scrollIntoView({ block: 'end', behavior: calm ? 'auto' : 'smooth' });
    if (r[0] !== '?') { const face = L.radio && r[0] === 'M' ? $('#tl .lradio .ch') : d.querySelector('.ch'); if (L.radio) $('#tl .radio').classList.add('live'); await Promise.race([speak(r[0], r[1], false, face), wait(9000)]); if (L !== me || !box.contains(f)) return; $('#tl .radio')?.classList.remove('live'); const b = $('#lf [data-line]'); if (b) b.disabled = false; }
  }
  function answerStory(b) { if (!L.ans) return; const ok = b.dataset.sq === L.ans; if (ok) { if (!b.parentElement.querySelector('.bad')) L.right++; b.classList.add('ok'); L.ans = null; fx.good(); $('#lf [data-line]').disabled = false; } else { b.classList.add('bad'); b.disabled = true; fx.bad(); } haptic(); }

  // ---------- guidebook and passport ----------
  const rich = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  function guide(ci) {
    const c = C.cities[ci];
    open(`<div class="lt"><button data-x aria-label="Close">${ic.x}</button><b>Guidebook: ${esc(c.name)}</b></div><div class="lb"><div class="lq lguide">${c.stops.map((s, i) => `<details ${i ? '' : 'open'}><summary>${i + 1}. ${esc(s.name)}<small>${esc(s.goal)}</small></summary><div class="ltip" lang="tr">${s.tip.split('\n').map(p => `<p>${rich(p)}</p>`).join('')}</div>${[...s.w, ...s.l].map(x => `<div class="lgl"><button data-say="${x.id}" aria-label="Listen">${ic.ear}</button><div><b>${esc(x.fr)}</b><span>${esc(mean(x))}</span></div>${x.word ? `<button data-add="${x.id}" aria-label="Add to my notebook">+</button>` : ''}</div>`).join('')}</details>`).join('')}</div></div>`);
  }
  function passport() {
    const t = today();
    open(`<div class="lt"><button data-x aria-label="Close">${ic.x}</button><b>Passport</b></div><div class="lb"><div class="lq lpass">
      <div class="lnums"><div>${ic.flame}<b>${streak()}</b><span>day streak</span></div><div>${ic.bolt}<b>${xpAll()}</b><span>points</span></div><div>${ic.story}<b>${learnedWords()}</b><span>words</span></div></div>
      <h3>Today</h3>${QUESTS.map(([n, a, b]) => `<div class="lquest"><span>${n}</span><small>${Math.min(a(), b())} / ${b()}</small><i><i style="width:${Math.min(100, a() / b() * 100)}%"></i></i></div>`).join('')}
      <h3>Stamps</h3><div class="lpage">${C.cities.map((c, i) => st().d[c.id + '-final'] ? A.stamp(c.name.toUpperCase(), i ? '#1f8a70' : '#d8434e', 'VISITÉ') : `<div class="lempty">${esc(c.name)}</div>`).join('')}</div>
      <h3>Friends</h3><div class="lrow">${Object.keys(C.friends).slice(0, 6).map(k => A.char(k)).join('')}</div><button class="lgo soft" data-friends>Meet everyone</button>
      <h3>Badges</h3><div class="lbadges">${BADGES.map(b => `<div class="${b[2]() ? 'on' : ''}"><span>${ic[b[3]]}</span><b>${b[0]}</b><small>${b[1]}</small></div>`).join('')}</div>
      <h3>Settings</h3><div class="lset"><span>Daily goal</span><div class="lseg">${[15, 30, 50].map(g => `<button data-goal="${g}" class="${g === goal() ? 'on' : ''}">${g}</button>`).join('')}</div></div>
      <div class="lset"><span>Meanings in</span><div class="lseg">${[['tr', 'Türkçe'], ['en', 'English']].map(([k, v]) => `<button data-lang="${k}" class="${k === lang() ? 'on' : ''}">${v}</button>`).join('')}</div></div>
      <div class="lset"><span>Sound effects</span><div class="lseg">${[['1', 'On'], ['', 'Off']].map(([k, v]) => `<button data-fx="${k}" class="${!!k === fxOn() ? 'on' : ''}">${v}</button>`).join('')}</div></div>
      <div class="lset"><span>Speaking exercises</span><div class="lseg">${[['1', 'On'], ['', 'Off']].map(([k, v]) => `<button data-mics="${k}" class="${!!k === (set().tripMic !== false) ? 'on' : ''}">${v}</button>`).join('')}</div></div>
      <button class="lgo soft" data-dl>Download all voices (about 4 MB)</button></div></div>`);
  }

  function friends() {
    open(`<div class="lt"><button data-x aria-label="Close">${ic.x}</button><b>Friends on the trip</b></div><div class="lb"><div class="lq"><p class="lsub">Tap someone to hear them.</p><div class="lcast">${Object.keys(C.friends).map(k => { const f = C.friends[k].split('|'); return `<button data-friend="${k}">${A.char(k)}<b>${esc(C.cast[k] || 'Biscuit')}</b><span>${esc(lang() === 'en' ? f[0] : f[1])}</span></button>`; }).join('')}</div></div></div>`);
  }
  function meet(b) {
    const k = b.dataset.friend, f = C.friends[k].split('|'), c = b.querySelector('.ch'); $$('#tl .lcast .ch').forEach(x => x.classList.remove('dance')); void c.getBoundingClientRect(); c.classList.add('dance'); setTimeout(() => c.classList.remove('dance'), 2700);
    if (!f[2]) { note(420, 0, .09, 'square', .12, 180); note(400, .2, .1, 'square', .12, 170); return; } // Biscuit only barks
    if (!b.querySelector('p')) b.insertAdjacentHTML('beforeend', `<p>${esc(nb(f[2]))}</p><span>${esc(lang() === 'en' ? f[3] : f[4])}</span>`);
    speak(k, f[2], false, c);
  }

  // ---------- taps inside the full-screen part ----------
  box.addEventListener('pointerdown', e => { if (e.target.closest('.lacc')) e.preventDefault(); });
  box.addEventListener('click', async e => {
    const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset; prime();
    if ('x' in d) { if (L && L.qs && L.at > 0 && !confirm('Leave this lesson? Its progress will be lost.')) return; haptic(); return close(false); }
    if ('next' in d) return next(); if ('check' in d) return check(); if ('again' in d) return ask(); if ('step' in d) { haptic(); quiet(); return step(); } if ('line' in d) { haptic(); return line(); }
    if ('friends' in d) return friends(); if (d.friend) return meet(b); if ('hear' in d) return hear(); if ('slow' in d) return hear(true); if ('lid' in d) return lid(b);
    if (d.sq) return answerStory(b); if (d.sl) { b.classList.toggle('open'); const r = L.rows[+d.sl]; return speak(r[0], r[1], false, b.parentElement.querySelector('.ch')); }
    if (d.say) { const x = ALL[d.say]; return speak(x.v, x.raw || x.fr); }
    if (d.add) { const x = ALL[d.add], s = C.cities.flatMap(c => c.stops).find(s => s.w.includes(x)); toast(app.addWord(x, s.name) ? 'Added to your notebook ✓' : 'Already in your notebook'); b.textContent = '✓'; return haptic(); }
    if (d.goal) { set().tripGoal = +d.goal; save(); return passport(); } if (d.lang) { set().learnLang = d.lang; save(); return passport(); } if ('fx' in d) { set().tripFx = !!d.fx; save(); return passport(); } if ('mics' in d) { set().tripMic = !!d.mics; save(); return passport(); }
    if ('dl' in d) { b.disabled = true; const ok = await fetchCity(null, p => { b.textContent = `Downloading… ${Math.round(p * 100)}%`; }); b.textContent = ok ? 'All voices are on this device ✓' : 'Some are missing, tap to try again'; b.disabled = ok; return; }
    if ('mic' in d) return mic(b); if ('mine' in d) return playMine(); if ('nomic' in d) { stopMic(); return skipTalk(); } if ('ok' in d) { stopMic(); L.right++; L.done = true; fx.good(); return next(); }
    if (!L || L.done) return;
    if (d.o) { const q = L.qs[L.at]; L.sel = +d.o; $$('#lb [data-o]').forEach(x => x.classList.toggle('sel', x === b)); $('#lf [data-check]').disabled = false; fx.tap(); if (q.t === 'pic') speak('I', q.opts[L.sel].fr); }
    else if (d.t) { if (!b.classList.contains('used')) tile(+d.t); } else if (d.l) tile(+d.l); else if (d.p) pair(b);
    else if (d.a) { const i = $('#lin'); i.setRangeText(d.a, i.selectionStart, i.selectionEnd, 'end'); i.focus(); i.oninput(); }
  });
  return { home, quiet, close: () => { if (!box.hidden) close(false); } };
};
