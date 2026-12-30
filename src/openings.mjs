import snapshot from "./openings.json" with { type: "json" };

// chess.js supplies the same legal en-passant field as the refresh script.
// Ignore only the halfmove clock and move number. Positions on a game node
// are immutable, while the user's editable annotation is always read live.
const matches = new WeakMap();
function match(node) {
  if (!matches.has(node)) {
    const key = node.fen.split(" ").slice(0, 4).join(" ");
    matches.set(node, snapshot.positions[key] || "");
  }
  return matches.get(node);
}

export function openingNote(node) {
  if (!node?.parent) return "";
  const label = match(node);
  if (!label || node.after.includes(label)) return "";
  // Don't repeat the same opening after a gap or on a transposition.
  for (let prior = node.parent; prior; prior = prior.parent) {
    const previous = match(prior);
    if (previous) return previous === label ? "" : label;
  }
  return label;
}
