import { test } from "node:test";
import assert from "node:assert/strict";
import { parsePGN } from "../src/pgn-parser.mjs";
import { publishMoves, markdown } from "../src/chessmarkdown.mjs";
import { annotatedPGN } from "../src/pgn-serializer.mjs";
import { movesFence } from "../src/shared/renderer.mjs";

test("publishing separates openings and prose while preserving PGN", () => {
  const { root, tags } = parsePGN("1. e4 {My plan} e5 2. Nf3 Nc6 *");
  const pgn = annotatedPGN(root, tags);
  const moves = publishMoves(root, tags, { exportOpenings: true });
  assert.ok(
    moves.startsWith(
      "1. e4\n{[B00] — King's Pawn Game}\n{My plan}\n1... e5\n{[C20] — King's Pawn Game}",
    ),
  );
  assert.ok(markdown(root, tags, { exportOpenings: true }).includes(moves));
  assert.equal(
    publishMoves(root, tags, {}),
    "1. e4\n{My plan}\n1... e5\n2. Nf3 Nc6 *",
  );
  assert.equal(annotatedPGN(root, tags), pgn);
});
test("variation sources preserve nested lines, NAGs and mainline numbering", () => {
  const { root, tags } = parsePGN(
    "1. d4 $1 (1. e4 e5 (1... c5 {Sicilian}) 2. Nf3) d5 *",
  );
  assert.equal(
    publishMoves(root, tags, {}),
    "1. d4 $1\n(1. e4 e5\n(1... c5\n{Sicilian})\n2. Nf3)\n1... d5 *",
  );
});
test("legacy notation has independent, safe rows at the correct depth", () => {
  const html = movesFence(
    "1. e4 {B00 — King's Pawn Game} {Idea (one) <br>} (1. d4 [1... Nf6] d5) 1... e5",
  );
  assert.equal((html.match(/<div /g) || []).length, 7);
  assert.match(html, /move-opening">\[B00\] — King/);
  assert.match(html, /Idea \(one\) &lt;br&gt;/);
  assert.equal((html.match(/--depth:1/g) || []).length, 2);
  assert.equal((html.match(/--depth:2/g) || []).length, 1);
  assert.match(
    movesFence("{[B00]-King's Pawn Game}"),
    /move-opening">\[B00\] — King/,
  );
});
