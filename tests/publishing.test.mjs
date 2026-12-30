import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { SHAPES, START_FEN, diagram } from "../src/shared/renderer.mjs";

const read = (path) => readFileSync(path, "utf8");
const notice = read("assets/cburnett/LICENSE.txt").trim();

test("starting position embeds all 12 pieces and the complete artwork notice", () => {
  const html = diagram({ fen: START_FEN }, 0);
  assert.equal(Object.keys(SHAPES).length, 12);
  for (const shape of Object.values(SHAPES)) assert.ok(html.includes(shape));
  assert.ok(html.replaceAll("&quot;", '"').includes(notice));
  assert.doesNotMatch(html, /undefined|mpchess/i);
});

test("publishing credits remain available in both editors and About", () => {
  for (const file of [
    "about.html",
    "chessannotator.html",
    "chessmarkdown.html",
    "THIRD_PARTY_LICENSES.txt",
  ]) {
    assert.ok(read(file).replaceAll("&quot;", '"').includes(notice), file);
  }
});

test("social preview matches the advertised image dimensions", () => {
  const png = readFileSync("assets/social.png");
  assert.equal(png.readUInt32BE(16), 1200);
  assert.equal(png.readUInt32BE(20), 630);
  assert.match(
    read("index.html"),
    /property="og:image" content="https:\/\/[^"]+\/assets\/social\.png"/,
  );
});
