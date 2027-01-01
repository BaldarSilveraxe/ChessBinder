import { evaluator } from "./evaluator.mjs";
import { meets, reviewNodes } from "./engine.mjs";
const cache = new WeakMap();
// One worker per enabled session. Recheck the reader's position between
// searches so jumping around never queues a backlog of obsolete requests.
export function startReview(
  root,
  current,
  options,
  display,
  mark,
  fail,
  progress = () => {},
) {
  const engine = evaluator(cache);
  let closed = false,
    running = false;
  const queue = options.diamonds ? reviewNodes(root, root, "all") : [];
  let index = 0,
    skipped = 0;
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
        progress("Reviewing game · " + index + " of " + queue.length);
        const node = queue[index++];
        const threshold = Number(options.threshold);
        const result = await engine.evaluate(
          node,
          options.reviewDepth,
          threshold,
        );
        if (closed) return;
        if (result === undefined) skipped++;
        if (meets(result, threshold)) mark(node);
        if (index === queue.length)
          progress(
            skipped
              ? "Review complete · " + skipped + " skipped"
              : "Review complete",
          );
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
