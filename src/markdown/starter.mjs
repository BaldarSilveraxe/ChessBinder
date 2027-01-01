export const starter = [
  "# The London System",
  "",
  "## Get the bishop out first",
  "",
  "White wants to play e3 to support the pawn on d4. Before closing the diagonal from c1, give the dark-squared bishop a job on f4.",
  "",
  "```moves",
  "1. d4 Nf6",
  "2. Bf4 $1",
  "{From f4 the bishop watches e5 and points toward c7.}",
  "(2. Nf3 d5 3. Bf4 {White can reach the same setup a move later.})",
  "```",
  "",
  "```chess",
  "fen: rnbqkb1r/pppppppp/5n2/8/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq - 2 2",
  "size: 340",
  "circles: f4",
  "arrows: f4c7, e2e3",
  "caption: After 2.Bf4, the e-pawn can advance without blocking the bishop.",
  "```",
  "",
  "**Try it.** Trace the bishop’s path from c1 to f4. Which square would a pawn on e3 occupy along that path?",
  "",
  "\\pagebreak",
  "",
  "## When Black challenges the center",
  "",
  "```moves",
  "2... d5 3. e3 e6",
  "4. Nf3 c5",
  "{Black attacks d4. Which white pawn can reinforce it?}",
  "```",
  "",
  "```chess",
  "fen: rnbqkb1r/pp3ppp/4pn2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq - 0 5",
  "size: 350",
  "arrows: c5d4:red, c2c3, c3d4",
  "highlight: d4",
  "caption: White to move. Compare the two arrows pointing at d4.",
  "```",
  "",
  "**One answer is 5.c3.** The pawns on c3 and e3 both support d4. White can develop the queen’s knight to d2, then play Bd3 and castle.¹",
  "",
  "---",
  "",
  "¹ The knight cannot use c3 once the pawn occupies it. That is one reason d2 is such a useful square in the London.",
].join("\n");

export function previewDelay(length) {
  return length < 5000
    ? 250
    : length < 20000
      ? 500
      : length < 50000
        ? 800
        : 1200;
}
