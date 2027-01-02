import { analyzeBoard } from "./board-analysis.mjs";
import { liveMeter } from "./viewer-engine.mjs";
import { paintMeter } from "./shared/evaluation-bar.mjs";

export function analysisControls($, redraw) {
  const key = "chessBinder.annotator.analysis.v1";
  const enabled = new Set();
  const inputs = [...$("analysis-settings").querySelectorAll("input")];
  const bar = $("bar"), meter = $("show-meter"), symbol = $("show-symbol");
  let prefs = {};
  try { prefs = JSON.parse(localStorage.getItem(key)) || {}; } catch {}
  meter.checked = prefs.meter === true;
  symbol.checked = prefs.symbol !== false;
  for (const input of inputs)
    input.checked = prefs[input.value] === true;
  let job, current, game;
  function stop() {
    job?.stop();
    job = current = game = null;
    bar.hidden = true;
    $("meter-message").textContent = "";
  }
  function failure(message) {
    bar.hidden = true;
    $("meter-message").textContent = message;
  }
  function update() {
    enabled.clear();
    const values = { meter: meter.checked, symbol: symbol.checked };
    symbol.disabled = !meter.checked;
    for (const input of inputs) {
      values[input.value] = input.checked;
      if (input.checked) enabled.add(input.value);
    }
    return values;
  }
  function change() {
    const values = update();
    try { localStorage.setItem(key, JSON.stringify(values)); }
    catch {
      $("analysis-warning").hidden = $("review-save-warning").hidden = false;
    }
    if (!meter.checked) stop();
    $("bar-symbol").hidden = !symbol.checked;
    current = null;
    redraw();
  }
  update();
  for (const input of [...inputs, meter, symbol]) input.onchange = change;
  $("clear-analysis").onclick = () => {
    for (const input of inputs) input.checked = false;
    change();
  };
  window.addEventListener("pagehide", stop);
  window.addEventListener("pageshow", e => { if (e.persisted) redraw(); });
  return (chess, root, selected, orientation) => {
    if (meter.checked) {
      if (game !== root) {
        stop();
        game = root;
        $("bar-symbol").hidden = true;
        $("fill").style.removeProperty("transform");
        $("pointer").style.removeProperty("transform");
        job = liveMeter(root, () => current, value => {
          if (!value) return failure("Position timed out");
          $("meter-message").textContent = "";
          paintMeter($, current, value, symbol.checked);
        }, () => failure("Engine unavailable"));
      }
      bar.classList.toggle("flipped", orientation === "black");
      if (current !== selected) {
        current = selected;
        bar.hidden = false;
        bar.setAttribute("aria-busy", "true");
        job.run();
      }
    }
    return analyzeBoard(chess, enabled);
  };
}
