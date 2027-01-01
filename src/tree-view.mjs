import { visibleComment } from "./shared/pgn-comments.mjs";
import {
  movePrefix,
  moveName,
  outcome,
  continuationTitle,
} from "./game-tree.mjs";
import { NAG_META, nagSymbol, esc } from "./shared/renderer.mjs";
function textNag(s) {
  return NAG_META[s] ? nagSymbol(s) : esc("$" + s);
}
export function markerButton(n) {
  return (
    '<button type="button" class="marker" data-marker-node="' +
    n.id +
    '" title="' +
    esc("Edit diagram (FEN) — " + n.marker.caption) +
    '" aria-label="' +
    esc("Edit diagram for " + moveName(n)) +
    '">▣ FEN</button>'
  );
}
// Keep long comments inline so they wrap alongside the move text.
export function commentLink(node, timing) {
  const text = esc(visibleComment(node[timing]));
  if (!text) return "";
  const label = esc("Edit comment " + timing + " " + moveName(node));
  return `<span class="comment" role="button" tabindex="0" data-comment-node="${node.id}" data-timing="${timing}" title="${label}" aria-label="${label}: ${text}">${text}</span>`;
}
export function treeLine(n, selected, siblings = true, note, result) {
  let b = "",
    pair = false;
  while (n) {
    const before = visibleComment(n.before),
      after = visibleComment(n.after);
    if (!pair || before) b += '<span class="num">' + movePrefix(n) + "</span> ";
    if (before) b += commentLink(n, "before") + " ";
    b +=
      '<button class="move' +
      (n === selected ? " selected" : "") +
      '" data-node="' +
      n.id +
      '">' +
      esc(n.move.san) +
      n.nags.map(textNag).join("") +
      "</button>";
    if (n.resultEnd)
      b += ' <strong class="game-end">' + outcome(result) + "</strong>";
    if (n.marker) b += markerButton(n);
    const label = note?.(n);
    if (label) b += ' <span class="comment opening">' + esc(label) + "</span>";
    if (after) b += " " + commentLink(n, "after");
    b += " ";
    if (siblings)
      for (const v of n.parent.children.slice(1))
        b +=
          '<div class="variant">' +
          treeLine(v, selected, false, note) +
          "</div>";
    if (n.resultEnd && n.children.length) {
      return (
        b +
        '<div class="variant continuation"><strong>' +
        continuationTitle +
        "</strong><br>" +
        treeLine(n.children[0], selected, true, note, result) +
        "</div>"
      );
    }
    pair =
      n.parent.fen.split(" ")[1] === "w" &&
      !label &&
      !after &&
      !n.marker &&
      (!siblings || n.parent.children.length === 1);
    n = n.children[0];
    siblings = true;
  }
  return b;
}
