// Recall cards built from a plan's glossary. The front is the term's Chinese
// explanation with the term itself masked; the back is the term. Loaded by the
// site before app.js, and by the notes repository's Anki exporter through vm.
(function (root) {
  "use strict";

  const STOP = new Set(["and", "the", "for", "with", "from", "per", "via", "of", "to", "in", "on", "by", "its", "vs"]);
  // Generic words inside a multi-word name that are fine to leave visible in the explanation.
  const KEEP = new Set(["token", "query", "key", "value", "attention", "cache", "model"]);

  function plain(s) {
    return String(s).replace(/`([^`]*)`/g, "$1");
  }

  function escapeRe(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  // Every piece of the term name, plus its significant English words, longest first.
  function variants(term) {
    const out = new Set();
    for (const raw of term.split(/[（）()：:，,、/]|与| 和 /)) {
      const piece = raw.trim();
      if (!piece || (piece.length < 2 && /^[\x00-\x7f]+$/.test(piece))) continue;
      out.add(piece);
      for (const w of piece.match(/[A-Za-z][A-Za-z0-9]{2,}/g) || []) {
        if (!STOP.has(w.toLowerCase()) && !KEEP.has(w.toLowerCase())) out.add(w);
      }
    }
    return Array.from(out).sort((a, b) => b.length - a.length);
  }

  function mask(text, term) {
    let s = plain(text);
    for (const v of variants(term)) {
      const re = /^[A-Za-z0-9_\-. ]+$/.test(v)
        ? new RegExp("(?<![A-Za-z0-9])" + escapeRe(v) + "s?(?![A-Za-z0-9])", "gi")
        : new RegExp(escapeRe(v), "g");
      s = s.replace(re, "____");
    }
    return s.replace(/(____\s*){2,}/g, "____ ");
  }

  // A term may carry a hand-written `cue` when its definition gives the name away.
  function glossaryCards(plan) {
    const cards = [];
    for (const cycle of plan.cycles) {
      for (const group of cycle.glossary || []) {
        for (const t of group.terms) {
          cards.push({
            term: t.term,
            group: group.title,
            where: t.where || null,
            front: t.cue ? plain(t.cue) : mask(t.def, t.term),
            back: plain(t.term),
            def: plain(t.def),
          });
        }
      }
    }
    return cards;
  }

  function shuffle(items, random) {
    const a = items.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      const tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  // n random cards, taking those that pass `preferred` first.
  function pick(cards, n, preferred, random) {
    const rnd = random || Math.random;
    const first = shuffle(cards.filter(preferred), rnd);
    const rest = shuffle(cards.filter((c) => !preferred(c)), rnd);
    return first.concat(rest).slice(0, n);
  }

  root.StudyCards = { mask, glossaryCards, pick };
})(typeof window !== "undefined" ? window : globalThis);
