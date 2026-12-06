(function () {
  "use strict";

  const PLANS = window.STUDY_PLANS || [];
  const MNEMONICS = window.STUDY_MNEMONICS || {};
  const STORAGE_KEY = "study-site.progress.v1";
  const UPDATED_KEY = "study-site.progress.updatedAt.v1";
  const PROGRESS_API = "api/progress";
  const app = document.getElementById("app");

  // ---------------------------------------------------------------- progress
  // localStorage is a cache. When the page is served by server.mjs, every change is also
  // saved to the server's progress file, which survives browser data being cleared.

  let serverAvailable = false;
  let pendingPush = null;
  let pushing = false;

  function loadAll() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch (_) {
      return {};
    }
  }

  function writeLocal(all, updatedAt) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
      localStorage.setItem(UPDATED_KEY, updatedAt);
    } catch (_) {
      /* storage unavailable: the server copy (if any) still gets the change */
    }
  }

  function saveAll(all) {
    const updatedAt = new Date().toISOString();
    writeLocal(all, updatedAt);
    pushProgress(all, updatedAt);
  }

  // Sends only the latest snapshot; changes made while a request is in flight are coalesced.
  function pushProgress(all, updatedAt) {
    if (!serverAvailable) return;
    pendingPush = JSON.stringify({ updatedAt: updatedAt, progress: all });
    if (pushing) return;
    pushing = true;
    (async function () {
      while (pendingPush) {
        const body = pendingPush;
        pendingPush = null;
        try {
          const response = await fetch(PROGRESS_API, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: body,
            keepalive: body.length < 60000,
          });
          if (!response.ok) throw new Error("HTTP " + response.status);
        } catch (error) {
          console.warn("Progress was not saved to the server; this browser still has it.", error);
        }
      }
      pushing = false;
    })();
  }

  // Adds the marks that exist only in `extra` to a copy of `base`; existing entries are kept.
  function mergeProgress(base, extra) {
    const merged = JSON.parse(JSON.stringify(base));
    Object.keys(extra).forEach(function (planId) {
      const entry = (merged[planId] = merged[planId] || { completed: {} });
      Object.keys(extra[planId] || {}).forEach(function (kind) {
        const marks = extra[planId][kind];
        if (!marks || typeof marks !== "object") return;
        entry[kind] = entry[kind] || {};
        Object.keys(marks).forEach(function (key) {
          if (!(key in entry[kind])) entry[kind][key] = marks[key];
        });
      });
    });
    return merged;
  }

  // Loads the server copy once at startup. The newer copy wins; an empty browser never
  // overwrites the server, browser-only progress is uploaded, and a browser that predates
  // server sync (no timestamp) is merged with the server copy. Returns true if local changed.
  async function syncWithServer() {
    let remote;
    try {
      const response = await fetch(PROGRESS_API, { cache: "no-store" });
      if (!response.ok) return false;
      remote = await response.json();
    } catch (_) {
      return false;
    }
    serverAvailable = true;

    const local = loadAll();
    let localAt = null;
    try {
      localAt = localStorage.getItem(UPDATED_KEY);
    } catch (_) {
      /* storage unavailable */
    }
    const hasRemote =
      remote && typeof remote.updatedAt === "string" && remote.progress && typeof remote.progress === "object";
    const hasLocal = Object.keys(local).length > 0;

    if (hasRemote && hasLocal && !localAt) {
      const merged = mergeProgress(remote.progress, local);
      const updatedAt = new Date().toISOString();
      writeLocal(merged, updatedAt);
      pushProgress(merged, updatedAt);
      return JSON.stringify(merged) !== JSON.stringify(local);
    }
    if (hasRemote && (!hasLocal || Date.parse(remote.updatedAt) >= Date.parse(localAt))) {
      const changed = JSON.stringify(remote.progress) !== JSON.stringify(local);
      writeLocal(remote.progress, remote.updatedAt);
      return changed;
    }
    if (hasLocal) {
      const updatedAt = localAt || new Date().toISOString();
      writeLocal(local, updatedAt);
      pushProgress(local, updatedAt);
    }
    return false;
  }

  function completedMap(planId) {
    const entry = loadAll()[planId];
    return (entry && entry.completed) || {};
  }

  function setCompleted(planId, cycleId, done) {
    const all = loadAll();
    const entry = all[planId] || { completed: {} };
    if (done) entry.completed[cycleId] = new Date().toISOString();
    else delete entry.completed[cycleId];
    all[planId] = entry;
    saveAll(all);
  }

  // Per-term flashcard marks: `known` terms are never dealt again, `hard` terms come up more often.
  function marksMap(planId, kind) {
    const entry = loadAll()[planId];
    return (entry && entry[kind]) || {};
  }

  function setMark(planId, kind, term, on) {
    const all = loadAll();
    const entry = all[planId] || { completed: {} };
    entry[kind] = entry[kind] || {};
    if (on) entry[kind][term] = new Date().toISOString();
    else delete entry[kind][term];
    all[planId] = entry;
    saveAll(all);
  }

  const knownMap = (planId) => marksMap(planId, "known");
  const setKnown = (planId, term, on) => setMark(planId, "known", term, on);
  const hardMap = (planId) => marksMap(planId, "hard");
  const setHard = (planId, term, on) => setMark(planId, "hard", term, on);

  // Appendix cycles are optional extras: they never count toward progress.
  function mainCycles(plan) {
    return plan.cycles.filter((c) => !c.appendix);
  }

  // The cycle being studied = the first main cycle not yet completed.
  function currentCycle(plan) {
    const done = completedMap(plan.id);
    return mainCycles(plan).find((c) => !done[c.id]) || null;
  }

  function doneCount(plan) {
    const done = completedMap(plan.id);
    return mainCycles(plan).filter((c) => done[c.id]).length;
  }

  // ---------------------------------------------------------------- helpers

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    })[ch]);
  }

  // Escape first, then allow `code`, **bold** and bare https links.
  function fmt(value) {
    return esc(value)
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/https:\/\/[A-Za-z0-9\-._~:/?#@!$&;=%+]+/g, (url) =>
        '<a href="' + url + '" target="_blank" rel="noopener noreferrer">' + url + "</a>");
  }

  function code(cycle) {
    return cycle.id.toUpperCase();
  }

  function planHref(plan) {
    return "#/plan/" + encodeURIComponent(plan.id);
  }

  function cycleHref(plan, cycle) {
    return planHref(plan) + "/" + encodeURIComponent(cycle.id);
  }

  function formatMinutes(total) {
    if (total < 60) return "约 " + total + " 分钟";
    const hours = Math.round((total / 60) * 2) / 2;
    return "约 " + hours + " 小时";
  }

  function formatDate(iso) {
    const d = new Date(iso);
    if (isNaN(d)) return "";
    const pad = (n) => String(n).padStart(2, "0");
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  }

  function readingMinutes(cycle) {
    return (cycle.materials || [])
      .filter((m) => !m.optional)
      .reduce((sum, m) => sum + (m.minutes || 0), 0);
  }

  function progressBar(done, total, extraClass) {
    const pct = total ? Math.round((done / total) * 100) : 0;
    return (
      '<div class="progress ' + (extraClass || "") + '" role="progressbar" aria-valuemin="0" aria-valuemax="' +
      total + '" aria-valuenow="' + done + '" aria-label="完成进度">' +
      '<div class="progress-bar" style="width:' + pct + '%"></div></div>'
    );
  }

  // ---------------------------------------------------------------- views

  function renderHome() {
    document.title = "学习计划";
    app.innerHTML =
      '<header class="topbar"><div class="topbar-inner">' +
      '<a class="brand" href="#/">📘 学习计划</a></div></header>' +
      '<main class="home">' +
      "<h1>选择学习计划</h1>" +
      '<p class="muted">选中计划后，会直接跳到你正在学或下一步要学的周期。</p>' +
      '<div class="plan-grid">' + PLANS.map(planCard).join("") + "</div>" +
      "</main>";
  }

  function planCard(plan) {
    const total = mainCycles(plan).length;
    const done = doneCount(plan);
    const cur = currentCycle(plan);
    let cta;
    if (done === 0) cta = "开始学习";
    else if (cur) cta = "继续：" + code(cur) + " " + cur.title;
    else cta = "全部完成 · 回顾";
    return (
      '<a class="plan-card" href="' + planHref(plan) + '">' +
      '<div class="plan-card-head"><h2>' + esc(plan.title) + "</h2></div>" +
      '<p class="plan-summary">' + fmt(plan.summary) + "</p>" +
      '<div class="plan-meta">' + esc(plan.cadence) + "</div>" +
      progressBar(done, total) +
      '<div class="plan-card-foot"><span class="muted">已完成 ' + done + " / " + total + "</span>" +
      '<span class="cta">' + esc(cta) + " →</span></div>" +
      "</a>"
    );
  }

  function renderNotFound() {
    document.title = "未找到";
    app.innerHTML =
      '<header class="topbar"><div class="topbar-inner"><a class="brand" href="#/">📘 学习计划</a></div></header>' +
      '<main class="home"><h1>页面不存在</h1><p><a href="#/">返回所有计划</a></p></main>';
  }

  function renderCycle(plan, cycle) {
    const index = plan.cycles.indexOf(cycle);
    const prev = plan.cycles[index - 1];
    // Main cycles advance to the next main cycle, so the appendix never becomes "next".
    const next = plan.cycles.slice(index + 1).find((c) => Boolean(c.appendix) === Boolean(cycle.appendix));
    const done = completedMap(plan.id);
    const isDone = Boolean(done[cycle.id]);
    const cur = currentCycle(plan);
    const phase = plan.phases.find((p) => p.id === cycle.phase);
    const total = mainCycles(plan).length;
    const doneTotal = doneCount(plan);

    let status;
    if (isDone) status = '<span class="chip chip-done">已完成</span>';
    else if (cur === cycle) status = '<span class="chip chip-current">进行中</span>';
    else status = '<span class="chip">未开始</span>';

    const chips = [
      status,
      cycle.appendix
        ? '<span class="chip">附录 · 选学，不计入总进度</span>'
        : '<span class="chip">⏱ ' + esc(plan.effort || "3 天") + "</span>",
    ];
    if (!cycle.ready) chips.push('<span class="chip chip-pending">学习材料准备中</span>');

    document.title = code(cycle) + " · " + cycle.title;
    app.innerHTML =
      '<header class="topbar"><div class="topbar-inner">' +
      '<a class="brand" href="#/">← 所有计划</a>' +
      '<span class="topbar-title">' + esc(plan.title) + "</span>" +
      (hasGlossary(plan) ? '<button type="button" class="topbar-btn" data-action="cards">🃏 术语卡</button>' : "") +
      '<span class="topbar-progress"><span class="muted">' + doneTotal + " / " + total + "</span>" +
      progressBar(doneTotal, total, "progress-sm") + "</span>" +
      "</div></header>" +
      '<div class="layout">' +
      '<main class="content">' +
      '<div class="crumb">' + esc(phase ? phase.title : "") + "</div>" +
      '<h1><span class="cycle-code">' + code(cycle) + "</span>" + esc(cycle.title) + "</h1>" +
      '<div class="chips">' + chips.join("") + "</div>" +
      '<p class="goal">' + fmt(cycle.goal) + "</p>" +
      (cycle.glossary
        ? glossarySections(plan, cycle)
        : cycle.ready ? learningSections(cycle) : outlineSections(cycle)) +
      (cycle.coding ? codingSection(cycle.coding) : "") +
      algorithmSection((plan.algorithms || {})[cycle.id] || []) +
      actions(plan, cycle, prev, next, isDone, done[cycle.id]) +
      "</main>" +
      toc(plan, cycle, done, cur) +
      "</div>";

    bindCycleEvents(plan, cycle, next);
    window.scrollTo(0, 0);
    const active = app.querySelector(".toc-item.active");
    const aside = app.querySelector(".toc");
    if (active && aside) aside.scrollTop = Math.max(0, active.offsetTop - aside.clientHeight / 2);
  }

  function learningSections(cycle) {
    return (
      '<section class="section"><h2>📚 学习材料<span class="section-meta">必读' +
      formatMinutes(readingMinutes(cycle)) + "</span></h2>" +
      '<p class="muted">每份材料学完后，展开它下面的“学完自测”先自己回答，再对照要点。</p>' +
      '<ol class="materials">' + cycle.materials.map(materialItem).join("") + "</ol></section>" +
      (cycle.practice ? practiceSection(cycle.practice) : "")
    );
  }

  // Definitions stay folded so the glossary works as a self-check.
  function glossarySections(plan, cycle) {
    const total = cycle.glossary.reduce((sum, group) => sum + group.terms.length, 0);
    const known = knownMap(plan.id);
    const hard = hardMap(plan.id);
    const count = (marks) => cycle.glossary.reduce((sum, group) => sum + group.terms.filter((t) => marks[t.term]).length, 0);
    const knownCount = count(known);
    const hardCount = count(hard);
    return (
      '<div class="glossary-intro"><p class="muted">共 ' + total + " 个术语。先只看术语，用一两句话说出它是什么、为什么需要它，再展开核对。" +
      "说不清的，点右边的周期编号回去补；标“计划外”的表示计划里没有专门讲，这里的解释就是全部。" +
      (knownCount ? "已标记会了 " + knownCount + " 个，它们不再出现在术语卡里；点术语旁边的“✓ 会了”可以恢复。" : "") +
      (hardCount ? "难词 " + hardCount + " 个，术语卡里会多抽到；点“难词”标签可以取消。" : "") + "</p>" +
      '<button type="button" class="btn btn-primary" data-action="cards">🃏 抽 10 张卡，练英文名</button></div>' +
      cycle.glossary.map((group) =>
        '<section class="section"><h2>' + esc(group.title) +
        '<span class="section-meta">' + group.terms.length + " 个</span></h2>" +
        '<ul class="terms">' + group.terms.map((t) => glossaryItem(plan, t, Boolean(known[t.term]), Boolean(hard[t.term]))).join("") + "</ul></section>"
      ).join("")
    );
  }

  function glossaryItem(plan, t, known, hard) {
    const target = t.where ? plan.cycles.find((c) => c.id === t.where) : null;
    const where = target
      ? '<a class="chip" href="' + cycleHref(plan, target) + '" title="' + esc(target.title) + '">' + code(target) + "</a>"
      : '<span class="chip">计划外</span>';
    const hardChip = hard
      ? '<button type="button" class="chip chip-hard" data-action="unhard" data-term="' + esc(t.term) +
        '" title="难词，术语卡里会多抽到；点一下取消">难词</button>'
      : "";
    const knownChip = known
      ? '<button type="button" class="chip chip-known" data-action="unknow" data-term="' + esc(t.term) +
        '" title="已标记会了，不出现在术语卡里；点一下恢复">✓ 会了</button>'
      : "";
    return (
      '<li class="term"><div class="term-head"><span class="term-name">' + fmt(t.term) + "</span>" + hardChip + knownChip + where + "</div>" +
      '<details class="reveal"><summary>查看解释</summary><div class="a">' + fmt(t.def) + "</div></details></li>"
    );
  }

  function algorithmSection(items) {
    if (!items.length) return "";
    return (
      '<section class="section"><h2>🧩 算法题<span class="section-meta">' + items.length + " 题 · 每天 1 题</span></h2>" +
      '<p class="muted">先独立思考：Medium 约 25 分钟、Hard 约 40 分钟还没思路再看提示；仍卡住就搜索“NeetCode + 题名”看讲解视频，3 天后再重做一遍。</p>' +
      '<ol class="algos">' + items.map(algorithmItem).join("") + "</ol></section>"
    );
  }

  function algorithmItem(p) {
    const level = String(p.difficulty).toLowerCase();
    return (
      '<li class="algo">' +
      '<div class="algo-head">' +
      '<span class="diff diff-' + esc(level) + '">' + esc(p.difficulty) + "</span>" +
      '<a href="https://leetcode.com/problems/' + encodeURIComponent(p.slug) + '/" target="_blank" rel="noopener noreferrer">' +
      esc(p.title) + " ↗</a>" +
      '<span class="badge badge-optional">' + esc(p.pattern) + "</span>" +
      "</div>" +
      (p.tie ? '<div class="algo-tie">💡 ' + fmt(p.tie) + "</div>" : "") +
      '<details class="reveal"><summary>思路提示</summary><div class="a">' + fmt(p.hint) + "</div></details>" +
      "</li>"
    );
  }

  function materialItem(m) {
    return (
      '<li class="material' + (m.optional ? " is-optional" : "") + '">' +
      '<div class="material-top">' +
      '<div class="material-main">' +
      '<div class="material-head">' +
      '<span class="badge">' + esc(m.type) + "</span>" +
      '<a href="' + esc(m.url) + '" target="_blank" rel="noopener noreferrer">' + esc(m.title) + " ↗</a>" +
      (m.optional ? '<span class="badge badge-optional">选读</span>' : "") +
      "</div>" +
      '<div class="material-meta">' + esc(m.source) + " · " + formatMinutes(m.minutes) + "</div>" +
      "</div>" +
      '<div class="material-tips">' + hoverTip("读什么", m.scope) + hoverTip("为什么选它", m.why) + "</div>" +
      "</div>" +
      materialTest(m.selfTest || []) +
      "</li>"
    );
  }

  // Small chip that reveals its text on hover or keyboard focus.
  function hoverTip(label, text) {
    if (!text) return "";
    return (
      '<span class="tip" tabindex="0">' + esc(label) +
      '<span class="tip-body" role="tooltip">' + fmt(text) + "</span></span>"
    );
  }

  function materialTest(items) {
    if (!items.length) return "";
    return (
      '<details class="mat-test"><summary>📝 学完自测 · ' + items.length + " 题</summary>" +
      '<ol class="mat-q">' +
      items.map((it) =>
        '<li><div class="q">' + fmt(it.q) + "</div>" +
        '<details class="reveal"><summary>查看答案要点</summary><div class="a">' + fmt(it.a) + "</div></details></li>"
      ).join("") +
      "</ol></details>"
    );
  }

  function practiceSection(p) {
    return (
      '<section class="section"><h2>✍️ 练习<span class="section-meta">' + formatMinutes(p.minutes) + "</span></h2>" +
      '<div class="card"><h3>' + esc(p.title) + "</h3>" +
      (p.intro ? '<p class="muted">' + fmt(p.intro) + "</p>" : "") +
      '<ul class="steps">' + p.steps.map((s) => "<li>" + fmt(s) + "</li>").join("") + "</ul>" +
      (p.answer
        ? '<details class="reveal"><summary>展开参考答案</summary><ul class="steps">' +
          p.answer.map((s) => "<li>" + fmt(s) + "</li>").join("") + "</ul></details>"
        : "") +
      "</div></section>"
    );
  }

  function outlineSections(cycle) {
    return (
      '<div class="notice">本周期的学习材料和自测题还在准备中，下面是本周期的大纲。</div>' +
      '<section class="section"><h2>🧭 本周期大纲</h2><div class="card">' +
      '<ul class="steps">' + (cycle.outline || []).map((s) => "<li>" + fmt(s) + "</li>").join("") + "</ul>" +
      "</div></section>"
    );
  }

  function codingSection(c) {
    const base = c.folder.replace(/\/$/, "");
    return (
      '<section class="section"><h2>💻 编码练习<span class="section-meta">限时 ' + c.minutes + " 分钟</span></h2>" +
      '<div class="card"><h3>' + esc(c.title) + "</h3>" +
      "<p>" + fmt(c.summary) + "</p>" +
      '<ul class="steps">' +
      '<li>题目：<a href="' + esc(base) + '/README.md" target="_blank" rel="noopener">README.md ↗</a>（每做完一级再往下读）</li>' +
      '<li>在 <code>' + esc(base) + '/solution.py</code> 里写代码。</li>' +
      "<li>在题目目录下运行 <code>python run_tests.py 1</code> 测第 1 级；不带参数测全部 4 级。</li>" +
      "<li><code>reference/</code> 里是参考解，做完再看。</li>" +
      "</ul></div></section>"
    );
  }

  function actions(plan, cycle, prev, next, isDone, doneAt) {
    const prevLink = prev
      ? '<a class="btn btn-ghost" href="' + cycleHref(plan, prev) + '">← ' + code(prev) + "</a>"
      : "<span></span>";
    let main;
    if (isDone) {
      main =
        '<div class="done-box"><span>✓ 已于 ' + esc(formatDate(doneAt)) + " 完成</span>" +
        '<button type="button" class="link-btn" data-action="undo">标记为未完成</button></div>' +
        (next
          ? '<a class="btn btn-primary" href="' + cycleHref(plan, next) + '">下一周期：' + code(next) + " →</a>"
          : '<a class="btn btn-primary" href="#/">返回所有计划</a>');
    } else {
      main =
        '<button type="button" class="btn btn-primary" data-action="complete">' +
        (next ? "完成本周期，进入 " + code(next) + " →" : "完成本周期 🎉") + "</button>";
    }
    return '<div class="actions">' + prevLink + '<div class="actions-main">' + main + "</div></div>";
  }

  function toc(plan, active, done, cur) {
    const groups = plan.phases.map((phase) => {
      const items = plan.cycles.filter((c) => c.phase === phase.id).map((c) => {
        let state = "pending";
        if (done[c.id]) state = "done";
        else if (c === cur) state = "current";
        const isActive = c === active;
        return (
          '<li><a class="toc-item ' + state + (isActive ? " active" : "") + '" href="' + cycleHref(plan, c) + '"' +
          ' title="' + esc(code(c) + " · " + c.title) + '"' +
          (isActive ? ' aria-current="page"' : "") + ">" +
          '<span class="toc-dot" aria-hidden="true"></span>' +
          '<span class="toc-code">' + code(c) + "</span>" +
          '<span class="toc-title">' + esc(c.title) + "</span>" +
          (c.ready ? "" : '<span class="toc-tag">大纲</span>') +
          "</a></li>"
        );
      });
      return '<div class="toc-phase"><div class="toc-phase-title">' + esc(phase.title) + "</div><ul>" + items.join("") + "</ul></div>";
    });
    return (
      '<aside class="toc" aria-label="周期目录">' +
      '<div class="toc-head"><span>全部周期</span><span class="muted">' + doneCount(plan) + " / " + mainCycles(plan).length + " 完成</span></div>" +
      '<div class="toc-legend"><span><i class="dot done"></i>已完成</span><span><i class="dot current"></i>进行中</span><span><i class="dot pending"></i>未开始</span></div>' +
      groups.join("") +
      "</aside>"
    );
  }

  function bindCycleEvents(plan, cycle, next) {
    app.querySelectorAll('[data-action="cards"]').forEach((btn) => {
      btn.addEventListener("click", () => openDeck(plan, btn));
    });
    app.querySelectorAll('[data-action="unknow"]').forEach((btn) => {
      btn.addEventListener("click", () => {
        setKnown(plan.id, btn.dataset.term, false);
        render();
      });
    });
    app.querySelectorAll('[data-action="unhard"]').forEach((btn) => {
      btn.addEventListener("click", () => {
        setHard(plan.id, btn.dataset.term, false);
        render();
      });
    });
    const completeBtn = app.querySelector('[data-action="complete"]');
    if (completeBtn) {
      completeBtn.addEventListener("click", () => {
        setCompleted(plan.id, cycle.id, true);
        if (next) location.hash = cycleHref(plan, next);
        else render();
      });
    }
    const undoBtn = app.querySelector('[data-action="undo"]');
    if (undoBtn) {
      undoBtn.addEventListener("click", () => {
        setCompleted(plan.id, cycle.id, false);
        render();
      });
    }
  }

  // ---------------------------------------------------------------- recall cards

  const DECK_SIZE = 10;
  const HARD_PER_DEAL = 3;
  let closeDeck = null;

  function hasGlossary(plan) {
    return Boolean(window.StudyCards) && plan.cycles.some((c) => c.glossary);
  }

  // Cards from cycles already reached (done or current), the appendix and terms outside the plan come first.
  function reachedCards(plan) {
    const done = completedMap(plan.id);
    const cur = currentCycle(plan);
    const appendix = new Set(plan.cycles.filter((c) => c.appendix).map((c) => c.id));
    return (card) => !card.where || appendix.has(card.where) || Boolean(done[card.where]) || (cur && cur.id === card.where);
  }

  function speak(text) {
    const synth = window.speechSynthesis;
    if (!synth || !window.SpeechSynthesisUtterance) return;
    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = synth.getVoices();
    const voice = voices.find((v) => /^en[-_]US/i.test(v.lang)) || voices.find((v) => /^en/i.test(v.lang));
    if (voice) utterance.voice = voice;
    utterance.lang = voice ? voice.lang : "en-US";
    utterance.rate = 0.9;
    synth.speak(utterance);
  }

  function openDeck(plan, opener) {
    if (closeDeck) closeDeck(false);
    const canSpeak = Boolean(window.speechSynthesis && window.SpeechSynthesisUtterance);
    const allCards = window.StudyCards.glossaryCards(plan);
    const byTerm = new Map(allCards.map((c) => [c.term, c]));
    let changed = false;
    let lastBatch = new Set();
    const overlay = document.createElement("div");
    overlay.className = "deck-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "术语卡");
    overlay.innerHTML =
      '<button type="button" class="deck-shuffle">🔄 换一批</button>' +
      '<button type="button" class="deck-close" aria-label="关闭术语卡">×</button>' +
      '<p class="deck-hint">看正面的中文术语（或缩写），说出英文，再点卡片翻面核对' +
      (canSpeak ? "，点 🔊 听发音" : "") + "。记不住就点背面的“💡 怎么记”看词根联想，这个词会记成难词，之后多抽到。" +
      "已经会的点右上角“✓ 会了”，以后不再出现。点右上角“换一批”换 10 张新卡。</p>" +
      '<p class="deck-empty" hidden>所有卡片都标记成会了。到 A5 术语表，点术语旁边的“✓ 会了”可以恢复。</p>' +
      '<div class="deck-grid"></div>' +
      '<div class="memo-layer" hidden><div class="memo-panel" role="dialog" aria-modal="true" aria-label="怎么记"></div></div>';

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.body.appendChild(overlay);

    const memoLayer = overlay.querySelector(".memo-layer");
    const memoPanel = overlay.querySelector(".memo-panel");
    let memoOpener = null;
    const closeMemo = () => {
      memoLayer.hidden = true;
      memoPanel.innerHTML = "";
      if (memoOpener && memoOpener.isConnected) memoOpener.focus();
      memoOpener = null;
    };
    memoLayer.addEventListener("click", (e) => {
      if (e.target === memoLayer) closeMemo();
    });

    const onKey = (e) => {
      if (e.key !== "Escape") return;
      if (!memoLayer.hidden) closeMemo();
      else closeDeck();
    };
    // Re-render the page underneath when marks changed, so the glossary shows them.
    closeDeck = (rerender = true) => {
      document.removeEventListener("keydown", onKey);
      if (canSpeak) window.speechSynthesis.cancel();
      overlay.remove();
      document.body.style.overflow = prevOverflow;
      closeDeck = null;
      if (rerender && changed) render();
      else if (opener && opener.isConnected) opener.focus();
    };
    document.addEventListener("keydown", onKey);
    overlay.querySelector(".deck-close").addEventListener("click", () => closeDeck());
    overlay.querySelector(".deck-shuffle").addEventListener("click", () => deal());

    const markHard = (term, on) => {
      setHard(plan.id, term, on);
      changed = true;
      overlay.querySelectorAll(".flashcard").forEach((el) => {
        if (el.dataset.term === term) el.classList.toggle("is-hard", on);
      });
    };

    const MEMO_PARTS = [["pron", "读音"], ["root", "词根"], ["hook", "联想"], ["daily", "日常英语"], ["link", "和所学的联系"]];
    function openMemo(term, from) {
      const c = byTerm.get(term);
      const memo = MNEMONICS[term];
      if (!c || !memo) return;
      memoOpener = from;
      memoPanel.innerHTML =
        '<button type="button" class="memo-close" aria-label="关闭">×</button>' +
        '<div class="memo-head"><span class="memo-term">' + esc(c.back) + "</span>" +
        '<span class="memo-zh">' + esc(c.front) + "</span>" +
        (canSpeak ? '<button type="button" class="face-say" data-say="' + esc(c.say) + '" aria-label="朗读 ' + esc(c.say) + '">🔊</button>' : "") +
        "</div>" +
        '<dl class="memo-body">' +
        "<dt>意思</dt><dd>" + fmt(c.def) + "</dd>" +
        MEMO_PARTS.filter(([key]) => memo[key]).map(([key, label]) =>
          "<dt>" + label + "</dt><dd>" + fmt(memo[key]) + "</dd>").join("") +
        "</dl>" +
        '<div class="memo-foot"><span>已记成难词，之后会多抽到。</span>' +
        '<button type="button" class="memo-unhard">不算难词</button></div>';
      memoPanel.querySelector(".memo-close").addEventListener("click", closeMemo);
      const say = memoPanel.querySelector(".face-say");
      if (say) say.addEventListener("click", () => speak(say.dataset.say));
      const unhard = memoPanel.querySelector(".memo-unhard");
      unhard.addEventListener("click", () => {
        const nowHard = !Boolean(hardMap(plan.id)[term]);
        markHard(term, nowHard);
        unhard.previousElementSibling.textContent = nowHard ? "已记成难词，之后会多抽到。" : "已取消难词。";
        unhard.textContent = nowHard ? "不算难词" : "还是记成难词";
      });
      memoLayer.hidden = false;
      memoPanel.querySelector(".memo-close").focus();
    }

    const cardHtml = (c, i, hard) => {
      const target = c.where ? plan.cycles.find((x) => x.id === c.where) : null;
      const where = target ? code(target) + " · " + target.title : "计划外";
      return (
        '<div class="flashcard' + (hard ? " is-hard" : "") + '" role="button" tabindex="0" aria-pressed="false" data-term="' + esc(c.term) + '" style="--i:' + i + '">' +
        '<span class="flashcard-inner">' +
        '<span class="face face-front"><span class="face-tag">' + esc(c.group) + '<span class="hard-tag"> · 难词</span></span>' +
        '<span class="face-prompt">' + esc(c.front) + "</span>" +
        '<span class="face-ask">' + (c.kind === "abbr" ? "英文全称是？" : "英文怎么说？") + "</span></span>" +
        '<span class="face face-back">' +
        '<span class="face-term">' + esc(c.back) + "</span>" +
        '<span class="face-sub">' + esc(c.front) +
        (canSpeak ? '<button type="button" class="face-say" data-say="' + esc(c.say) + '" aria-label="朗读 ' + esc(c.say) + '">🔊</button>' : "") +
        "</span>" +
        (MNEMONICS[c.term] ? '<button type="button" class="face-memo">💡 怎么记</button>' : "") +
        '<span class="face-def">' + esc(c.def) + "</span>" +
        '<span class="face-where">' + esc(where) + "</span></span>" +
        "</span>" +
        '<span class="card-known-note">以后不再出现</span>' +
        '<button type="button" class="card-known" aria-pressed="false" title="已经会了，以后不再出现">✓ 会了</button>' +
        "</div>"
      );
    };

    const flip = (el) => {
      const flipped = el.classList.toggle("flipped");
      el.setAttribute("aria-pressed", String(flipped));
    };

    // Deals DECK_SIZE cards that are not marked known: up to HARD_PER_DEAL hard words, avoiding the
    // previous batch when enough cards remain.
    function deal() {
      const known = knownMap(plan.id);
      const hard = hardMap(plan.id);
      const pool = allCards.filter((c) => !known[c.term]);
      const cards = window.StudyCards.deal(pool, DECK_SIZE, {
        avoid: (c) => lastBatch.has(c.term),
        hard: (c) => Boolean(hard[c.term]),
        maxHard: HARD_PER_DEAL,
        preferred: reachedCards(plan),
      });
      lastBatch = new Set(cards.map((c) => c.term));
      if (canSpeak) window.speechSynthesis.cancel();

      const gridEl = overlay.querySelector(".deck-grid");
      overlay.querySelector(".deck-empty").hidden = cards.length > 0;
      overlay.querySelector(".deck-shuffle").hidden = pool.length <= cards.length;
      overlay.classList.remove("dealt");
      gridEl.innerHTML = cards.map((c, i) => cardHtml(c, i, Boolean(hard[c.term]))).join("");

      const els = Array.from(gridEl.querySelectorAll(".flashcard"));
      els.forEach((el) => {
        el.addEventListener("click", () => flip(el));
        el.addEventListener("keydown", (e) => {
          if (e.target !== el || (e.key !== "Enter" && e.key !== " ")) return;
          e.preventDefault();
          flip(el);
        });
      });
      gridEl.querySelectorAll(".face-memo").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const term = btn.closest(".flashcard").dataset.term;
          markHard(term, true);
          openMemo(term, btn);
        });
      });
      gridEl.querySelectorAll(".face-say").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          speak(btn.dataset.say);
        });
      });
      gridEl.querySelectorAll(".card-known").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const card = btn.closest(".flashcard");
          const nowKnown = !card.classList.contains("is-known");
          setKnown(plan.id, card.dataset.term, nowKnown);
          changed = true;
          card.classList.toggle("is-known", nowKnown);
          btn.setAttribute("aria-pressed", String(nowKnown));
          btn.textContent = nowKnown ? "↩ 撤销" : "✓ 会了";
          btn.title = nowKnown ? "撤销，让这张卡继续出现" : "已经会了，以后不再出现";
        });
      });

      // Every card starts stacked in the middle, then spreads to its place in the grid.
      const grid = gridEl.getBoundingClientRect();
      const cx = grid.left + grid.width / 2;
      const cy = grid.top + grid.height / 2;
      els.forEach((el, i) => {
        const r = el.getBoundingClientRect();
        const dx = cx - (r.left + r.width / 2);
        const dy = cy - (r.top + r.height / 2);
        el.style.transform = "translate(" + dx + "px, " + dy + "px) rotate(" + (i % 2 ? 6 : -6) * Math.random() + "deg) scale(0.85)";
        el.style.opacity = "0";
      });
      overlay.getBoundingClientRect();
      requestAnimationFrame(() => {
        overlay.classList.add("dealt");
        els.forEach((el) => {
          el.style.transform = "";
          el.style.opacity = "";
        });
      });
    }

    deal();
    overlay.querySelector(".deck-close").focus();
  }

  // ---------------------------------------------------------------- router

  function parseRoute() {
    const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean).map(decodeURIComponent);
    if (parts[0] === "plan" && parts[1]) {
      return { name: parts[2] ? "cycle" : "plan", planId: parts[1], cycleId: parts[2] };
    }
    return { name: parts.length ? "notfound" : "home" };
  }

  function render() {
    if (closeDeck) closeDeck(false);
    const route = parseRoute();
    if (route.name === "home") return renderHome();
    if (route.name === "notfound") return renderNotFound();
    const plan = PLANS.find((p) => p.id === route.planId);
    if (!plan) return renderNotFound();
    if (route.name === "plan") {
      const main = mainCycles(plan);
      const target = currentCycle(plan) || main[main.length - 1] || plan.cycles[0];
      location.replace(cycleHref(plan, target));
      return;
    }
    const cycle = plan.cycles.find((c) => c.id === route.cycleId);
    if (!cycle) return renderNotFound();
    renderCycle(plan, cycle);
  }

  window.addEventListener("hashchange", render);
  render();
  syncWithServer().then(function (changed) {
    if (changed) render();
  });
})();
