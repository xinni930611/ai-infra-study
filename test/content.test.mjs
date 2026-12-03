import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import { Script, runInNewContext } from "node:vm";

const root = fileURLToPath(new URL("../", import.meta.url));
const context = { window: {} };
const source = readFileSync(join(root, "data", "plans.js"), "utf8");
runInNewContext(source, context);
runInNewContext(readFileSync(join(root, "assets", "cards.js"), "utf8"), context);
runInNewContext(readFileSync(join(root, "data", "mnemonics.js"), "utf8"), context);
const plans = context.window.STUDY_PLANS;
const { StudyCards, STUDY_MNEMONICS: mnemonics } = context.window;

test("browser scripts parse and content has no machine-specific dependencies", () => {
  new Script(readFileSync(join(root, "assets", "app.js"), "utf8"));
  assert.ok(Array.isArray(plans) && plans.length > 0);
  assert.doesNotMatch(source, /(?:[A-Z]:\\|file:\/\/|\.copilot[\\/])/i);
});

test("plans have unique cycles, material-level questions and valid algorithm sets", () => {
  const planIds = new Set();
  for (const plan of plans) {
    assert.ok(!planIds.has(plan.id), `Duplicate plan: ${plan.id}`);
    planIds.add(plan.id);
    const phaseIds = new Set(plan.phases.map((phase) => phase.id));
    assert.equal(phaseIds.size, plan.phases.length);
    const cycleIds = new Set();
    const allCycleIds = new Set(plan.cycles.map((cycle) => cycle.id));
    const slugs = new Set();
    let seenAppendix = false;
    for (const cycle of plan.cycles) {
      const label = `${plan.id}/${cycle.id}`;
      assert.ok(!cycleIds.has(cycle.id), label);
      cycleIds.add(cycle.id);
      assert.ok(phaseIds.has(cycle.phase), label);
      assert.ok(cycle.title && cycle.goal, label);
      assert.equal(cycle.selfTest, undefined, `${label}: self-tests belong to materials`);
      if (cycle.appendix) seenAppendix = true;
      else assert.ok(!seenAppendix, `${label}: appendix cycles must come last`);
      if (cycle.glossary) {
        assert.ok(cycle.appendix, `${label}: glossaries live in the appendix`);
        const terms = new Set();
        for (const group of cycle.glossary) {
          assert.ok(group.title && group.terms.length > 0, label);
          for (const item of group.terms) {
            assert.ok(item.term && item.def, `${label}: ${item.term}`);
            for (const field of ["zh", "en", "abbr"]) {
              assert.ok(item[field] === undefined || (typeof item[field] === "string" && item[field]), `${label}: ${item.term} ${field}`);
            }
            assert.ok(!terms.has(item.term), `${label}: duplicate term ${item.term}`);
            terms.add(item.term);
            if (item.where !== undefined) {
              assert.ok(allCycleIds.has(item.where), `${label}: ${item.term} points to unknown cycle ${item.where}`);
            }
          }
        }
      } else if (cycle.ready) {
        assert.ok(cycle.materials.length > 0, label);
        assert.ok(cycle.practice === undefined || (cycle.appendix && cycle.practice.steps.length > 0), `${label}: only appendix exercises have a practice section`);
        for (const material of cycle.materials) {
          assert.ok(material.title && material.source && material.scope && material.why, label);
          assert.ok(material.minutes > 0, label);
          assert.equal(new URL(material.url).protocol, "https:", label);
          assert.ok(material.selfTest.length > 0, label);
          for (const question of material.selfTest) {
            assert.ok(question.q && question.a, label);
          }
        }
      } else {
        assert.ok(cycle.outline.length > 0, label);
      }
      const algorithms = plan.algorithms[cycle.id];
      if (cycle.appendix) {
        assert.equal(algorithms, undefined, `${label}: appendix cycles have no algorithm problems`);
        continue;
      }
      assert.equal(algorithms.length, 3, label);
      for (const problem of algorithms) {
        assert.match(problem.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
        assert.ok(!slugs.has(problem.slug), problem.slug);
        slugs.add(problem.slug);
        assert.ok(["Medium", "Hard"].includes(problem.difficulty), problem.slug);
        assert.ok(problem.title && problem.pattern && problem.hint, problem.slug);
      }
      if (cycle.coding) {
        assert.match(cycle.coding.folder, /^problems\/[a-z0-9-]+$/);
        const folder = join(root, ...cycle.coding.folder.split("/"));
        for (const name of ["README.md", "solution.py", "run_tests.py"]) {
          assert.ok(existsSync(join(folder, name)), `${label}: ${name}`);
        }
      }
    }
    for (const id of Object.keys(plan.algorithms)) {
      assert.ok(cycleIds.has(id), `Orphan algorithm cycle: ${id}`);
    }
  }
});

test("the existing curriculum is included in order", () => {
  const plan = plans.find((item) => item.id === "ai-infra-inference");
  const main = ["p1", "p2", "p3", ...Array.from({ length: 20 }, (_, i) => `c${i + 1}`)];
  assert.deepEqual(Array.from(plan.cycles, (cycle) => cycle.id), [...main, "a1", "a2", "a3", "a4", "a5"]);
  assert.deepEqual(Array.from(plan.cycles.filter((cycle) => cycle.appendix), (cycle) => cycle.id), ["a1", "a2", "a3", "a4", "a5"]);
  assert.equal(plan.cycles.filter((cycle) => cycle.ready && !cycle.appendix).length, 12);
  assert.equal(Object.values(plan.algorithms).flat().length, 69);
});

test("vocabulary cards ask for the English name of every Chinese term", () => {
  const plan = plans.find((item) => item.id === "ai-infra-inference");
  const cards = StudyCards.glossaryCards(plan);
  const byTerm = new Map(cards.map((card) => [card.term, card]));
  const cjk = /[\u3400-\u9fff]/;
  const glossaryTerms = plan.cycles.filter((c) => c.glossary).flatMap((c) => c.glossary.flatMap((g) => g.terms));
  for (const t of glossaryTerms) {
    if (cjk.test(t.term.replace(/与|、/g, ""))) assert.ok(byTerm.has(t.term), `${t.term} has no card`);
  }
  for (const card of cards) {
    assert.ok(card.front && card.back && card.say && card.def, card.term);
    assert.ok(!cjk.test(card.back) && /[A-Za-z]/.test(card.back), `${card.term}: back must be English`);
    assert.equal(cjk.test(card.front), card.kind === "name", `${card.term}: front`);
    assert.ok(!card.front.toLowerCase().includes(card.back.toLowerCase()), `${card.term} shows its answer`);
  }
  const answer = (term) => byTerm.get(term) && [byTerm.get(term).front, byTerm.get(term).back];
  assert.deepEqual(answer("残差连接（residual connection）"), ["残差连接", "residual connection"]);
  assert.deepEqual(answer("偏导数（partial derivative）"), ["偏导数", "partial derivative"]);
  assert.deepEqual(answer("MLP（multilayer perceptron，多层感知机）"), ["多层感知机", "multilayer perceptron (MLP)"]);
  assert.deepEqual(answer("P50 与 P99（percentile，分位数）"), ["分位数", "percentile (P50 / P99)"]);
  assert.deepEqual(answer("LSTM（long short-term memory）"), ["LSTM", "long short-term memory"]);
  assert.equal(byTerm.get("TTFT（time to first token，首 token 延迟）").say, "time to first token");
  for (const englishOnly of ["token", "softmax", "vLLM", "FP8、INT8、INT4", "view 与 reshape（stride、contiguous）"]) {
    assert.ok(!byTerm.has(englishOnly), `${englishOnly} should give no card`);
  }
});

test("a deck draws distinct cards and prefers reached cycles", () => {
  const cards = Array.from({ length: 30 }, (_, i) => ({ term: `t${i}`, where: i < 12 ? "p1" : "c9" }));
  let seed = 1;
  const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const deck = StudyCards.pick(cards, 10, (c) => c.where === "p1", random);
  assert.equal(new Set(deck.map((c) => c.term)).size, 10);
  assert.ok(deck.every((c) => c.where === "p1"));
  const small = StudyCards.pick(cards, 10, (c) => c.term === "t20", random);
  assert.equal(small[0].term, "t20");
  assert.equal(small.length, 10);
});

test("a batch includes hard words, avoids the previous batch and fills up when short", () => {
  const cards = Array.from({ length: 40 }, (_, i) => ({ term: `t${i}` }));
  let seed = 7;
  const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const hard = (c) => ["t1", "t2", "t3", "t4", "t5"].includes(c.term);
  const batch = StudyCards.deal(cards, 10, { hard, maxHard: 3, random });
  assert.equal(new Set(batch.map((c) => c.term)).size, 10);
  assert.equal(batch.filter(hard).length, 3);
  const previous = new Set(batch.map((c) => c.term));
  const next = StudyCards.deal(cards, 10, { hard, maxHard: 3, avoid: (c) => previous.has(c.term), random });
  assert.ok(next.every((c) => !previous.has(c.term)));
  assert.equal(next.filter(hard).length, 2);
  const mostlyHard = StudyCards.deal(cards.slice(0, 12), 10, { hard: (c) => c.term !== "t0", maxHard: 3, random });
  assert.equal(mostlyHard.length, 10);
});

test("every vocabulary card has a memory hint and every hint belongs to a card", () => {
  const plan = plans.find((item) => item.id === "ai-infra-inference");
  const terms = new Set(StudyCards.glossaryCards(plan).map((card) => card.term));
  for (const term of terms) {
    const memo = mnemonics[term];
    assert.ok(memo, `${term} has no memory hint`);
    for (const field of ["pron", "root", "hook"]) assert.ok(typeof memo[field] === "string" && memo[field].trim(), `${term}: ${field}`);
    for (const [field, text] of Object.entries(memo)) {
      assert.ok(["pron", "root", "hook", "daily", "link"].includes(field), `${term}: unknown field ${field}`);
      assert.ok(typeof text === "string" && text.trim(), `${term}: ${field}`);
    }
  }
  for (const term of Object.keys(mnemonics)) assert.ok(terms.has(term), `hint for unknown card ${term}`);
});
