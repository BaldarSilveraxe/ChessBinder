// Manual maintenance only. A normal build never contacts Lichess or GitHub.
import { Chess } from "chess.js";
import { readFile, writeFile, rename } from "node:fs/promises";
import { join } from "node:path";
const [revision, directory] = process.argv.slice(2);
if (!/^[a-f0-9]{40}$/.test(revision))
  throw Error(
    "Usage: npm run update-openings -- <full upstream commit SHA> [local TSV directory]",
  );
const source = "lichess-org/chess-openings";
const positions = {};
for (const volume of "abcde") {
  const file = volume + ".tsv";
  let text;
  if (directory) text = await readFile(join(directory, file), "utf8");
  else {
    const response = await fetch(
      "https://raw.githubusercontent.com/" +
        source +
        "/" +
        revision +
        "/" +
        file,
    );
    if (!response.ok) throw Error(file + ": HTTP " + response.status);
    text = await response.text();
  }
  const [header, ...rows] = text.trimEnd().split(/\r?\n/);
  if (header !== "eco\tname\tpgn" || !rows.length)
    throw Error("Invalid " + file);
  for (const row of rows) {
    const [eco, name, moves, extra] = row.split("\t");
    if (
      !/^[A-E]\d\d$/.test(eco) ||
      eco[0] !== volume.toUpperCase() ||
      !name ||
      /[{}]/.test(name) ||
      !moves ||
      extra !== undefined
    )
      throw Error("Invalid opening: " + row);
    const board = new Chess();
    for (const san of moves.replace(/\d+\./g, "").trim().split(/\s+/))
      board.move(san);
    const key = board.fen().split(" ").slice(0, 4).join(" ");
    const label = eco + " — " + name;
    if (positions[key] && positions[key] !== label)
      throw Error("Conflict: " + positions[key] + " / " + label);
    positions[key] = label;
  }
}
const data = {
  source,
  revision,
  retrieved: new Date().toISOString().slice(0, 10),
  license: "CC0-1.0",
  positions,
};
const output = new URL("../src/openings.json", import.meta.url);
const temp = new URL(output.href + ".tmp");
await writeFile(temp, JSON.stringify(data, null, 2) + "\n");
await rename(temp, output);
console.log(Object.keys(positions).length, "opening positions");
