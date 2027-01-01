# Defterim

A little French notebook, made by yid. It is one web page: no server, no accounts, no trackers, no build step.

Open it: https://yidmutlu.github.io/defterim/

## If you look after this in the future

- **Run it anywhere.** Put these files on any https web space (or `python -m http.server` on a computer) and open `index.html`. Nothing is loaded from other sites.
- **Files.** `index.html` is the app (words, practice, settings, saving, sync). `learn.js` + `lessons.js`: All topics. `trip/`: the trip (`course.js` texts, `trip.js` lessons, `sounds.js` + `audio/` voices, `art.js` drawings, `more.js` the Train page and why an answer was wrong, `rules.js` what belongs to French in it). `spell.js` + `words-fr.txt`: spelling help. `voice/`: the offline French voice. `sw.js`: makes it work with no internet.
- **Publish a change.** Raise the number in four places together: `VERSION` and every `?v=` in `index.html`, every `?v=` and `CACHE` in `sw.js`, and `version.json`. Phones update by themselves the next time they open the app.
- **Where the words are.** In the browser: `localStorage['defterim.v1']`, a spare copy in `defterim.v1.copy`, the last ten days in IndexedDB `defterim`. A very large notebook moves to IndexedDB by itself (key `main`); `localStorage` then holds only a short note, `{"big":…}`. With sync on, also as `words.json` in a private GitHub repository named in `CLOUD_REPO`.
- **The shape of the words.** `{ words: [{ id, fr, en, tr, ex, note, list, level, due, known, star, created, mod }], trash, gone, settings, learn, trip }`. `mod` is the time of the last change: when two devices meet, the newest copy of each word wins. Lesson progress only grows, except across `era`, a deliberate step back in time.
- **Sync token.** A GitHub fine-grained token with *Contents: read and write* for that one repository. It stays on the device. When it runs out, the app says so; make a new one and paste it in Settings.
- **Never** save over a notebook that could not be read, and never put a token or anyone's words in this public repository.

Licences of fonts, voices and the word list are beside them.
