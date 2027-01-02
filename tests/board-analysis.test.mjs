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
  const marks = analyzeBoard(chess, new Set(["w-loose"]));
  assert.deepEqual([...marks], [["d2", "loose"]]);
});
