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
  assert.equal(await engine.evaluate(a, "quick"), undefined);
  assert.equal(await engine.evaluate(b, "quick"), undefined);
  assert.equal(await engine.score(a), null);
  assert.equal((await engine.evaluate(c, "quick")).cp, 80);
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
  assert.equal(await engine.evaluate(a, "quick"), undefined);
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

test("14.g5 against TheShreshti crosses the threshold at Standard depth", async () => {
  const move = {
    parent: {
      fen: "r2qr1k1/1pp3p1/p1nbppNp/3p4/3PnBPP/2PQPN2/PP3P2/R3K2R w KQ - 2 14",
    },
    fen: "r2qr1k1/1pp3p1/p1nbppNp/3p2P1/3PnB1P/2PQPN2/PP3P2/R3K2R b KQ - 0 14",
  };
  // Recorded mover-relative scores from sequential game reviews.
  const scores = { 12: [41, -34], 18: [42, 61], 20: [54, 64] };
  const calls = [];
  const engine = evaluator(new WeakMap(), () => ({
    start() {},
    stop() {},
    score(fen, depth) {
      calls.push(depth);
      return { cp: scores[depth][fen === move.fen ? 1 : 0] };
    },
  }));
  assert.equal(await engine.evaluate(move, "quick"), null);
  assert.equal((await engine.evaluate(move)).cp, 118);
  assert.equal(await engine.evaluate(move, "standard", 150), null);
  assert.equal((await engine.evaluate(move, "standard", 100)).cp, 118);
  assert.deepEqual(calls, [12, 12, 18, 18, 20, 20]);
  engine.stop();
});

test("Deep rechecks the inclusive 20 cp margin, large losses and mates", async () => {
  for (const initial of [{ cp: 54 }, { cp: 55 }, { cp: 500 }, { mate: 3 }]) {
    const calls = [];
    const engine = evaluator(new WeakMap(), () => ({
      start() {},
      stop() {},
      score(fen, depth) {
        calls.push(depth);
        return fen === "a" && depth === 20 ? initial : { cp: 0 };
      },
    }));
    assert.equal(await engine.evaluate(a, "deep", 75), null);
    assert.deepEqual(calls, initial.cp === 54 ? [20, 20] : [20, 20, 22, 22]);
    engine.stop();
  }
});

test("Only the confirmation choice suppresses a diamond, including the promotion piece", async () => {
  const engine = evaluator(new WeakMap(), () => ({
    start() {},
    stop() {},
    score(fen, depth) {
      return fen === "root"
        ? { cp: 100, bestMove: depth === 18 ? "a7a8q" : "a7a8n" }
        : { cp: -20 };
    },
  }));
  const promote = (promotion) => ({
    ...a,
    move: { from: "a7", to: "a8", promotion },
  });
  assert.equal((await engine.evaluate(promote("q"))).cp, 80);
  assert.equal(await engine.evaluate(promote("n")), null);
  engine.stop();
});
