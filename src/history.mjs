import {
  projectData,
  resultData,
  collectionProjectData,
  validateCollection,
} from "./project.mjs";
import { markerList, key } from "./game-tree.mjs";
import { annotatedPGN } from "./pgn-serializer.mjs";

// Game indices remain stable between collection-level checkpoints. The inverse
// must always refer to the original index, even after a game switch.
export function gameEntry({ games }, index) {
  const game = games[index];
  if (!game) throw Error("This game is no longer in the collection.");
  return { index, raw: JSON.stringify(projectData(game)) };
}
export function restoreGame(entry) {
  const data = JSON.parse(entry.raw);
  if (data.version !== 1) throw Error("Expected a single-game history entry.");
  return validateCollection(data).games[0];
}
export function pushHistory(stack, entry) {
  stack.push(entry);
  let total = stack.reduce((sum, item) => sum + item.raw.length, 0);
  while (stack.length > 1 && (stack.length > 60 || total > 16000000))
    total -= stack.shift().raw.length;
}

// Only the active game can be edited. Autosave still commits one atomic,
// backwards-compatible JSON value so conflict and recovery checks stay intact.
export class SnapshotCache {
  #entries = new WeakMap();
  invalidate(game) {
    this.#entries.delete(game);
  }
  snapshot(state) {
    const { games, activeGame, options, filename } = state;
    if (games.length === 1) return JSON.stringify(collectionProjectData(state));
    const parts = games.map((game) => {
      let value = this.#entries.get(game);
      if (!value) {
        value = {
          pgn: annotatedPGN(game.root, game.tags).trimEnd(),
          meta: {
            ...resultData(game.root),
            markers: markerList(game.root),
            selected: key(game.selected),
            orientation: game.orientation,
          },
        };
        this.#entries.set(game, value);
      }
      return value;
    });
    return JSON.stringify({
      format: "ChessBinderPGN",
      version: 2,
      pgn: parts.map((p) => p.pgn).join("\n\n") + "\n",
      games: parts.map((p) => p.meta),
      activeGame,
      options: { ...options },
      filename,
    });
  }
}
