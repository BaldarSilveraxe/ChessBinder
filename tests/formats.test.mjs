import test from "node:test";
import assert from "node:assert/strict";
import { openGames, publishCollection, readFile, checkFile, loadGames } from "../src/formats.mjs";
import { safeFilename } from "../src/export.mjs";
import { collectionProjectData, projectMarkdown } from "../src/project.mjs";
import { DEFAULT_OPTIONS } from "../src/constants.mjs";
import { gameState } from "../src/project.mjs";
import { lastFrom } from "../src/game-tree.mjs";
import { validatedMarker } from "../src/markers.mjs";

test("Fenced and legacy JSON studies preserve the complete study", () => {
  const { games } = openGames("1. d4 d5 *\n1. e4 e5 *", "game.pgn");
  const state = {
    games: games.map((g) => gameState(g)),
    activeGame: 1,
    options: DEFAULT_OPTIONS,
  };
  const game = state.games[1];
  game.tags.Result = "1-0";
  game.root.children[0].resultEnd = true;
  game.selected = lastFrom(game.root);
  game.selected.marker = validatedMarker(game.selected, {
    caption: "Analysis",
  });
  const data = collectionProjectData(state);
  for (const name of [
    "study.cbpgn",
    "study.chesspgn.md",
    "study.md",
    "study.json",
  ]) {
    const input = name.endsWith("json")
      ? JSON.stringify(data)
      : projectMarkdown(data);
    const opened = openGames(input, name);
    assert.equal(opened.activeGame, 1);
    assert.equal(opened.games[1].selected.marker.caption, "Analysis");
    const lesson = publishCollection(opened);
    assert.equal(lesson.match(/figurine: true/g).length, 1);
    assert.match(
      lesson,
      /pagebreak[\s\S]*Had the game continued…[\s\S]*Analysis/,
    );
    assert.doesNotMatch(lesson, /ChessPGNMarkdown/);
  }
  assert.equal(openGames(JSON.stringify(data), "old.cbpgn").games.length, 2);
});
test("File naming and format errors direct documents to the correct editor", () => {
  for (const name of [
    "London.CBPGN",
    "London.cbmd",
    "London.chesspgn.md",
    "London.md",
  ])
    assert.equal(safeFilename(name), "London");
  assert.throws(() => openGames("# A lesson", "notes.md"), /ChessMarkdown/);
  assert.throws(() => openGames("1. e4 *", "lesson.cbmd"), /ChessMarkdown/);
  assert.throws(() => openGames("broken", "study.cbpgn"), /Invalid/);
  assert.equal(
    openGames('{"quoted comment"} 1. e4 *', "game.txt").games.length,
    1,
  );
});
test("Collection imports accept over 5 MB and reject above 20 MB before reading", async () => {
  const game = "1. e4 {" + "a".repeat(1000000) + "} *\n";
  assert.equal(openGames(game.repeat(6), "long.pgn").games.length, 6);
  await assert.rejects(readFile({ size: 20000001 }), /20 MB/);
  assert.throws(() => openGames(game.repeat(20)), /20 MB/);
});

test("UTF-8 first, then legacy Western text with a warning", async () => {
  const utf = await readFile(new File(["Müller 東京"], "modern.pgn"));
  assert.deepEqual(utf, { text: "Müller 東京" });
  const bytes = Uint8Array.of(77, 252, 108, 108, 101, 114, 32, 150);
  const result = await readFile(new File([bytes], "old.PGN"));
  assert.equal(result.text, "Müller –");
  assert.equal(result.legacy, true);
  await assert.rejects(readFile(new File([bytes], "study.cbpgn")), /UTF-8/);
  await assert.rejects(readFile(new File(["a\0b"], "binary.txt")), /plain text/);
});

test("File commands reject mismatches before modifying a draft", () => {
  assert.doesNotThrow(() => checkFile("1. Develop pieces", "notes.txt", "document"));
  assert.throws(() => checkFile("1. e4 *", "moves.txt", "document"), /Import PGN/);
  assert.throws(() => checkFile("1. e4 *", "game.pgn", "document"), /Import PGN/);
  assert.throws(() => checkFile("# ChessPGNMarkdown", "old.md", "document"), /Import Study/);
  assert.throws(() => loadGames("1. e4 *", "game.pgn", "study"), /Import PGN/);
  assert.throws(() => loadGames("# ChessPGNMarkdown", "old.md", "pgn"), /study/);
  assert.throws(() => loadGames("# Notes", "notes.cbmd", "pgn"), /ChessMarkdown/);
  assert.throws(() => loadGames("broken", "game.cbpgn", "study"), /damaged/);
  assert.throws(() => loadGames("", "empty.pgn", "pgn"), /no games/);
  assert.throws(() => loadGames("hello there", "bad.txt", "pgn"), /doesn't look like a PGN/);
  assert.throws(() => loadGames("1. e4 e4 *", "bad.pgn", "pgn"), /1\.\.\. e4/);
  assert.equal(loadGames("e4 e5 *", "moves.pgn", "pgn").games.length, 1);
});
