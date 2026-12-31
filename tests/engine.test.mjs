import test from "node:test";
import assert from "node:assert/strict";
import {
  assessment,
  borderline,
  meets,
  reviewNodes,
  thresholds,
} from "../src/engine.mjs";
import { parsePGN } from "../src/pgn-parser.mjs";

test("mover-relative centipawn loss uses inclusive thresholds for either side", () => {
  // Stockfish scores are always relative to the player to move.
  for (const [before, after] of [
    [80, -30],
    [-20, 70],
  ]) {
    const result = assessment({ cp: before }, { cp: after });
    assert.deepEqual(result, { cp: 50, reason: "Inaccuracy" });
    assert.ok(meets(result, 50));
    assert.ok(!meets(result, 75));
  }
  assert.equal(assessment({ cp: 30 }, { cp: -80 }), null);
  for (const threshold of thresholds) {
    const score = (n) => assessment({ cp: 0 }, { cp: n });
    assert.equal(meets(score(threshold - 1), threshold), false);
    assert.equal(meets(score(threshold), threshold), true);
    assert.ok(borderline(score(threshold + 2)));
  }
  assert.equal(assessment({ cp: 30 }, { cp: 70 }).reason, "Mistake");
  assert.equal(assessment({ cp: 150 }, { cp: 50 }).reason, "Blunder");
  assert.equal(assessment({ cp: 10 }, { cp: 20 }).reason, "Small loss");
});
test("mate transitions never turn into artificial pawn scores", () => {
  assert.equal(assessment({ cp: 0 }, { mate: 1 }).reason, "Allows forced mate");
  assert.equal(
    assessment({ mate: 3 }, { cp: 110 }).reason,
    "Missed forced mate",
  );
  assert.equal(assessment({ mate: 2 }, { mate: -5 }), null);
  assert.equal(assessment({ mate: -2 }, { mate: 1 }), null);
  assert.equal(assessment({ mate: 1 }, { mate: 0 }), null);
});
test("scope follows mainline, nested variations, and their own parents", () => {
  const { root } = parsePGN("1. e4 (1. d4 d5 (1... Nf6 2. c4) 2. Bf4) e5 *");
  const d4 = root.children[1],
    nf6 = d4.children[1];
  const moves = (n, scope) =>
    reviewNodes(root, n, scope).map((x) => x.move.san);
  assert.deepEqual(moves(nf6, "main"), ["e4", "e5"]);
  assert.deepEqual(moves(root, "variation"), []);
  assert.deepEqual(moves(d4, "variation"), ["d4", "d5", "Bf4"]);
  assert.deepEqual(moves(nf6.children[0], "variation"), ["Nf6", "c4"]);
  assert.equal(moves(root, "all").length, 7);
  assert.equal(nf6.parent, d4);
});
