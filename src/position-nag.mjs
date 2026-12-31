// Stockfish scores are relative to the side to move. A zero mate
// distance means that side has already been checkmated.
export function positionNag(score, side) {
  if (score.mate !== undefined)
    return (score.mate > 0 ? side : -side) > 0 ? 18 : 19;
  const cp = score.cp * side;
  const magnitude = Math.abs(cp);
  if (magnitude <= 35) return 10;
  const white = magnitude <= 100 ? 14 : magnitude < 300 ? 16 : 18;
  return white + (cp < 0 ? 1 : 0);
}
