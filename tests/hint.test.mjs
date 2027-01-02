import { test } from "node:test";
import assert from "node:assert/strict";
import { alternatives, hintTypes } from "../src/hint.mjs";
import { Chess } from "chess.js";

const moves = new Chess().moves({ verbose: true });
test("Hint uses two distinct types in either order and includes the 30 cp boundary", () => {
  const lines = [
    { move: "b1c3", cp: -150 },
    { move: "g1f3", cp: -151 },
    { move: "e2e4", cp: -180 },
  ];
  assert.deepEqual(hintTypes(moves, lines, () => 1), ["n", "p"]);
  assert.deepEqual(hintTypes(moves, lines, () => 0), ["p", "n"]);
  lines[2].cp = -181;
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
test("After 12.Qc1 Bb7 only a pawn qualifies at depth 18", () => {
  const board = new Chess("r1b1qr2/p1pn1pbk/1p1p1npp/4p3/4P3/2PPBN1P/PP2BPP1/RNQ2RK1 b - - 1 12");
  const choices = alternatives([
    { move: "d6d5", cp: 132 }, { move: "f6g8", cp: 60 }, { move: "c8b7", cp: 55 },
  ], "c8b7");
  assert.deepEqual(hintTypes(board.moves({ verbose: true }), choices), ["p"]);
});
test("Require 20 cp improvement even when close to the best move", () => {
  const lines = [
    { move: "e2e4", cp: -10 }, { move: "b1c3", cp: -20 },
    { move: "g1f3", cp: -21 }, { move: "d2d4", cp: -40 },
  ];
  const choices = alternatives(lines, "d2d4");
  assert.deepEqual(choices, lines.slice(0, 2));
  assert.deepEqual(hintTypes(moves, choices, () => 1), ["p", "n"]);
  assert.deepEqual(alternatives(lines, "e2e4"), []);
  assert.throws(() => alternatives(lines, "a2a4"));
});
test("Compare forced mates and exclude the exact promotion", () => {
  const lines = [{ move: "a7a8q", mate: 2 }, { move: "a7a8r", mate: 3 },
    { move: "a7a8b", cp: 0 }, { move: "a7a8n", mate: -3 }, { move: "e1f1", mate: -2 }];
  for (const [i, line] of lines.entries())
    assert.deepEqual(alternatives(lines, line.move), lines.slice(0, i));
});
