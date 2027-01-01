import test from "node:test";
import assert from "node:assert/strict";
import { parsePGN } from "../src/pgn-parser.mjs";
import { annotatedPGN } from "../src/pgn-serializer.mjs";
import { markdown, diagramBlock } from "../src/chessmarkdown.mjs";
import { treeLine } from "../src/tree-view.mjs";
import { movesFence } from "../src/shared/renderer.mjs";
import { visibleComment, editComment } from "../src/shared/pgn-comments.mjs";
const tags = "[%eval 0.18] [%clk 0:03:00] [%cal Gf3e5] [%csl Rd4]";
test("Imported metadata remains in PGN through edits and stays out of published prose", () => {
  const g = parsePGN(
    "1. d4 {" + tags + "} Nf6 2. Nf3 {Plan " + tags + "} e6 *",
  );
  const d = g.root.children[0],
    n = d.children[0].children[0];
  assert.equal(visibleComment(d.after), "");
  assert.equal(visibleComment(n.after), "Plan");
  n.after = editComment(n.after, "Updated");
  assert(annotatedPGN(g.root, g.tags).includes("Updated " + tags));
  const md = markdown(g.root, g.tags, {});
  assert.match(md, /1\. d4 Nf6/);
  assert.match(md, /2\.\.\. e6/);
  assert(!md.includes("[%"));
  assert(!treeLine(d, null).includes("[%"));
  assert(!movesFence("1. d4 {" + tags + "} Nf6").includes("[%"));
  assert.match(diagramBlock(n), /arrows: f3e5:#/);
  assert.match(diagramBlock(n), /circles: d4:#/);
  assert.equal(
    visibleComment("[B00] — King's Pawn Game"),
    "[B00] — King's Pawn Game",
  );
});
test("Tree numbers interrupted replies and the start of each variation", () => {
  const g = parsePGN(
    "1. d4 Nf6 (1... d5) 2. c4 (2. Nf3 e6) e6 3. Nc3 3... {Idea} Bb4 *",
  );
  const html = treeLine(g.root.children[0], null);
  assert.deepEqual(
    [...html.matchAll(/class="num">([^<]+)/g)].map((m) => m[1]),
    ["1.", "1...", "2.", "2.", "2...", "3.", "3..."],
  );
});
