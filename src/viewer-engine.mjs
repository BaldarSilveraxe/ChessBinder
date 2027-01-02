import { evaluator } from "./evaluator.mjs";
import { meets, reviewNodes } from "./engine.mjs";
import { START } from "./constants.mjs";
const meterCache = new WeakMap();
const reviewCache = new WeakMap();

export function liveMeter(root, current, display, fail) {
  const meter = evaluator(meterCache);
  let closed = false,
    busy = false;
  const standard = (node) => node === root && node.fen === START;

  async function live() {
    if (closed) return;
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
  return { run: live, stop() { closed = true; meter.stop(); } };
}

export function startReview(
  root,
  current,
  options,
  display,
  mark,
  fail,
  progress,
) {
  const meter = liveMeter(root, current, display, fail);
  const engine = evaluator(reviewCache);
  let closed = false, started = false;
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
    if (options.meter) meter.run();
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
