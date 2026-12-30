import test from "node:test";
import assert from "node:assert/strict";
import { parsePGN } from "../src/pgn-parser.mjs";
import { annotatedPGN } from "../src/pgn-serializer.mjs";
import { markdown } from "../src/chessmarkdown.mjs";
import { collectionPGN, projectData } from "../src/project.mjs";
import { DEFAULT_OPTIONS } from "../src/constants.mjs";
import { openingNote } from "../src/openings.mjs";

function last(pgn) {
  let n = parsePGN(pgn).root;
  while (n.children.length) n = n.children[0];
  return n;
}
test("opening recognition matches transpositions, ignores counters and checks position rights", () => {
  const n = last("1. Nf3 d5 2. d4 *");
  assert.match(openingNote(n), /^D02 — .*Zukertort/);
  assert.equal(openingNote(n), openingNote(last("1. d4 d5 2. Nf3 *")));
  assert.equal(openingNote({ ...n, fen: n.fen.replace("KQkq", "-") }), "");
  assert.equal(openingNote({ ...n, fen: n.fen.replace(" b ", " w ") }), "");
  assert.equal(openingNote(n.parent.parent.parent), "");
  assert.equal(openingNote(last("1. d4 d5 2. Bf4 a6 3. h3 *")), "");
});
test("display and export are independent and never write to the source game", () => {
  const game = parsePGN(
    '[ECO "A00"]\n[Opening "My label"]\n\n1. d4 d5 2. Bf4 {My plan} (2. Nf3) c5 *',
  );
  const { root, tags } = game;
  const original = annotatedPGN(root, tags);
  const options = { ...DEFAULT_OPTIONS, showOpenings: true };
  assert.equal(DEFAULT_OPTIONS.showOpenings, false);
  assert.equal(DEFAULT_OPTIONS.exportOpenings, false);
  assert.doesNotMatch(markdown(root, tags, options), /Accelerated London/);
  options.showOpenings = false;
  options.exportOpenings = true;
  for (const out of [
    collectionPGN([game], false, openingNote),
    markdown(root, tags, options),
  ]) {
    assert.match(out, /Accelerated London System/);
    assert.match(out, /Zukertort Variation/);
    assert.match(out, /Steinitz Countergambit/);
    assert.match(out, /My plan/);
  }
  assert.doesNotMatch(
    collectionPGN([game], true, openingNote),
    /Accelerated London/,
  );
  assert.equal(projectData({ ...game, options, selected: root }).pgn, original);
  assert.equal(tags.ECO, "A00");
  assert.equal(tags.Opening, "My label");
  const reloaded = parsePGN(annotatedPGN(root, tags, openingNote));
  assert.equal(
    (
      annotatedPGN(reloaded.root, reloaded.tags, openingNote).match(
        /Zukertort Variation/g,
      ) || []
    ).length,
    1,
  );
});
