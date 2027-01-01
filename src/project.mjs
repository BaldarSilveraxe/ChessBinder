import { annotatedPGN, rawPGN, branchText } from "./pgn-serializer.mjs";
import {
  markerList,
  key,
  findKey,
  markedResult,
  lastFrom,
} from "./game-tree.mjs";
import { fence } from "./chessmarkdown.mjs";
import { parsePGN, parsePGNCollection } from "./pgn-parser.mjs";
import { attachMarkers } from "./markers.mjs";
// Keep the PGN block playable in other software. The separate analysis
// starts from its last FEN and is rejoined before resolving diagram paths.
export function resultData(root) {
  const end = markedResult(root);
  if (!end) return { resultMarked: false };
  const first = end.children[0];
  return first
    ? {
        resultMarked: true,
        continuation: { fen: end.fen, moves: branchText(first) },
      }
    : { resultMarked: true };
}
function restoreResult(root, meta) {
  const end = lastFrom(root);
  if (meta.resultMarked === false) delete end.resultEnd;
  if (meta.resultMarked === true && end !== root) end.resultEnd = true;
  const extra = meta.continuation;
  if (extra === undefined) return;
  if (
    !end.resultEnd ||
    end.fen !== extra?.fen ||
    typeof extra.moves !== "string"
  )
    throw Error("Continuation does not match the final played position.");
  const tail = parsePGN(
    '[SetUp "1"]\n[FEN "' + end.fen + '"]\n\n' + extra.moves + " *",
  );
  if (!tail.root.children.length || tail.root.after)
    throw Error("Invalid continuation moves.");
  end.children = tail.root.children;
  for (const child of end.children) child.parent = end;
}
function projectData({ root, tags, selected, orientation, options, filename }) {
  return {
    format: "ChessBinderPGN",
    version: 1,
    pgn: annotatedPGN(root, tags),
    ...resultData(root),
    markers: markerList(root),
    selected: key(selected),
    orientation,
    options: { ...options },
    filename,
  };
}
// A single game keeps the original v1 shape. Collections use v2, with
// one ordinary multi-game PGN block plus parallel, per-game metadata.
function collectionPGN(games, raw = false, note) {
  const serialize = raw ? rawPGN : annotatedPGN;
  return (
    games.map((g) => serialize(g.root, g.tags, note).trimEnd()).join("\n\n") +
    "\n"
  );
}
function collectionProjectData({ games, activeGame, options, filename }) {
  if (games.length === 1)
    return projectData({ ...games[0], options, filename });
  return {
    format: "ChessBinderPGN",
    version: 2,
    pgn: collectionPGN(games),
    games: games.map((g) => ({
      ...resultData(g.root),
      markers: markerList(g.root),
      selected: key(g.selected),
      orientation: g.orientation,
    })),
    activeGame,
    options: { ...options },
    filename,
  };
}
function projectMarkdown(data) {
  const { pgn, ...meta } = data;
  meta.format = "ChessPGNMarkdown";
  return (
    "# ChessPGNMarkdown\n\n" +
    fence("pgn", pgn.trimEnd()) +
    "\n\n" +
    fence("chesspgn", JSON.stringify(meta, null, 2)) +
    "\n"
  );
}
function parseProjectMarkdown(text) {
  const lines = text
      .replace(/^\uFEFF/, "")
      .replace(/\r\n?/g, "\n")
      .split("\n"),
    blocks = Object.create(null);
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^(`{3,})(pgn|chesspgn)\s*$/);
    if (!m) continue;
    if (Object.hasOwn(blocks, m[2]))
      throw Error("Duplicate " + m[2] + " block in ChessPGNMarkdown.");
    const body = [];
    let closed = false;
    while (++i < lines.length) {
      if (lines[i].trim() === m[1]) {
        closed = true;
        break;
      }
      body.push(lines[i]);
    }
    if (!closed) throw Error("Unclosed " + m[2] + " block.");
    blocks[m[2]] = body.join("\n");
  }
  if (!Object.hasOwn(blocks, "pgn") || !Object.hasOwn(blocks, "chesspgn"))
    throw Error(
      "Expected a ChessPGNMarkdown project with pgn and chesspgn blocks, not a publishing .md document.",
    );
  const meta = JSON.parse(blocks.chesspgn);
  if (
    !meta ||
    meta.format !== "ChessPGNMarkdown" ||
    ![1, 2].includes(meta.version)
  )
    throw Error("Unsupported ChessPGNMarkdown project version.");
  return { ...meta, format: "ChessBinderPGN", pgn: blocks.pgn };
}
function validateProject(data) {
  if (
    !data ||
    data.format !== "ChessBinderPGN" ||
    data.version !== 1 ||
    typeof data.pgn !== "string" ||
    !Array.isArray(data.markers)
  )
    throw Error("Invalid ChessBinder project format.");
  let p = parsePGN(data.pgn);
  restoreResult(p.root, data);
  let lost = attachMarkers(data.markers, p.root);
  if (lost) throw Error(lost + " project diagram marker(s) cannot be matched.");
  return p;
}

function gameState(parsed, meta = {}) {
  return {
    ...parsed,
    selected: findKey(meta.selected, parsed.root) || parsed.root,
    orientation: meta.orientation === "black" ? "black" : "white",
  };
}
function validateCollection(data) {
  if (data?.version === 1)
    return { games: [gameState(validateProject(data), data)], activeGame: 0 };
  if (
    !data ||
    data.format !== "ChessBinderPGN" ||
    data.version !== 2 ||
    typeof data.pgn !== "string" ||
    !Array.isArray(data.games) ||
    !data.games.length ||
    !Number.isInteger(data.activeGame) ||
    data.activeGame < 0 ||
    data.activeGame >= data.games.length
  )
    throw Error("Invalid ChessAnnotator collection format.");
  const parsed = parsePGNCollection(data.pgn, 20000000);
  if (parsed.length !== data.games.length)
    throw Error("Collection PGN and game metadata counts do not match.");
  const games = parsed.map((p, i) => {
    try {
      const meta = data.games[i];
      if (!meta || !Array.isArray(meta.markers))
        throw Error("Invalid game metadata.");
      restoreResult(p.root, meta);
      const lost = attachMarkers(meta.markers, p.root);
      if (lost) throw Error(lost + " diagram marker(s) cannot be matched.");
      return gameState(p, meta);
    } catch (e) {
      throw Error("Game " + (i + 1) + ": " + e.message);
    }
  });
  return { games, activeGame: data.activeGame };
}
export {
  projectData,
  projectMarkdown,
  parseProjectMarkdown,
  validateProject,
  collectionPGN,
  collectionProjectData,
  validateCollection,
  gameState,
};
