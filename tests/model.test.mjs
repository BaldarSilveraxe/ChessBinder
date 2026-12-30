import test from "node:test";
import assert from "node:assert/strict";
import { parsePGN, headerRead } from "../src/pgn-parser.mjs";
import { annotatedPGN, rawPGN } from "../src/pgn-serializer.mjs";
import { findKey, key, markerList } from "../src/game-tree.mjs";
import { validatedMarker } from "../src/markers.mjs";
import { markdown } from "../src/chessmarkdown.mjs";
import {
  projectData,
  projectMarkdown,
  parseProjectMarkdown,
  validateProject,
} from "../src/project.mjs";
import { DEFAULT_OPTIONS, EXAMPLE } from "../src/constants.mjs";

const canonical = (n) => ({
  fen: n.fen,
  move: n.move,
  before: n.before,
  after: n.after,
  nags: n.nags,
  marker: n.marker,
  children: n.children.map(canonical),
});
const fixtures = [
  EXAMPLE,
  '[Event "A \\"quoted\\" name"]\n[Site "C:\\\\Games"]\n[White "Player, A"]\n[Black "Player B"]\n[Annotator "Tester"]\n[Result "*"]\n\n{Game introduction} 1. {White plans} e4! $14 {[%clk 0:10:00]} (1. {Another plan} d4 $5 d5 (1... Nf6 $10) 2. c4) {After variation} 1... {Black plans} e5 $0 2. Nf3 Nc6 3. Bb5 a6 *',
  '[SetUp "1"]\n[FEN "4k3/8/8/8/8/8/8/4K3 b - - 0 17"]\n[Result "*"]\n\n17... {Black moves first} Kd7 $9 (17... Kf7 $255 {Other direction}) 18. Kd2 *',
  '[Result "*"]\n\n1. e4 ;A comment contains } and { and $255\n(1. d4 ;a different } comment\n d5) 1... {Black chooses a reply} e5 ;Another comment }\n2. Nf3 *',
  '[Result "*"]\n\n1. e4 e5 2. Nf3 Nc6 (2... Nf6 3. Nxe5) (2... Nf6 3. d4) 3. Bb5 a6 *',
  '[SetUp "1"]\n[FEN "4k3/P7/8/8/8/8/8/4K3 w - - 0 1"]\n[Result "*"]\n\n1. a8=Q+ $1 (1. a8=N $5) *',
  '[Result "1-0"]\n\n1. e4 e5 2. Nf3 Nc6 1-0 {Postgame note}',
];
for (const [i, pgn] of fixtures.entries())
  test("PGN semantic round trip " + (i + 1), () => {
    const a = parsePGN(pgn),
      out = annotatedPGN(a.root, a.tags),
      b = parsePGN(out);
    assert.deepEqual(canonical(b.root), canonical(a.root));
    assert.deepEqual({ ...b.tags }, { ...a.tags });
    assert.equal(annotatedPGN(b.root, b.tags), out);
  });
test("mainline raw PGN excludes NAGs, comments and branch moves", () => {
  const p = parsePGN(EXAMPLE);
  const out = rawPGN(p.root, p.tags);
  assert.equal(
    headerRead(out).movetext.trim(),
    "1. d4 Nf6 2. Bf4 d5 3. e3 e6 4. Nf3 c5 *",
  );
});
test("native Markdown and legacy JSON preserve settings, IDs by path, annotations and both kinds of marker", () => {
  const p = parsePGN(EXAMPLE),
    main = p.root.children[0].children[0].children[0],
    variation = main.parent.children[1];
  main.marker = validatedMarker(main, {
    caption: "Mainline",
    orientation: "black",
    coordinates: false,
    size: 300,
    arrows: "g1f3:#ff0000",
  });
  variation.marker = validatedMarker(variation, {
    caption: "Variation",
    orientation: "white",
    coordinates: true,
    size: 235,
  });
  const opts = {
      ...DEFAULT_OPTIONS,
      figurine: false,
      twoColumns: true,
      spellcheckComments: false,
    },
    data = projectData({
      root: p.root,
      tags: p.tags,
      selected: variation,
      orientation: "black",
      options: opts,
      filename: "Test",
    });
  for (const restoredData of [
    JSON.parse(JSON.stringify(data)),
    parseProjectMarkdown(projectMarkdown(data)),
  ]) {
    const q = validateProject(restoredData);
    assert.deepEqual(canonical(q.root), canonical(p.root));
    assert.equal(key(findKey(restoredData.selected, q.root)), key(variation));
    assert.deepEqual(restoredData.options, opts);
    assert.equal(restoredData.orientation, "black");
    assert.deepEqual(markerList(q.root), markerList(p.root));
  }
  const md = markdown(p.root, p.tags, opts);
  assert.ok(md.includes("caption: Mainline"));
  assert.ok(md.includes("## Variation diagrams"));
  assert.ok(md.includes("columns: 2"));
  assert.ok(!annotatedPGN(p.root, p.tags).includes("caption: Mainline"));
});
test("invalid moves, malformed PGN and unmatched or duplicate markers are rejected", () => {
  assert.throws(() => parsePGN("1. e4 e5 2. Jxk4 *"), /Illegal/);
  assert.throws(() => parsePGN("1. e4 (1. d4 *"), /variation/);
  assert.throws(() => parsePGN('[Result "1-0"]\n\n1. e4 *'), /Result/);
  const p = parsePGN(EXAMPLE),
    n = p.root.children[0];
  n.marker = validatedMarker(n, { caption: "test" });
  const data = projectData({
    root: p.root,
    tags: p.tags,
    selected: n,
    orientation: "white",
    options: DEFAULT_OPTIONS,
    filename: "test",
  });
  assert.throws(
    () =>
      validateProject({
        ...data,
        markers: [{ ...data.markers[0], fen: "wrong" }],
      }),
    /cannot be matched/,
  );
  assert.throws(
    () =>
      validateProject({ ...data, markers: [data.markers[0], data.markers[0]] }),
    /duplicate/,
  );
});

test("PGN separated and Unicode move indicators retain comments and legality", () => {
  for (const dots of ["1. ...", "1. …", "1…", "1...", "...", "…"]) {
    const game = parsePGN("1. e4 {x} " + dots + " e5 *");
    const white = game.root.children[0];
    assert.equal(white.after, "x");
    assert.equal(white.children[0].move.san, "e5");
  }
  assert.throws(() => parsePGN("1. e4 1. ... e4 *"));
});
test("From Position needs a valid FEN and respects the side to move", () => {
  const tags =
    '[Variant "From Position"]\n[SetUp "1"]\n[FEN "7k/8/8/8/8/8/p7/7K b - - 0 15"]';
  const game = parsePGN(tags + "\n\n15. ... a1=N *");
  assert.equal(game.root.children[0].move.san, "a1=N");
  assert.equal(
    parsePGN(annotatedPGN(game.root, game.tags)).tags.Variant,
    "From Position",
  );
  assert.throws(() => parsePGN('[Variant "From Position"]\n\n*'), /FEN/);
  assert.throws(() => parsePGN('[Variant "From Position"]\n[FEN "bad"]\n\n*'));
  assert.throws(
    () => parsePGN(tags.replace("From Position", "Chess960") + "\n\n*"),
    /standard chess/,
  );
});
