import { test } from "node:test";
import assert from "node:assert/strict";
import { alternatives, hintTypes } from "../src/hint.mjs";
import { Chess } from "chess.js";

const moves = new Chess().moves({ verbose: true });
test("Hint uses two distinct types in either order and excludes exactly half a pawn", () => {
  const lines = [
    { move: "b1c3", cp: -150 },
    { move: "g1f3", cp: -151 },
    { move: "e2e4", cp: -199 },
  ];
  assert.deepEqual(hintTypes(moves, lines, () => 1), ["n", "p"]);
  assert.deepEqual(hintTypes(moves, lines, () => 0), ["p", "n"]);
  lines[2].cp = -200;
  assert.deepEqual(hintTypes(moves, lines), ["n"]);
});
test("Hint compares mate distances separately from ordinary scores", () => {
  for (const mate of [3, -3]) {
    const first = { move: "d2d4", mate };
    const second = { move: "g1f3", mate };
    assert.deepEqual(hintTypes(moves, [first, second], () => 1), ["p", "n"]);
    assert.deepEqual(hintTypes(moves, [first, { ...second, mate: mate - 1 }]), ["p"]);
    assert.deepEqual(hintTypes(moves, [first, { move: "g1f3", cp: 500 }]), ["p"]);
    assert.deepEqual(hintTypes(moves, [{ move: "g1f3", cp: -500 }, first]), ["n"]);
  }
});
test("Promotion and castling show the original moving piece", () => {
  const board = new Chess("4k3/P7/8/8/8/8/8/4K2R w K - 0 1");
  const lines = [{ move: "a7a8q", cp: 90 }, { move: "e1g1", cp: 80 }];
  assert.deepEqual(hintTypes(board.moves({ verbose: true }), lines, () => 1), ["p", "k"]);
});
test("Retry excludes only the played move and compares against the best remaining line", () => {
  const lines = [
    { move: "e2e4", cp: 90 }, { move: "d2d4", cp: 30 }, { move: "b1c3", cp: 25 },
  ];
  const choices = alternatives(lines, { from: "e2", to: "e4" });
  assert.deepEqual(hintTypes(moves, choices, () => 1), ["p", "n"]);
  assert.deepEqual(alternatives([{ move: "a7a8q" }, { move: "a7a8r" }],
    { from: "a7", to: "a8", promotion: "q" }), [{ move: "a7a8r" }]);
});
