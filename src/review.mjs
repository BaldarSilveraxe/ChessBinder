import {
  assessment,
  borderline,
  meets,
  reviewNodes,
  stockfish,
  thresholds,
} from "./engine.mjs";
import { moveName } from "./game-tree.mjs";

const key = "chessBinder.review.v1";
export function createReview($) {
  const enabled = $("review-enabled"),
    threshold = $("review-threshold"),
    scope = $("review-scope"),
    progress = $("review-progress");
  for (const cp of thresholds)
    threshold.add(new Option((cp / 100).toFixed(2) + " pawns", String(cp)));
  let prefs = {};
  try {
    prefs = JSON.parse(localStorage.getItem(key)) || {};
  } catch {}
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
  const cache = new WeakMap(),
    results = new WeakMap(),
    dismissed = new WeakSet();
  function draw(n) {
    const button = buttons.get(n.id);
    if (!button) return;
    const result = results.get(n);
    const show =
      enabled.checked &&
      !dismissed.has(n) &&
      meets(result, Number(threshold.value));
    const existing = button.nextElementSibling;
    if (existing?.classList.contains("review-diamond")) {
      if (!show) existing.remove();
      return;
    }
    if (!show) return;
    const diamond = document.createElement("button");
    diamond.type = "button";
    diamond.className = "review-diamond";
    diamond.title = "Position worth reviewing";
    diamond.setAttribute("aria-label", "Review " + moveName(n));
    diamond.textContent = "◇";
    diamond.onclick = () => {
      $("review-move").textContent = moveName(n);
      $("review-result").textContent =
        result.reason +
        (result.cp === undefined
          ? ""
          : " · " + (result.cp / 100).toFixed(2) + " pawns lost");
      $("review-dismiss").onclick = () => {
        dismissed.add(n);
        $("review-detail").close();
        draw(n);
        button.focus();
      };
      $("review-detail").showModal();
    };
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
      job = engine = stockfish();
      await engine.start();
      async function score(n, depth) {
        const saved = cache.get(n) || {};
        if (saved[depth]) return saved[depth];
        const score = await engine.score(n.fen, depth);
        if (job === engine) {
          saved[depth] = score;
          cache.set(n, saved);
        }
        return score;
      }
      async function evaluate(n, depth) {
        return assessment(await score(n.parent, depth), await score(n, depth));
      }
      let done = 0;
      for (const n of nodes) {
        if (job !== engine) return;
        if (!results.has(n)) {
          progress.textContent = "Review " + done + "/" + nodes.length;
          let result = await evaluate(n, 12);
          if (borderline(result)) result = await evaluate(n, 15);
          if (job !== engine) return;
          results.set(n, result);
          draw(n);
        }
        done++;
      }
      progress.textContent = "Review complete";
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
  for (const control of [enabled, threshold, scope])
    control.onchange = () => {
      try {
        localStorage.setItem(
          key,
          JSON.stringify({
            enabled: enabled.checked,
            threshold: Number(threshold.value),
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
