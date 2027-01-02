// Geometric attacks include pinned pieces. No judgment about exchange value.
export function analyzeBoard(chess, enabled) {
  const marks = new Map();
  if (!enabled.size) return marks;
  const duties = new Map();
  for (const piece of chess.board().flat()) {
    if (!piece || piece.type === "k") continue;
    const { color, square } = piece;
    const defenders = chess.attackers(square, color);
    const attacks = chess.attackers(square, color === "w" ? "b" : "w").length;
    if (
      !defenders.length &&
      enabled.has(color + "-loose") &&
      (piece.type !== "p" || enabled.has("loose-pawns"))
    )
      marks.set(square, "loose");
    if (attacks > defenders.length && enabled.has(color + "-under"))
      marks.set(square, "under");
    if (attacks && defenders.length === 1 && enabled.has(color + "-over")) {
      const guard = defenders[0];
      if (chess.get(guard).type !== "k")
        duties.set(guard, (duties.get(guard) || 0) + 1);
    }
  }
  for (const [square, count] of duties)
    if (count >= 2) marks.set(square, "over");
  return marks;
}
