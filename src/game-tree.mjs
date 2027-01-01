let nextId = 0;
function node(fen, parent = null, move = null) {
  return {
    id: nextId++,
    fen,
    parent,
    move,
    children: [],
    before: "",
    after: "",
    nags: [],
    marker: null,
  };
}
function movePrefix(n) {
  if (!n.parent) return "";
  const p = n.parent.fen.split(" ");
  return p[5] + (p[1] === "w" ? "." : "...");
}
function moveName(n) {
  return n.parent ? movePrefix(n) + " " + n.move.san : "Starting position";
}
function turnCaption(fen) {
  return fen.split(" ")[1] === "w" ? "White to move" : "Black to move";
}
function walk(n, fn) {
  const stack = [n];
  while (stack.length) {
    const x = stack.pop();
    fn(x);
    for (let i = x.children.length - 1; i >= 0; i--) stack.push(x.children[i]);
  }
}
function key(n) {
  const steps = [];
  while (n.parent) {
    const peers = n.parent.children.filter((x) => x.move.san === n.move.san);
    steps.push(n.move.san + ":" + peers.indexOf(n));
    n = n.parent;
  }
  return (
    "root" +
    steps
      .reverse()
      .map((x) => "/" + x)
      .join("")
  );
}
function findKey(k, root) {
  if (typeof k !== "string" || !root) return null;
  const steps = k.split("/");
  if (steps.shift() !== "root") return null;
  let n = root;
  for (const step of steps) {
    const match = step.match(/^(.*):(\d+)$/);
    if (!match) return null;
    n = n.children.filter((x) => x.move.san === match[1])[Number(match[2])];
    if (!n) return null;
  }
  return n;
}
function markerList(root) {
  let a = [];
  walk(root, (n) => {
    if (n.marker) a.push({ path: key(n), fen: n.fen, marker: { ...n.marker } });
  });
  return a;
}
function mainline(n) {
  while (n.parent) {
    if (n !== n.parent.children[0]) return false;
    n = n.parent;
  }
  return true;
}
export function markedResult(root) {
  for (let n = root.children[0]; n; n = n.children[0])
    if (n.resultEnd) return n;
  return null;
}
export function isContinuation(node) {
  for (let n = node.parent; n; n = n.parent) if (n.resultEnd) return true;
  return false;
}
export function outcome(result) {
  return { "1-0": "1–0", "0-1": "0–1", "1/2-1/2": "½–½" }[result] || "*";
}
export const continuationTitle = "Had the game continued…";

function lastFrom(n) {
  while (n.children.length) n = n.children[0];
  return n;
}
export {
  node,
  movePrefix,
  moveName,
  turnCaption,
  walk,
  key,
  findKey,
  markerList,
  mainline,
  lastFrom,
};
