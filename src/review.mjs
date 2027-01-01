import { evaluator } from "./evaluator.mjs";
import { meets, reviewNodes, setupDepth, thresholds } from "./engine.mjs";
const key = "chessBinder.review.v1";
export function createReview($) {
  const enabled = $("review-enabled"),
    threshold = $("review-threshold"),
    depth = $("review-depth"),
    scope = $("review-scope"),
    progress = $("review-progress");
  for (const cp of thresholds)
    threshold.add(new Option((cp / 100).toFixed(2) + " pawns", String(cp)));
  let prefs = {};
  try {
    prefs = JSON.parse(localStorage.getItem(key)) || {};
  } catch {}
  setupDepth(depth, prefs.depth);
  enabled.checked = prefs.enabled === true;
  threshold.value = String(
    thresholds.includes(prefs.threshold) ? prefs.threshold : 50,
  );
  scope.value = ["main", "all", "variation"].includes(prefs.scope)
    ? prefs.scope
    : "main";
  let root,
    selected,
    job,
    sequence = [],
    buttons = new Map();
  const cache = new WeakMap();
  let results = new WeakMap();
  function draw(n) {
    const button = buttons.get(n.id);
    if (!button) return;
    const result = results.get(n);
    const show = enabled.checked && meets(result, Number(threshold.value));
    const existing = button.nextElementSibling;
    if (existing?.classList.contains("review-diamond")) {
      if (!show) existing.remove();
      return;
    }
    if (!show) return;
    const diamond = document.createElement("span");
    diamond.className = "review-diamond";
    diamond.setAttribute("role", "img");
    diamond.setAttribute("aria-label", "Position worth reviewing");
    diamond.textContent = "◇";
    button.after(diamond);
  }
  function stop() {
    job?.stop();
    job = null;
    sequence = [];
    progress.textContent = "";
  }
  async function run(nodes) {
    let engine;
    try {
      progress.textContent = "Loading engine…";
      job = engine = evaluator(cache);
      let skipped = 0;
      let done = 0;
      for (const n of nodes) {
        if (job !== engine) return;
        if (!results.has(n)) {
          progress.textContent =
            "Reviewing game · " + done + " of " + nodes.length;
          const result = await engine.evaluate(
            n,
            depth.value,
            Number(threshold.value),
          );
          if (job !== engine) return;
          if (result === undefined) skipped++;
          else {
            results.set(n, result);
            draw(n);
          }
        }
        done++;
      }
      progress.textContent = skipped
        ? "Review complete · " + skipped + " skipped"
        : "Review complete";
    } catch {
      if (job === engine) {
        progress.textContent = "Engine unavailable";
        sequence = [];
      }
    } finally {
      engine?.stop();
      if (job === engine) job = null;
    }
  }
  function refresh(game, position) {
    root = game;
    selected = position;
    if (!enabled.checked || !root) {
      stop();
      buttons.clear();
      return;
    }
    const nodes = reviewNodes(root, selected, scope.value);
    buttons = new Map(
      Array.from($("tree").querySelectorAll("button.move[data-node]"), (b) => [
        Number(b.dataset.node),
        b,
      ]),
    );
    nodes.forEach(draw);
    if (
      nodes.length &&
      nodes.length === sequence.length &&
      sequence.every((n, i) => n === nodes[i])
    )
      return;
    stop();
    sequence = nodes;
    if (!nodes.length)
      progress.textContent =
        scope.value === "variation" ? "Select a variation" : "";
    else if (nodes.every((n) => results.has(n)))
      progress.textContent = "Review complete";
    else run(nodes);
  }
  for (const control of [enabled, threshold, scope, depth])
    control.onchange = () => {
      if (control === threshold || control === depth) {
        stop();
        results = new WeakMap();
      }
      try {
        localStorage.setItem(
          key,
          JSON.stringify({
            enabled: enabled.checked,
            threshold: Number(threshold.value),
            depth: depth.value,
            scope: scope.value,
          }),
        );
      } catch {
        $("review-save-warning").hidden = false;
      }
      $("tree")
        .querySelectorAll(".review-diamond")
        .forEach((el) => el.remove());
      refresh(root, selected);
    };
  window.addEventListener("pagehide", stop);
  window.addEventListener("pageshow", (e) => {
    if (e.persisted) refresh(root, selected);
  });
  return { refresh };
}
