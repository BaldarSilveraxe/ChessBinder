import test from "node:test";
import assert from "node:assert/strict";
import { Chess } from "chess.js";
import { analyzeBoard } from "../src/board-analysis.mjs";

for (const side of ["w", "b"]) {
  const other = side === "w" ? "b" : "w";
  const board = new Chess(side === "w"
    ? "1r3r1k/8/8/8/1N1R1N2/8/8/K7 w - - 0 1"
    : "k7/8/8/1n1r1n2/8/8/8/1R3R1K b - - 0 1");
  const rank = side === "w" ? "4" : "5";
  const guard = "d" + rank;
  const target = "b" + rank;
  const marks = (...types) => analyzeBoard(board, new Set(types.map(t => side + "-" + t)));
  test(side + ": highlight priority, sides, attacked targets and sole defenders", () => {
    assert.equal(marks().size, 0);
    assert.equal(marks("loose").get(guard), "loose");
    assert.equal(marks("under").size, 0);
    assert.equal(marks("over", "loose").get(guard), "over");
    assert.equal(analyzeBoard(board, new Set([other + "-over"])).has(guard), false);
    const attacker = "d" + (side === "w" ? "8" : "1");
    board.put({ color: other, type: "r" }, attacker);
    assert.equal(marks("loose", "under").get(guard), "under");
    assert.equal(marks("loose", "under", "over").get(guard), "over");
    board.put({ color: side, type: "p" }, side === "w" ? "a3" : "a6");
    assert.equal(marks("over").size, 0);
    board.remove(guard);
    assert.equal(marks("under").has(target), false);
    board.remove(side === "w" ? "a3" : "a6");
    assert.equal(marks("under").get(target), "under");
    assert.equal(marks("loose").has(side === "w" ? "a1" : "a8"), false);
  });
}
test("Pawns are targets and a king counts as a defender", () => {
  const chess = new Chess("7k/8/8/8/8/8/PP1P4/K7 w - - 0 1");
  assert.equal(analyzeBoard(chess, new Set(["w-loose"])).size, 0);
  const marks = analyzeBoard(chess, new Set(["w-loose", "loose-pawns"]));
  assert.deepEqual([...marks], [["d2", "loose"]]);
});
test("The pawn option respects side selection and leaves orange rings unchanged", () => {
  const chess = new Chess("7k/8/8/4p3/3P4/8/8/K7 w - - 0 1");
  for (const [side, square] of [["w", "d4"], ["b", "e5"]]) {
    const flags = new Set([side + "-loose"]);
    assert.equal(analyzeBoard(chess, flags).size, 0);
    flags.add("loose-pawns");
    assert.deepEqual([...analyzeBoard(chess, flags)], [[square, "loose"]]);
    flags.add(side + "-under");
    assert.equal(analyzeBoard(chess, flags).get(square), "under");
    flags.delete("loose-pawns");
    assert.equal(analyzeBoard(chess, flags).get(square), "under");
  }
});
test("A pawn can still be a potentially overloaded defender", () => {
  const chess = new Chess("2r1r2k/8/8/8/2N1N3/3P4/8/K7 w - - 0 1");
  assert.equal(analyzeBoard(chess, new Set(["w-over"])).get("d3"), "over");
});
