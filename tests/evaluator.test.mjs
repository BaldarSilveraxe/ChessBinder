import { test } from "node:test";
import assert from "node:assert/strict";
import { evaluator } from "../src/evaluator.mjs";
import { ScoreTimeout } from "../src/engine.mjs";
const root = { fen: "root" },
  a = { fen: "a", parent: root },
  b = { fen: "b", parent: a },
  c = { fen: "c", parent: b };
test("Skip a timed-out position and both dependent comparisons, restart and keep completed scores", async () => {
  let starts = 0,
    stops = 0;
  const calls = [];
  const engine = evaluator(new WeakMap(), () => ({
    async start() {
      starts++;
    },
    async score(fen, depth) {
      calls.push([fen, depth]);
      if (fen === "a") throw new ScoreTimeout();
      return { cp: 40 };
    },
    stop() {
      stops++;
    },
  }));
  assert.equal(await engine.evaluate(a), undefined);
  assert.equal(await engine.evaluate(b), undefined);
  assert.equal(await engine.score(a), null);
  assert.equal((await engine.evaluate(c)).cp, 80);
  assert.deepEqual(await engine.score(root), { cp: 40 });
  assert.deepEqual(calls, [
    ["root", 12],
    ["a", 12],
    ["b", 12],
    ["c", 12],
    ["b", 15],
    ["c", 15],
  ]);
  assert.equal(starts, 2);
  assert.equal(stops, 1);
  engine.stop();
  assert.equal(stops, 2);
});
test("Failed confirmation never promotes a preliminary diamond", async () => {
  const engine = evaluator(new WeakMap(), () => ({
    start() {},
    stop() {},
    score(fen, depth) {
      if (depth === 15) throw new ScoreTimeout();
      return { cp: 25 };
    },
  }));
  assert.equal(await engine.evaluate(a), undefined);
  engine.stop();
});
test("Stop discards late results, startup failures remain fatal", async () => {
  let finish;
  const started = Promise.withResolvers();
  const cache = new WeakMap();
  const engine = evaluator(cache, () => ({
    start() {},
    stop() {},
    score() {
      return new Promise((resolve) => {
        finish = resolve;
        started.resolve();
      });
    },
  }));
  const pending = engine.score(a);
  await started.promise;
  engine.stop();
  finish({ cp: 10 });
  await assert.rejects(pending, /stopped/);
  assert(!cache.has(a));
  const failed = evaluator(cache, () => ({
    start() {
      throw new Error("startup");
    },
    stop() {},
  }));
  await assert.rejects(failed.score(a), /startup/);
  failed.stop();
});
