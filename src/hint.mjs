import { moveName } from "./game-tree.mjs";
import { Chess } from "chess.js";
import { stockfish } from "./engine.mjs";
import { SHAPES } from "./shared/artwork.mjs";

const names = { p: "pawn", n: "knight", b: "bishop", r: "rook", q: "queen", k: "king" };

// All candidate scores are relative to the player to move at the same depth.
export function hintTypes(moves, candidates, random = Math.random) {
  const best = candidates[0];
  const types = [];
  for (const score of candidates) {
    const close = best.mate !== undefined
      ? score.mate === best.mate
      : score.cp !== undefined && Math.abs(best.cp - score.cp) < 50;
    if (!close) continue;
    const move = moves.find(m => m.from + m.to + (m.promotion || "") === score.move);
    if (!move) throw Error("Unexpected engine move");
    if (!types.includes(move.piece)) types.push(move.piece);
    if (types.length === 2) break;
  }
  if (!types.length) throw Error("No candidates");
  return types.length === 2 && random() < 0.5 ? types.reverse() : types;
}

export function alternatives(lines, played) {
  const excluded = played.from + played.to + (played.promotion || "");
  return lines.filter(line => line.move !== excluded).slice(0, 5);
}

export function hintControl(trigger, button, message, context, choose) {
  const retries = new WeakMap();
  let position, search;
  function clear() {
    search?.stop();
    search = null;
    context.textContent = "";
    message.textContent = "";
    button.hidden = true;
    button.replaceChildren();
    trigger.hidden = false;
  }
  button.onclick = clear;
  function show(types, side) {
    const label = types.map(t => names[t]).join(" or ");
    button.innerHTML = types.map(t => {
      const piece = side === "w" ? t.toUpperCase() : t;
      return '<svg viewBox="0 0 45 45" aria-hidden="true">' + SHAPES[piece] + "</svg>";
    }).join(" or ");
    button.title = "Hint: " + label + ". Click to hide.";
    button.setAttribute("aria-label", button.title);
    message.textContent = "Hint: " + label;
  }
  trigger.onclick = async () => {
    if (trigger.disabled || trigger.hidden || !position?.parent) return;
    const played = position;
    const node = played.parent;
    choose(node);
    context.textContent = " · Find an alternative to " + moveName(played);
    trigger.hidden = true;
    button.hidden = false;
    const chess = new Chess(node.fen);
    const moves = chess.moves({ verbose: true });
    if (moves.length === 1) {
      button.textContent = "One move";
      button.title = "Only one legal move. Click to hide.";
      button.setAttribute("aria-label", button.title);
      message.textContent = "Only one legal move.";
      return;
    }
    if (retries.has(played)) return show(retries.get(played), chess.turn());
    button.textContent = "Thinking…";
    button.title = "Cancel hint";
    button.setAttribute("aria-label", button.title);
    message.textContent = "Finding a hint…";
    let job;
    try {
      job = search = stockfish();
      await job.start();
      // Ask for an extra line so removing the played move still leaves up to five.
      const lines = await job.candidates(node.fen, Math.min(6, moves.length));
      if (job !== search) return;
      const types = hintTypes(moves, alternatives(lines, played.move));
      retries.set(played, types);
      show(types, chess.turn());
    } catch {
      if (job !== search && job) return;
      button.textContent = "Unavailable";
      button.title = "Hint unavailable. Click to dismiss.";
      button.setAttribute("aria-label", button.title);
      message.textContent = "Hint unavailable.";
    } finally {
      if (job && job === search) {
        job.stop();
        search = null;
      }
    }
  };
  window.addEventListener("pagehide", clear);
  return (node, marked) => {
    if (node !== position) clear();
    position = node;
    trigger.disabled = !marked || !node.parent;
    trigger.title = trigger.disabled
      ? "Select a move marked ◇ to get a hint."
      : "Step back and get a hint for an alternative move.";
  };
}
