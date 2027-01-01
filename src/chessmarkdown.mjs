import { visibleComment } from "./shared/pgn-comments.mjs";
import { openingNote } from "./openings.mjs";
import { displayMarker } from "./markers.mjs";
import {
  moveName,
  movePrefix,
  continuationTitle,
  outcome,
} from "./game-tree.mjs";
import { tagText, comment } from "./pgn-serializer.mjs";
function fence(kind, body) {
  let len = Math.max(
    3,
    ...Array.from(body.matchAll(/`+/g), (x) => x[0].length + 1),
  );
  let f = "`".repeat(len);
  return f + kind + "\n" + body + "\n" + f;
}
function diagramBlock(n, marker = n.marker) {
  let d = displayMarker(n, marker || {});
  return Object.entries(d)
    .map(([k, v]) => k + ": " + v)
    .join("\n");
}
// Keep the source legible without changing the PGN serializer or stored notes.
// Each branch has its own move-pairing state. A diagram also ends a pair.
function publishMoves(root, tags, options, mark, onVariationDiagram) {
  let lines = [];
  let markedEnd = false;
  const addComment = (text) => {
    const clean = visibleComment(text);
    if (clean) lines.push(comment(clean));
  };
  const diagram = (node) => {
    if (mark && node.marker) {
      mark(lines.join("\n"), node);
      lines = [];
      return true;
    }
    return false;
  };
  function line(node, siblings, main) {
    let pair = false;
    while (node) {
      const white = node.parent.fen.split(" ")[1] === "w";
      const move = [node.move.san, ...node.nags.map((n) => "$" + n)].join(" ");
      addComment(node.before);
      if (!white && pair && !visibleComment(node.before))
        lines[lines.length - 1] += " " + move;
      else lines.push(movePrefix(node) + " " + move);
      if (node.resultEnd) {
        markedEnd = true;
        lines[lines.length - 1] += " " + outcome(tags.Result);
      }
      const opening = options.exportOpenings && openingNote(node);
      if (opening) addComment(opening.replace(/^([A-E]\d{2}) — /, "[$1] — "));
      addComment(node.after);
      // A side line is printed here, before its nested alternatives and
      // before the parent line resumes. Collect its diagrams in that order.
      const reference = !main && node.marker && onVariationDiagram;
      if (reference)
        addComment("See Diagram V" + onVariationDiagram(node) + ".");
      const alternatives = siblings ? node.parent.children.slice(1) : [];
      for (const alternative of alternatives) {
        const start = lines.length;
        line(alternative, false, false);
        lines[start] = "(" + lines[start];
        const end = lines.length - 1;
        if (lines[end].endsWith("\n")) lines.push(")");
        else lines[end] += ")";
      }
      const marked = main && diagram(node);
      if (node.resultEnd && node.children.length) {
        addComment(continuationTitle);
        const start = lines.length;
        line(node.children[0], true, false);
        lines[start] = "(" + lines[start];
        if (lines.at(-1).endsWith("\n")) lines.push(")");
        else lines[lines.length - 1] += ")";
        return;
      }
      pair =
        white &&
        !marked &&
        !reference &&
        !opening &&
        !visibleComment(node.after) &&
        !alternatives.length;
      node = node.children[0];
      siblings = true;
    }
  }
  addComment(root.after);
  diagram(root);
  line(root.children[0], true, true);
  if (markedEnd) return lines.join("\n");
  const result = tags.Result || "*";
  if (lines.length && /^\d+\./.test(lines.at(-1)))
    lines[lines.length - 1] += " " + result;
  else lines.push(result);
  return lines.join("\n");
}

function markdownParts(root, tags, options) {
  const parts = [];
  if (options.includeHeader) parts.push({ type: "game", text: tagText(tags) });
  const variationDiagrams = [];
  const remaining = publishMoves(
    root,
    tags,
    options,
    (text, node) => {
      if (text) parts.push({ type: "moves", text });
      parts.push({
        type: "chess",
        text: diagramBlock(node),
        data: displayMarker(node),
      });
    },
    (node) => variationDiagrams.push(node),
  );
  if (remaining) parts.push({ type: "moves", text: remaining });
  if (variationDiagrams.length) {
    parts.push({ type: "heading", text: "Variation diagrams" });
    for (const [index, n] of variationDiagrams.entries()) {
      const data = displayMarker(n);
      data.variation = "V" + (index + 1);
      data.caption = [moveName(n), data.caption].filter(Boolean).join(" — ");
      parts.push({
        type: "chess",
        data,
        text: Object.entries(data)
          .map(([k, v]) => k + ": " + v)
          .join("\n"),
      });
    }
  }
  return parts;
}
function markdown(root, tags, options) {
  return (
    "---\nfigurine: " +
    options.figurine +
    "\ncolumns: " +
    (options.twoColumns ? 2 : 1) +
    "\n---\n\n" +
    markdownParts(root, tags, options)
      .map((p) =>
        p.type === "heading" ? "## " + p.text : fence(p.type, p.text),
      )
      .join("\n\n") +
    "\n"
  );
}

export { publishMoves, fence, diagramBlock, markdownParts, markdown };
