import { stockfish, assessment, borderline, ScoreTimeout } from "./engine.mjs";

// Each reviewer serializes its searches. Only completed scores may be reused
// between jobs. Timeouts belong to this run and can be retried on a new run.
export function evaluator(cache = new WeakMap(), factory = stockfish) {
  const skipped = new WeakSet();
  let worker,
    stopped = false;
  function check() {
    if (stopped) throw Error("Review stopped");
  }
  async function score(node, depth = 12) {
    check();
    if (skipped.has(node)) return null;
    const saved = cache.get(node) || {};
    if (saved[depth]) return saved[depth];
    if (!worker) {
      worker = factory();
      await worker.start();
      check();
    }
    try {
      const value = await worker.score(node.fen, depth);
      check();
      saved[depth] = value;
      cache.set(node, saved);
      return value;
    } catch (error) {
      if (stopped || !(error instanceof ScoreTimeout)) throw error;
      // Terminate the timed-out search so its late bestmove cannot be
      // interpreted as the result of the next search.
      worker.stop();
      worker = null;
      skipped.add(node);
      return null;
    }
  }
  async function compare(node, depth) {
    const before = await score(node.parent, depth);
    if (!before) return undefined;
    const after = await score(node, depth);
    // null means a completed assessment without a loss. undefined means
    // the comparison could not be made, including at confirmation depth.
    return after ? assessment(before, after) : undefined;
  }
  return {
    score,
    async evaluate(node) {
      const result = await compare(node, 12);
      return borderline(result) ? compare(node, 15) : result;
    },
    stop() {
      stopped = true;
      worker?.stop();
      worker = null;
    },
  };
}
