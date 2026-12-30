import { openingNote } from "./openings.mjs";
import { markerData } from "./markers.mjs";
import { walk, mainline, moveName } from "./game-tree.mjs";
import { tagText, comment, nodeText, branchText } from "./pgn-serializer.mjs";
function fence(kind, body) {
  let len = Math.max(
    3,
    ...Array.from(body.matchAll(/`+/g), (x) => x[0].length + 1),
  );
  let f = "`".repeat(len);
  return f + kind + "\n" + body + "\n" + f;
}
function diagramBlock(n, marker = n.marker) {
  let d = markerData(n, marker || {});
  return Object.entries(d)
    .map(([k, v]) => k + ": " + v)
    .join("\n");
}
function markdownParts(root, tags, options) {
  const note = options.exportOpenings ? openingNote : undefined;
  let parts = [];
  if (options.includeHeader) parts.push({ type: "game", text: tagText(tags) });
  let buffer = [];
  function flush() {
    if (buffer.length) {
      parts.push({
        type: "moves",
        text: buffer.reduce(
          (line, part) =>
            line + (line && !part.startsWith("\n") ? " " : "") + part,
          "",
        ),
      });
      buffer = [];
    }
  }
  function mark(n) {
    flush();
    parts.push({ type: "chess", text: diagramBlock(n), data: markerData(n) });
  }
  if (root.after) buffer.push(comment(root.after));
  if (root.marker) mark(root);
  let n = root.children[0],
    prev = null;
  while (n) {
    // Give the publishing engine a break opportunity between full moves.
    const newLine = prev && n.parent.fen.split(" ")[1] === "w";
    buffer.push((newLine ? "\n" : "") + nodeText(n, prev, note));
    for (const sibling of n.parent.children.slice(1))
      buffer.push("(" + branchText(sibling, false, null, note) + ")");
    if (n.marker) {
      mark(n);
      prev = null;
    } else prev = n;
    n = n.children[0];
  }
  buffer.push(tags.Result || "*");
  flush();
  let other = [];
  walk(root, (n) => {
    if (n.marker && !mainline(n)) other.push(n);
  });
  if (other.length) {
    parts.push({ type: "heading", text: "Variation diagrams" });
    for (const n of other) {
      let data = markerData(n);
      data.caption = moveName(n) + " (variation) — " + data.caption;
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

export { fence, diagramBlock, markdownParts, markdown };
