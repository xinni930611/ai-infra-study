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
const plans = context.window.STUDY_PLANS;
const { StudyCards } = context.window;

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
            assert.ok(item.cue === undefined || (typeof item.cue === "string" && item.cue), `${label}: ${item.term} cue`);
            assert.ok(!terms.has(item.term), `${label}: duplicate term ${item.term}`);
            terms.add(item.term);
            if (item.where !== undefined) {
              assert.ok(allCycleIds.has(item.where), `${label}: ${item.term} points to unknown cycle ${item.where}`);
            }
          }
        }
      } else if (cycle.ready) {
        assert.ok(cycle.materials.length > 0, label);
        assert.ok(cycle.practice.steps.length > 0, label);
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
  assert.equal(plan.cycles.filter((cycle) => cycle.ready && !cycle.appendix).length, 6);
  assert.equal(Object.values(plan.algorithms).flat().length, 69);
});

test("recall cards never show the term they ask for", () => {
  const plan = plans.find((item) => item.id === "ai-infra-inference");
  const cards = StudyCards.glossaryCards(plan);
  const glossaryTerms = plan.cycles.filter((c) => c.glossary).flatMap((c) => c.glossary.flatMap((g) => g.terms));
  assert.equal(cards.length, glossaryTerms.length);
  const generic = new Set(["token", "query", "key", "value", "attention", "cache", "model", "and", "the", "for", "with", "from", "per", "via"]);
  for (const card of cards) {
    assert.ok(card.front && card.back, card.term);
    const words = (card.back.match(/[A-Za-z][A-Za-z0-9]{2,}/g) || []).filter((w) => !generic.has(w.toLowerCase()));
    for (const w of words) {
      assert.doesNotMatch(card.front, new RegExp(`(?<![A-Za-z0-9])${w}`, "i"), `${card.term} shows "${w}"`);
    }
    for (const piece of card.back.split(/[（）()：:，,、/]|与| 和 /).map((s) => s.trim())) {
      if (/[\u4e00-\u9fff]/.test(piece) && !/[A-Za-z]/.test(piece)) {
        assert.ok(!card.front.includes(piece), `${card.term} shows "${piece}"`);
      }
    }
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
