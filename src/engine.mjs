import { Chess } from "chess.js";
import { walk } from "./game-tree.mjs";

export const thresholds = [25, 50, 75, 100, 150, 200];
export function reviewNodes(root, selected, scope) {
  const nodes = [];
  if (scope === "all") {
    walk(root, (n) => {
      if (n.parent) nodes.push(n);
    });
    return nodes;
  }
  let first = root.children[0];
  if (scope === "variation") {
    first = selected;
    while (first.parent && first.parent.children[0] === first)
      first = first.parent;
    if (!first.parent) return [];
  }
  for (let n = first; n; n = n.children[0]) nodes.push(n);
  return nodes;
}

// UCI scores are relative to the side to move. Negate the child score
// before comparing. Never convert mate distances into centipawns.
export function assessment(before, after) {
  const win = before.mate > 0,
    loss = before.mate <= 0;
  if (loss || after.mate <= 0) return null;
  if (after.mate > 0) return { reason: "Allows forced mate" };
  if (win) return { reason: "Missed forced mate" };
  const cp = before.cp + after.cp;
  if (cp <= 0) return null;
  return {
    cp,
    reason:
      cp >= 200
        ? "Blunder"
        : cp >= 100
          ? "Mistake"
          : cp >= 50
            ? "Inaccuracy"
            : "Small loss",
  };
}
export function meets(result, threshold) {
  return !!result && (result.cp === undefined || result.cp >= threshold);
}
export const reviewDepths = {
  quick: [12, 15],
  standard: [18, 20],
  deep: [20, 22],
};

export function setupDepth(select, saved) {
  for (const [name, [initial, confirm]] of Object.entries(reviewDepths)) {
    const label = name[0].toUpperCase() + name.slice(1);
    select.add(
      new Option(label + " (" + initial + " / " + confirm + ")", name),
    );
  }
  select.value = Object.hasOwn(reviewDepths, saved) ? saved : "standard";
}

function createWorker() {
  const packed = document.getElementById("packed-engine");
  if (!packed)
    return new Worker("vendor/stockfish/stockfish-19-lite-single.js");
  // file: workers cannot reliably fetch a blob created by their parent.
  // Supply the packaged WebAssembly as a local response inside this worker.
  const [script, wasm] = JSON.parse(packed.textContent);
  const bootstrap = `const fetch = async () => new Response(
    Uint8Array.from(atob(${JSON.stringify(wasm)}), c => c.charCodeAt(0)),
    {headers:{"Content-Type":"application/wasm"}}
  );\n`;
  const url = URL.createObjectURL(
    new Blob(
      [bootstrap, Uint8Array.from(atob(script), (c) => c.charCodeAt(0))],
      { type: "text/javascript" },
    ),
  );
  try {
    const worker = new Worker(url);
    worker.revoke = () => URL.revokeObjectURL(url);
    return worker;
  } catch (error) {
    URL.revokeObjectURL(url);
    throw error;
  }
}

// Cache the final UCI move alongside the score for internal review only.
// Ignore intermediate principal variations and any ponder move.
export class ScoreTimeout extends Error {}
export function stockfish() {
  const worker = createWorker();
  let cancel,
    closed = false;
  function request(command, done, onInfo) {
    return new Promise((resolve, reject) => {
      if (closed) return reject(Error("Stopped"));
      let score;
      const timer = setTimeout(
        () => finish(null, new ScoreTimeout("Stockfish timed out")),
        60000,
      );
      function finish(value, error) {
        clearTimeout(timer);
        cancel = null;
        worker.onmessage = worker.onerror = null;
        if (value) resolve(value);
        else reject(error || Error("Stockfish did not return a score"));
      }
      cancel = () => finish(null);
      worker.onerror = () => finish(null);
      worker.onmessage = ({ data }) => {
        const line = String(data);
        if (line.startsWith("info ")) onInfo?.(line);
        const m = line.match(/\bscore (cp|mate) (-?\d+)/);
        if (m && !/upperbound|lowerbound/.test(line))
          score = { [m[1]]: Number(m[2]) };
        if (!line.startsWith(done)) return;
        if (done !== "bestmove") return finish(true);
        const best = line.match(
          /^bestmove\s+([a-h][1-8][a-h][1-8][qrbn]?)(?:\s|$)/,
        );
        if (score && best) score.bestMove = best[1];
        finish(score);
      };
      worker.postMessage(command);
    });
  }
  return {
    async start() {
      await request("uci", "uciok");
      await request("isready", "readyok");
    },
    // A hint runs in its own worker. Never change MultiPV on a review worker.
    async candidates(fen, count, played) {
      const depth = 18;
      const lines = new Map();
      worker.postMessage("setoption name MultiPV value " + count);
      await request("isready", "readyok");
      worker.postMessage("position fen " + fen);
      await request("go depth " + depth, "bestmove", line => {
        if (/upperbound|lowerbound/.test(line)) return;
        if (Number(line.match(/\bdepth (\d+)/)?.[1]) !== depth) return;
        const rank = Number(line.match(/\bmultipv (\d+)/)?.[1]);
        const score = line.match(/\bscore (cp|mate) (-?\d+)/);
        const move = line.match(/\bpv ([a-h][1-8][a-h][1-8][qrbn]?)\b/);
        if (rank && score && move)
          lines.set(rank, { move: move[1], [score[1]]: Number(score[2]) });
      });
      const results = Array.from({ length: count }, (_, i) => {
        if (!lines.has(i + 1)) throw Error("Incomplete hint search");
        return lines.get(i + 1);
      });
      // Score a lower-ranked played move at the same depth and from the same side.
      if (!results.some(line => line.move === played)) {
        worker.postMessage("setoption name MultiPV value 1");
        await request("isready", "readyok");
        worker.postMessage("position fen " + fen);
        const score = await request("go depth " + depth + " searchmoves " + played, "bestmove");
        if (score.bestMove !== played) throw Error("Missing played move score");
        results.push({ ...score, move: played });
      }
      return results;
    },
    async score(fen, depth) {
      const board = new Chess(fen);
      if (board.isCheckmate()) return { mate: 0 };
      if (board.isDraw()) return { cp: 0 };
      // Each FEN/depth cache entry must be independent of search order.
      worker.postMessage("ucinewgame");
      await request("isready", "readyok");
      worker.postMessage("position fen " + fen);
      return request("go depth " + depth, "bestmove");
    },
    stop() {
      closed = true;
      cancel?.();
      worker.terminate();
      worker.revoke?.();
    },
  };
}
