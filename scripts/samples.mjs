import { mkdirSync, writeFileSync, rmSync } from "node:fs";
import { starter } from "../src/markdown/starter.mjs";
import { EXAMPLE, DEFAULT_OPTIONS } from "../src/constants.mjs";
import { parsePGN } from "../src/pgn-parser.mjs";
import { projectData, projectMarkdown } from "../src/project.mjs";
import { validatedMarker } from "../src/markers.mjs";
import { lastFrom } from "../src/game-tree.mjs";
const dir = "dist/samples/";
mkdirSync(dir, { recursive: true });
// Remove obsolete build outputs before packaging London.*.
for (const suffix of ["md", "chesspgn.md"])
  rmSync(dir + "London." + suffix, { force: true });
const game = parsePGN(EXAMPLE);
const [bishop, knight] = game.root.children[0].children[0].children;
bishop.marker = validatedMarker(bishop, {
  caption: "The bishop is outside the pawn chain.",
  circles: "f4",
  arrows: "e2e3,f4c7",
});
const reply = knight.children[0];
reply.marker = validatedMarker(reply, {
  caption: "White can still play Bf4.",
  arrows: "c1f4",
});
const end = lastFrom(bishop);
end.marker = validatedMarker(end, {
  caption: "How can White support d4?",
  arrows: "c5d4:#c0392b,c2c3",
});
const data = projectData({
  ...game,
  selected: bishop,
  options: DEFAULT_OPTIONS,
  orientation: "white",
  filename: "London",
});
for (const [suffix, content] of [
  ["cbmd", starter],
  ["pgn", EXAMPLE],
  ["cbpgn", projectMarkdown(data)],
])
  writeFileSync(dir + "London." + suffix, content + "\n");
