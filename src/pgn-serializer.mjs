import { STR } from "./constants.mjs";
import { movePrefix } from "./game-tree.mjs";
function quote(s) {
  return String(s)
    .replace(/\\/g, "\\\\")
    .replace(/"/g, '\\"')
    .replace(/[\r\n]/g, " ");
}
function tagText(t) {
  const keys = [...STR, ...Object.keys(t).filter((k) => !STR.includes(k))];
  return keys
    .filter((k) => Object.hasOwn(t, k))
    .map((k) => "[" + k + ' "' + quote(t[k]) + '"]')
    .join("\n");
}
function comment(s) {
  if (!s) return "";
  // PGN braces cannot enclose a closing brace. Preserve semicolon-comment text
  // (including literal braces) by using line comments and a terminating newline.
  return s.includes("}")
    ? s
        .split(/\r?\n/)
        .map((line) => ";" + line + "\n")
        .join("")
    : "{" + s + "}";
}
function nodeText(n, prev = null, note) {
  const black = n.parent.fen.split(" ")[1] === "b";
  const needsNumber =
    !black ||
    prev !== n.parent ||
    Boolean(prev?.after || (prev && note?.(prev))) ||
    Boolean(n.before) ||
    Boolean(prev?.parent?.children.length > 1);
  return [
    needsNumber ? movePrefix(n) : "",
    comment(n.before),
    n.move.san,
    ...n.nags.map((x) => "$" + x),
    comment(note?.(n)),
    comment(n.after),
  ]
    .filter(Boolean)
    .join(" ");
}
function branchText(n, withSiblings = true, prev = null, note) {
  const parts = [];
  while (n) {
    parts.push(nodeText(n, prev, note));
    if (withSiblings)
      for (const sibling of n.parent.children.slice(1))
        parts.push("(" + branchText(sibling, false, null, note) + ")");
    if (n.resultEnd) break;
    prev = n;
    n = n.children[0];
    withSiblings = true;
  }
  return parts.join(" ");
}
function movetext(root, tags, note) {
  return [
    comment(root.after),
    root.children.length ? branchText(root.children[0], true, null, note) : "",
    tags.Result || "*",
  ]
    .filter(Boolean)
    .join(" ");
}
function annotatedPGN(root, tags, note) {
  return tagText(tags) + "\n\n" + movetext(root, tags, note) + "\n";
}
function rawPGN(root, tags) {
  let line = [],
    n = root.children[0],
    prev = null;
  while (n) {
    let turn = n.parent.fen.split(" ")[1];
    if (turn === "w" || !prev) line.push(movePrefix(n));
    line.push(n.move.san);
    if (n.resultEnd) break;
    prev = n;
    n = n.children[0];
  }
  line.push(tags.Result || "*");
  return tagText(tags) + "\n\n" + line.join(" ") + "\n";
}

export {
  tagText,
  comment,
  nodeText,
  branchText,
  movetext,
  annotatedPGN,
  rawPGN,
};
