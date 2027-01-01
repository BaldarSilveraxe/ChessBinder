import { evaluator } from "./evaluator.mjs";
import { meets, reviewNodes } from "./engine.mjs";
import { START } from "./constants.mjs";
const meterCache = new WeakMap();
const reviewCache = new WeakMap();

export function startReview(
  root,
  current,
  options,
  display,
  mark,
  fail,
  progress,
) {
  const meter = evaluator(meterCache);
  const engine = evaluator(reviewCache);
  let closed = false,
    busy = false,
    started = false;
  const standard = (node) => node === root && node.fen === START;

  async function live() {
    if (closed || !options.meter) return;
    // Rewind is immediate even if a previous search is still pending.
    if (standard(current())) return display({ cp: 0 });
    if (busy) return;
    busy = true;
    try {
      while (!closed && !standard(current())) {
        const node = current();
        const value = await meter.score(node);
        if (closed) return;
        if (node === current()) return display(value);
      }
    } catch {
      if (!closed) fail();
    } finally {
      busy = false;
    }
  }
  async function review() {
    const queue = reviewNodes(root, root, "all");
    const threshold = Number(options.threshold);
    let found = 0,
      skipped = 0,
      done = 0;
    try {
      for (const node of queue) {
        progress.update(done, queue.length);
        const result = await engine.evaluate(
          node,
          options.reviewDepth,
          threshold,
        );
        if (closed) return;
        if (result === undefined) skipped++;
        if (meets(result, threshold)) {
          mark(node);
          found++;
        }
        done++;
      }
      if (done) progress.complete(found, skipped);
    } catch {
      if (!closed) progress.message("Review unavailable");
    } finally {
      engine.stop();
    }
  }
  function run() {
    if (closed) return;
    live();
    if (!started && options.diamonds) {
      started = true;
      review();
    }
  }
  function stop() {
    closed = true;
    engine.stop();
    meter.stop();
    progress.message();
  }
  return { run, stop };
}
