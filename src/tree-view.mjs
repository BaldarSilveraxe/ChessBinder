import { movePrefix, moveName } from "./game-tree.mjs";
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
export function treeLine(n, selected, siblings = true, note) {
  let b = "";
  while (n) {
    b += '<span class="num">' + movePrefix(n) + "</span> ";
    if (n.before) b += '<span class="comment">' + esc(n.before) + " </span>";
    b +=
      '<button class="move' +
      (n === selected ? " selected" : "") +
      '" data-node="' +
      n.id +
      '">' +
      esc(n.move.san) +
      n.nags.map(textNag).join("") +
      "</button>";
    if (n.marker) b += markerButton(n);
    const label = note?.(n);
    if (label) b += ' <span class="comment opening">' + esc(label) + "</span>";
    if (n.after) b += ' <span class="comment">' + esc(n.after) + "</span>";
    b += " ";
    if (siblings)
      for (const v of n.parent.children.slice(1))
        b +=
          '<div class="variant">' +
          treeLine(v, selected, false, note) +
          "</div>";
    n = n.children[0];
    siblings = true;
  }
  return b;
}
