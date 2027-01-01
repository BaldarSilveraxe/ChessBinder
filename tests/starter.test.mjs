import test from "node:test";
import assert from "node:assert/strict";
import { previewDelay, starter } from "../src/markdown/starter.mjs";
import { Chess } from "chess.js";
import { EXAMPLE } from "../src/constants.mjs";
import { parsePGN } from "../src/pgn-parser.mjs";
import { lastFrom } from "../src/game-tree.mjs";
test("Preview waits longer for large manuscripts", () => {
  assert.deepEqual(
    [0, 4999, 5000, 19999, 20000, 49999, 50000, 150000].map(previewDelay),
    [250, 250, 500, 500, 800, 800, 1200, 1200],
  );
});
test("London lesson positions match the sample PGN", () => {
  const fens = Array.from(starter.matchAll(/^fen: (.*)$/gm), (m) =>
    new Chess(m[1]).fen(),
  );
  const { root } = parsePGN(EXAMPLE);
  assert.deepEqual(fens, [
    root.children[0].children[0].children[0].fen,
    lastFrom(root).fen,
  ]);
});
