// Time model work only. No DOM, disk writes or browser storage latency.
import { performance } from "node:perf_hooks";
import { parsePGN } from "../src/pgn-parser.mjs";
import {
  gameState,
  collectionProjectData,
  validateCollection,
} from "../src/project.mjs";
const fast = process.argv.includes("--incremental");
const api = fast ? await import("../src/history.mjs") : null;
const moves =
  Array.from(
    { length: 20 },
    (_, i) => 2 * i + 1 + ". Nf3 Nf6 " + (2 * i + 2) + ". Ng1 Ng8",
  ).join(" ") + " *";
function time(fn, reps = 1) {
  const start = performance.now();
  for (let n = 0; n < reps; n++) fn();
  return +((performance.now() - start) / reps).toFixed(2);
}
for (const size of [50, 200, 500, 1000]) {
  const games = Array.from({ length: size }, (_, i) =>
    gameState(parsePGN('[White "Player ' + i + '"]\n\n' + moves)),
  );
  const state = { games, activeGame: 0, options: {}, filename: "benchmark" };
  const cache = fast ? new api.SnapshotCache() : null;
  const save = () =>
    fast ? cache.snapshot(state) : JSON.stringify(collectionProjectData(state));
  const snap = fast ? api.gameEntry(state, 0) : save();
  save();
  const autosave = time(() => {
    games[0].root.after += "x";
    if (fast) cache.invalidate(games[0]);
    save();
  }, 5);
  const undo = time(
    () => (fast ? api.restoreGame(snap) : validateCollection(JSON.parse(snap))),
    fast ? 10 : 1,
  );
  console.log({ size, autosave, undo });
}
