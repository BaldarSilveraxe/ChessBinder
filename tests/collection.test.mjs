import test from "node:test";
import assert from "node:assert/strict";
import { parsePGNCollection, splitPGNCollection } from "../src/pgn-parser.mjs";
import {
  collectionPGN,
  collectionProjectData,
  gameState,
  parseProjectMarkdown,
  projectMarkdown,
  validateCollection,
} from "../src/project.mjs";
import { annotatedPGN } from "../src/pgn-serializer.mjs";
import { validatedMarker } from "../src/markers.mjs";
import { markerList, key } from "../src/game-tree.mjs";
import { DEFAULT_OPTIONS } from "../src/constants.mjs";

const PGN = [
  '% ignored [Event "fake"]',
  '[White "Alpha"]',
  '[Black "Beta"]',
  '[Event "Text 1-0 and bracket [x]"]',
  '[Result "1-0"]',
  "",
  '1. e4 $1 {[%clk 0:05:00] result 0-1 and [Event "fake"]}',
  '(1. d4 d5 (1... Nf6) 2. c4) 1... e5 2. Nf3 ;semicolon [Event "fake"] 1/2-1/2}',
  "2... Nc6 1-0 {trailing comment}",
  "",
  '[White "Gamma"]',
  '[Black "Delta"]',
  '[SetUp "1"]',
  '[FEN "8/8/8/8/8/4k3/7p/4K3 b - - 0 37"]',
  '[Result "*"]',
  "",
  "37... h1=Q# $1 *",
  "",
  "1. c4 e5 *",
].join("\r\n");

test("collection scanner ignores result and tag-like text inside comments, tags and variations", () => {
  const games = parsePGNCollection(PGN);
  assert.equal(games.length, 3);
  assert.deepEqual(
    games.map((g) => g.tags.White),
    ["Alpha", "Gamma", "White"],
  );
  assert.equal(games[0].tags.Result, "1-0");
  assert.match(
    games[0].root.children[0].after,
    /result 0-1 and \[Event "fake"\]/,
  );
  assert.match(
    games[0].root.children[0].children[0].children[0].after,
    /semicolon.*1\/2-1\/2\}/,
  );
  assert.equal(games[0].root.children[1].children.length, 2);
  assert.equal(games[1].root.fen.split(" ")[1], "b");
  assert.equal(games[1].root.children[0].move.san, "h1=Q#");
  assert.equal(games[2].root.children[0].move.san, "c4");
});
test("headerless games and games without Event tags split accurately", () => {
  assert.equal(parsePGNCollection("1. e4 *\n1. d4 *").length, 2);
  assert.equal(
    parsePGNCollection('[White "A"]\n1. e4\n[White "B"]\n1. d4 *').length,
    2,
  );
  assert.equal(
    parsePGNCollection('[White "A"]\n\n*\n\n[White "B"]\n\n*').length,
    2,
  );
  assert.throws(() => parsePGNCollection(""), /No PGN games/);
  assert.throws(
    () => parsePGNCollection("1. e4 *\n1. Jxk4 *"),
    /Game 2: Illegal/,
  );
  assert.throws(
    () => parsePGNCollection("1. e4 *\n1. d4 (1. c4 *"),
    /Game 2: Unclosed variation/,
  );
  assert.throws(() => splitPGNCollection("*\n".repeat(1001)), /1,?000 games/);
});
test("collection exports preserve game order and annotation semantics; raw strips annotations", () => {
  const games = parsePGNCollection(PGN);
  const roundtrip = parsePGNCollection(collectionPGN(games));
  assert.deepEqual(
    roundtrip.map((g) => annotatedPGN(g.root, g.tags)),
    games.map((g) => annotatedPGN(g.root, g.tags)),
  );
  const raw = collectionPGN(games, true);
  assert.equal(parsePGNCollection(raw).length, 3);
  assert.ok(
    !raw.includes("$1") && !raw.includes("semicolon") && !raw.includes("1. d4"),
  );
});
test("native collection v2 keeps independent markers, selections, orientations and options", () => {
  const games = parsePGNCollection(PGN).map((g) => gameState(g));
  games[0].selected = games[0].root.children[1].children[1];
  games[0].orientation = "black";
  games[0].selected.marker = validatedMarker(games[0].selected, {
    caption: "First game's diagram",
    orientation: "black",
  });
  games[1].selected = games[1].root.children[0];
  games[1].selected.marker = validatedMarker(games[1].selected, {
    caption: "Second game's diagram",
  });
  const data = collectionProjectData({
    games,
    activeGame: 1,
    options: DEFAULT_OPTIONS,
    filename: "Collection",
  });
  assert.equal(data.version, 2);
  assert.equal(data.games.length, 3);
  for (const source of [
    JSON.parse(JSON.stringify(data)),
    parseProjectMarkdown(projectMarkdown(data)),
  ]) {
    const restored = validateCollection(source);
    assert.equal(restored.activeGame, 1);
    assert.equal(restored.games.length, 3);
    assert.deepEqual(
      restored.games.map((g) => key(g.selected)),
      games.map((g) => key(g.selected)),
    );
    assert.deepEqual(
      restored.games.map((g) => g.orientation),
      games.map((g) => g.orientation),
    );
    assert.deepEqual(
      restored.games.map((g) => markerList(g.root)),
      games.map((g) => markerList(g.root)),
    );
    assert.deepEqual(source.options, DEFAULT_OPTIONS);
  }
  assert.throws(
    () => validateCollection({ ...data, activeGame: 3 }),
    /Invalid ChessAnnotator collection/,
  );
  assert.throws(
    () => validateCollection({ ...data, games: data.games.slice(1) }),
    /counts do not match/,
  );
  const wrong = structuredClone(data);
  wrong.games[1].markers[0].fen = "wrong";
  assert.throws(() => validateCollection(wrong), /Game 2:.*cannot be matched/);
});
test("single-game collection preserves legacy version 1 project structure", () => {
  const games = [gameState(parsePGNCollection("1. e4 *")[0])];
  const data = collectionProjectData({
    games,
    activeGame: 0,
    options: DEFAULT_OPTIONS,
    filename: "Single",
  });
  assert.equal(data.version, 1);
  const restored = validateCollection(
    parseProjectMarkdown(projectMarkdown(data)),
  );
  assert.equal(restored.games.length, 1);
  assert.equal(restored.activeGame, 0);
});
