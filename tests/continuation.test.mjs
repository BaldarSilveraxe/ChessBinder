import test from "node:test";
import assert from "node:assert/strict";
import { parsePGN } from "../src/pgn-parser.mjs";
import { annotatedPGN, rawPGN } from "../src/pgn-serializer.mjs";
import {
  markedResult,
  lastFrom,
  isContinuation,
  outcome,
  key,
} from "../src/game-tree.mjs";
import {
  collectionPGN,
  collectionProjectData,
  gameState,
  parseProjectMarkdown,
  projectMarkdown,
  validateCollection,
} from "../src/project.mjs";
import { SnapshotCache, gameEntry, restoreGame } from "../src/history.mjs";
import { validatedMarker } from "../src/markers.mjs";
import { markdown, publishMoves } from "../src/chessmarkdown.mjs";
import { movesFence } from "../src/shared/renderer.mjs";
import { DEFAULT_OPTIONS } from "../src/constants.mjs";

function study() {
  const game = gameState(
    parsePGN(
      "1. e4 {Time} (1. d4 d5) 1... {Possible} e5 $1 {Counterplay} (1... c5 2. Nf3 (2. Nc3)) 2. Bc4 *",
    ),
  );
  const end = game.root.children[0];
  end.resultEnd = true;
  game.tags.Result = "1-0";
  game.selected = end.children[1].children[1];
  game.selected.marker = validatedMarker(game.selected, {
    caption: "Try this",
    arrows: "d7d5",
  });
  return game;
}
test("Completed games mark only the last played move. Removing it survives saving", () => {
  for (const [result, label] of [
    ["1-0", "1–0"],
    ["0-1", "0–1"],
    ["1/2-1/2", "½–½"],
    ["*", "*"],
  ]) {
    const game = gameState(parsePGN("1. e4 e5 (1... c5) " + result));
    assert.equal(outcome(result), label);
    assert.equal(
      markedResult(game.root),
      result === "*" ? null : lastFrom(game.root),
    );
    assert.doesNotMatch(
      markdown(game.root, game.tags, DEFAULT_OPTIONS),
      /Had the game/,
    );
    delete lastFrom(game.root).resultEnd;
    assert.equal(
      markedResult(restoreGame(gameEntry({ games: [game] }, 0)).root),
      null,
    );
  }
});
test("Raw, annotated and collection PGN stop at Result and retain earlier alternatives", () => {
  const g = study();
  assert.match(
    annotatedPGN(g.root, g.tags),
    /1\. e4 {Time} \(1\. d4 1\.\.\. d5\) 1-0/,
  );
  assert.match(rawPGN(g.root, g.tags), /1\. e4 1-0/);
  for (const raw of [true, false])
    assert.doesNotMatch(collectionPGN([g, g], raw), /e5|Counterplay|Bc4|Nc3/);
  const warnings = [];
  const text = publishMoves(g.root, g.tags, DEFAULT_OPTIONS);
  movesFence(text, warnings);
  assert.deepEqual(warnings, []);
  assert.match(
    text,
    /1\. e4 1–0[\s\S]*Had the game continued…[\s\S]*1\.\.\. e5 \$1/,
  );
  assert.match(
    markdown(g.root, g.tags, DEFAULT_OPTIONS),
    /See Diagram V1\.[\s\S]*Try this/,
  );
});
test("Projects, collection autosave and undo restore analysis before resolving selections and markers", () => {
  const g = study();
  function check(copy) {
    assert.equal(key(copy.selected), key(g.selected));
    assert.equal(copy.selected.marker.caption, "Try this");
    assert.equal(isContinuation(copy.selected), true);
    const end = markedResult(copy.root);
    assert.equal(end.children[0].parent, end);
    assert.equal(end.children[0].before, "Possible");
    assert.equal(end.children[0].after, "Counterplay");
    assert.deepEqual(end.children[0].nags, [1]);
    assert.equal(lastFrom(copy.root).move.san, "Bc4");
  }
  check(restoreGame(gameEntry({ games: [g] }, 0)));
  for (const games of [[g], [g, study()]]) {
    const state = { games, activeGame: 0, options: DEFAULT_OPTIONS };
    const data = collectionProjectData(state);
    assert.doesNotMatch(data.pgn, /Bc4/);
    for (const copy of [
      parseProjectMarkdown(projectMarkdown(data)),
      JSON.parse(new SnapshotCache().snapshot(state)),
    ])
      validateCollection(copy).games.forEach(check);
    (data.games?.[0] ?? data).continuation.fen = "invalid";
    assert.throws(() => validateCollection(data), /Continuation/);
  }
});
