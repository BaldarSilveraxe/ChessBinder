import assert from "node:assert/strict";
import test from "node:test";
import { parsePGN } from "../src/pgn-parser.mjs";
import {
  gameState,
  collectionProjectData,
  validateCollection,
} from "../src/project.mjs";
import {
  gameEntry,
  restoreGame,
  SnapshotCache,
  pushHistory,
} from "../src/history.mjs";
import { validatedMarker } from "../src/markers.mjs";

function sample() {
  const games = [
    "1. e4 $1 {[%clk 0:03:10] Nice} (1. c4 e5) e5 *",
    "1. d4 d5 *",
  ].map((p) => gameState(parsePGN(p)));
  const first = games[0];
  first.selected = first.root.children[1];
  first.selected.marker = validatedMarker(first.selected, {
    caption: "A variation",
    size: 300,
  });
  first.orientation = "black";
  return {
    games,
    activeGame: 0,
    options: { figurine: true },
    filename: "test",
  };
}
test("history restores the intended game, branch selection, NAG and diagram", () => {
  const state = sample(),
    saved = gameEntry(state, 0);
  state.activeGame = 1;
  state.games[0].selected.marker = null;
  state.games[0] = restoreGame(saved);
  assert.equal(state.games[0].selected.move.san, "c4");
  assert.equal(state.games[0].selected.marker.caption, "A variation");
  assert.equal(state.games[0].orientation, "black");
  assert.deepEqual(state.games[0].root.children[0].nags, [1]);
  assert.match(state.games[0].root.children[0].after, /clk/);
  assert.equal(state.games[1].root.children[0].move.san, "d4");
  assert.throws(() => restoreGame({ raw: "{}" }));
});
test("ordinary snapshots never touch other game trees", () => {
  const state = sample(),
    cache = new SnapshotCache();
  cache.snapshot(state);
  Object.defineProperty(state.games[1], "root", {
    get() {
      throw Error("untouched game was traversed");
    },
  });
  state.games[0].selected.after = "Edited";
  cache.invalidate(state.games[0]);
  assert.match(cache.snapshot(state), /Edited/);
  assert.match(gameEntry(state, 0).raw, /Edited/);
});
test("cached autosaves match v1 and v2 exports after edits, switching, removal and restore", () => {
  const state = sample(),
    cache = new SnapshotCache();
  function check() {
    const raw = cache.snapshot(state);
    assert.deepEqual(JSON.parse(raw), collectionProjectData(state));
    assert.equal(
      validateCollection(JSON.parse(raw)).games.length,
      state.games.length,
    );
  }
  check();
  state.games[0].selected.after = "New comment";
  cache.invalidate(state.games[0]);
  state.activeGame = 1;
  state.games[1].orientation = "black";
  cache.invalidate(state.games[1]);
  check();
  const old = state.games.shift();
  state.activeGame = 0;
  check();
  state.games.push(old);
  check();
  Object.assign(state, validateCollection(collectionProjectData(state)));
  check();
});
test("history respects entry count and memory limits but keeps the latest", () => {
  const stack = [];
  for (let i = 0; i < 70; i++) pushHistory(stack, { raw: String(i) });
  assert.equal(stack.length, 60);
  pushHistory(stack, { raw: "x".repeat(16000001) });
  assert.equal(stack.length, 1);
});
