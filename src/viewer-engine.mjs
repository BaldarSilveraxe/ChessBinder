import { evaluator } from "./evaluator.mjs";
import { meets, reviewNodes } from "./engine.mjs";
// One worker per enabled session. Recheck the reader's position between
// searches so jumping around never queues a backlog of obsolete requests.
export function startReview(root, current, options, display, mark, fail) {
  const engine = evaluator();
  let closed = false,
    running = false;
  const queue = options.diamonds ? reviewNodes(root, root, "all") : [];
  let index = 0;
  async function run() {
    if (running || closed) return;
    running = true;
    try {
      while (!closed) {
        if (options.meter) {
          const node = current();
          const value = await engine.score(node);
          if (closed) return;
          if (current() !== node) continue;
          display(value);
        }
        if (index >= queue.length) break;
        const node = queue[index++];
        const result = await engine.evaluate(node);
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
    engine.stop();
  }
  return { run, stop };
}
