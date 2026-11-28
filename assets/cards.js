// Vocabulary cards built from a plan's glossary, for recalling the English name of
// a concept already known in Chinese. A term such as "残差连接（residual connection）"
// gives the card 残差连接 → residual connection; an English-only abbreviation such as
// "LSTM（long short-term memory）" gives LSTM → long short-term memory. Terms with no
// Chinese name and no expansion (token, softmax, vLLM, ...) give no card. A term may
// override the parsed names with `zh`, `en` or `abbr`. Loaded by the site before
// app.js, and by the notes repository's Anki exporter through vm.
(function (root) {
  "use strict";

  const CJK = /[\u3400-\u9fff]/;

  function plain(s) {
    return String(s).replace(/`([^`]*)`/g, "$1");
  }

  // "与" and "、" join several names; they alone do not make a name Chinese.
  function isChinese(s) {
    return CJK.test(s.replace(/与|、/g, ""));
  }

  function englishList(s) {
    return s.replace(/\s*(?:与|、)\s*/g, " / ").trim();
  }

  // Splits "中文（english，缩写）：suffix" into its Chinese and English names.
  function parse(term) {
    const m = plain(term).match(/^([^（]*)（([^）]*)）/);
    const outside = (m ? m[1] : plain(term).split("：")[0]).trim();
    const inner = m ? m[2].split("，").map((s) => s.trim()).filter(Boolean) : [];
    const zh = [];
    const en = [];
    for (const part of [outside, ...inner]) {
      if (!part) continue;
      if (isChinese(part)) zh.push(part);
      else en.push(englishList(part));
    }
    return { outside: englishList(outside), inside: inner.filter((p) => !isChinese(p)).map(englishList), zh, en };
  }

  // The longest English name is the answer; shorter ones (abbreviations) follow in parentheses.
  function joinEnglish(names) {
    const sorted = names.slice().sort((a, b) => b.length - a.length);
    return sorted.length > 1 ? sorted[0] + " (" + sorted.slice(1).join(", ") + ")" : sorted[0] || "";
  }

  function spoken(english) {
    return english.replace(/\s*\([^)]*\)/g, "").replace(/\s*\/\s*/g, ", ").trim();
  }

  // { kind, front, back, zh } for a glossary term, or null when it makes no vocabulary card.
  function vocab(t) {
    const p = parse(t.term);
    const zh = t.zh || p.zh.join("、");
    if (zh) {
      const back = t.en || joinEnglish(p.en);
      return back ? { kind: "name", front: zh, back, zh } : null;
    }
    const abbr = t.abbr || (/[A-Z0-9]/.test(p.outside) ? p.outside : "");
    const full = t.en || p.inside.join(" / ");
    return abbr && full ? { kind: "abbr", front: abbr, back: full, zh: "" } : null;
  }

  function glossaryCards(plan) {
    const cards = [];
    for (const cycle of plan.cycles) {
      for (const group of cycle.glossary || []) {
        for (const t of group.terms) {
          const v = vocab(t);
          if (!v) continue;
          cards.push({
            term: t.term,
            group: group.title,
            where: t.where || null,
            kind: v.kind,
            front: v.front,
            back: v.back,
            zh: v.zh,
            say: spoken(v.back),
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

  // One batch of n cards in random order. Cards passing `avoid` (the previous batch) are left out
  // when enough others remain; up to `maxHard` cards passing `hard` are always included, more only
  // when there are too few other cards; the rest prefer `preferred`.
  function deal(cards, n, options) {
    const o = options || {};
    const rnd = o.random || Math.random;
    const isHard = o.hard || (() => false);
    const avoid = o.avoid || (() => false);
    const maxHard = o.maxHard === undefined ? n : o.maxHard;
    const fresh = cards.filter((c) => !avoid(c));
    const pool = fresh.length >= n ? fresh : cards;
    const hard = shuffle(pool.filter(isHard), rnd);
    const others = pick(pool.filter((c) => !isHard(c)), n, o.preferred || (() => true), rnd);
    const takeHard = Math.min(hard.length, n, Math.max(maxHard, n - others.length));
    return shuffle(hard.slice(0, takeHard).concat(others.slice(0, n - takeHard)), rnd);
  }

  root.StudyCards = { vocab, glossaryCards, pick, deal };
})(typeof window !== "undefined" ? window : globalThis);
