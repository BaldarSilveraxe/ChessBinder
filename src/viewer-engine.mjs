import {
  stockfish,
  assessment,
  meets,
  borderline,
  reviewNodes,
} from "./engine.mjs";

// One worker per enabled session. Recheck the reader's position between
// searches so jumping around never queues a backlog of obsolete requests.
export function startReview(root, current, options, display, mark, fail) {
  let worker,
    closed = false,
    running = false;
  const scores = new WeakMap(),
    queue = options.diamonds ? reviewNodes(root, root, "all") : [];
  let index = 0;
  async function score(n, depth = 12) {
    let cache = scores.get(n);
    if (!cache) scores.set(n, (cache = {}));
    return (cache[depth] ??= await worker.score(n.fen, depth));
  }
  async function run() {
    if (running || closed) return;
    running = true;
    try {
      if (!worker) {
        worker = stockfish();
        await worker.start();
      }
      while (!closed) {
        if (options.meter || options.number) {
          const node = current();
          const value = await score(node);
          if (closed) return;
          if (current() !== node) continue;
          display(value);
        }
        if (index >= queue.length) break;
        const node = queue[index++];
        const loss = async (depth) =>
          assessment(await score(node.parent, depth), await score(node, depth));
        let result = await loss(12);
        if (borderline(result)) result = await loss(15);
        if (!closed && meets(result, Number(options.threshold))) mark(node);
      }
    } catch {
      if (!closed) {
        stop();
        fail();
      }
    } finally {
      running = false;
    }
  }
  function stop() {
    closed = true;
    worker?.stop();
  }
  return { run, stop };
}
