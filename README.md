# AI Infra Study

A local-first learning website for backend engineers preparing for AI inference
and model-serving infrastructure roles. The website is in Chinese; linked
courses, papers and coding exercises may be in English.

## Clone and run

Install [Git](https://git-scm.com/downloads) and
[Node.js 22 or newer](https://nodejs.org/), including npm.
These commands work in PowerShell on Windows and in macOS/Linux terminals:

```text
git clone https://github.com/xinni930611/ai-infra-study.git
cd ai-infra-study
npm start
```

Open **http://127.0.0.1:4173**. Stop the server with **Ctrl+C**.
No `npm install`, build step, Python, API key or database is needed to run the
website. The server uses only Node.js built-in modules and listens on loopback,
not your network interfaces.

If port 4173 is in use:

```text
npm start -- --port 4174
```

If PowerShell blocks `npm.ps1`, use `npm.cmd start` instead; there is no need to
change your execution policy. `node server.mjs` also starts the website directly.

## Using the website

- Select the learning plan on the homepage to open its first unfinished cycle.
- Read each material and expand its own self-test questions and answer notes.
- Hover or focus the two small material chips for reading scope and selection rationale.
- Complete a cycle to advance, or use the right-hand contents list to jump freely.
- Completed cycles can be marked unfinished again.
- Each main cycle includes three algorithm problems with links and folded hints.

### What is included

- The existing 23-cycle plan: P1-P3 ML primers followed by C1-C20.
- Full materials and per-material self-tests for P1-P3 and C1-C9. Required
  materials are videos wherever a comparable video exists, linked with start
  timestamps when only part of a lecture is needed. Equivalent articles, book
  chapters and papers are usually kept as optional readings and do not count
  toward the estimated study time.
- Outlines for C10-C20, explicitly labeled as not yet fully prepared.
- An optional appendix: A1, tensor-level backpropagation by hand (makemore
  Part 3 and Part 4); A2, a math refresher on calculus, linear algebra,
  softmax and cross-entropy, and probability, using 3Blue1Brown, StatQuest
  and Karpathy videos; A3, tensor shapes and
  N-dimensional broadcasting with shape-reasoning exercises; A4, a
  repeatable exercise in deriving an RNN's backward pass by hand; and A5, a
  glossary of about 350 terms, from basic arithmetic and symbol names to the
  whole plan's vocabulary, with folded definitions
  for self-checking and a link to the cycle that teaches each term. Appendix
  cycles have no algorithm problems and do not count toward plan progress.
- Vocabulary flashcards for recalling the English names of concepts learned in
  Chinese: the 🃏 button in the top bar (or on the A5 page) deals 10 glossary
  cards in two rows. Each front shows a term's Chinese name (or an
  abbreviation such as LSTM); click a card to flip it to the English name, the
  Chinese explanation and a 🔊 button that reads the name aloud with the
  browser's speech synthesis, and click again to flip it back. A card's
  "✓ 会了" button marks a term as already known so it is never dealt again;
  the A5 page lists known terms with a chip that restores them. The "💡 怎么记"
  button on a card's back opens a memory hint for the English name (syllables
  and stress, word origin, a way to remember it, everyday usage and ties to ML
  code) and marks the word as hard: every batch then includes up to three
  hard words, and the A5 page shows a chip that clears the mark. Cards come
  first from cycles you have completed or are studying, and the "🔄 换一批"
  button next to the close button deals 10 different cards.
- 69 algorithm practice links.
- Two progressive coding exercises, including stubs, tests and reference solutions.

Courses, videos, papers and LeetCode statements are linked to their original
publishers, not mirrored. Internet access is needed to visit those resources.

### Progress and multiple computers

Completion status and the terms marked as known or hard on flashcards are saved
by the local server to `.local/progress.json` in this folder (the previous
version is kept as `.local/progress.json.bak`). The browser keeps a copy in
`localStorage` under `study-site.progress.v1`, so clearing browser data, a
different port or switching between `localhost` and `127.0.0.1` no longer loses
progress: the page reloads it from the file. On load the newer of the two copies
wins; an empty browser never overwrites the file, progress that exists only in
the browser is uploaded to it, and a browser that used the site before progress
files existed is merged with the file instead of replacing it.

Use `npm start -- --progress-file <path>` to keep the file elsewhere, for example
in a synced folder. `.local/` is ignored by Git, so progress is **not committed
or automatically synchronized across computers**; copy the file to move it. When
`index.html` is opened directly instead of through the server, progress stays in
that browser only.

## Coding exercises

The bundled exercises require **Python 3.10+**, but the website does not.
Open the exercise README before editing `solution.py`. For example on Windows:

```powershell
cd problems\p1-in-memory-db
py run_tests.py 1
py run_tests.py
```

On macOS/Linux:

```sh
cd problems/p1-in-memory-db
python3 run_tests.py 1
python3 run_tests.py
```

The optional level runs all levels up to that number. Unfinished stubs are
expected to fail. Reference implementations are in each exercise's `reference`
directory; compare them after attempting the exercise.

The separate Google Python Class exercises downloaded during tutoring are not
part of this website repository. Their official download is available from
[Google's setup page](https://developers.google.com/edu/python/set-up).

## Development

```text
npm test
```

Tests use Node's built-in runner and need neither dependencies nor internet
access. They check the curriculum structure, local assets, and the HTTP server.
They do not run or solve the intentionally unfinished Python exercises.

Edit `data/plans.js` to maintain plans, phases, materials, questions and algorithm
assignments. Keep plan/cycle IDs stable because saved progress references them.
Material self-tests belong inside `material.selfTest`, not at cycle level.
Prefer a verified video as the required material and mark the text equivalent
`optional: true`.
Mark optional extras with `appendix: true`; they must come after all main cycles.
An appendix cycle can carry a `glossary` (groups of `{ term, def, where }`)
instead of materials; `where` is the ID of the cycle that teaches the term, and
terms without it are shown as outside the plan. Write terms as
`中文名（english name，缩写）`: `assets/cards.js` turns each one into a
Chinese → English card, and an English-only abbreviation such as
`LSTM（long short-term memory）` into an abbreviation → full-name card. Terms
with neither (`token`, `softmax`) make no card. Add `zh`, `en` or `abbr` to a
term when the names parsed from `term` read badly. Every card also needs a
memory hint in `data/mnemonics.js`, keyed by the same `term` string; the tests
fail when a card has none or a hint matches no card.

```text
index.html           Website entry point
assets/              Browser JavaScript and responsive styles
data/plans.js        Learning plans and practice links
data/mnemonics.js    Memory hints for the vocabulary cards
problems/            Progressive Python coding exercises
server.mjs           Dependency-free local static server
test/                Offline Node.js tests
```

Run `git pull --ff-only` to fetch later curriculum updates, then refresh the page.
Do not discard uncommitted exercise solutions when updating.
