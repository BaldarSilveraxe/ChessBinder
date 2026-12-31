import test from "node:test";
import assert from "node:assert/strict";
import { positionNag } from "../src/position-nag.mjs";
test("Viewer position symbols cover every boundary from either side", () => {
  for (const side of [-1, 1]) {
    for (const [cp, code] of [
      [0, 10],
      [35, 10],
      [36, 14],
      [100, 14],
      [101, 16],
      [299, 16],
      [300, 18],
      [1000, 18],
    ]) {
      assert.equal(positionNag({ cp: cp * side }, side), code);
      assert.equal(
        positionNag({ cp: -cp * side }, side),
        code === 10 ? 10 : code + 1,
      );
    }
    assert.equal(positionNag({ mate: side * 3 }, side), 18);
    assert.equal(positionNag({ mate: -side * 3 }, side), 19);
    assert.equal(positionNag({ mate: 0 }, side), side === 1 ? 19 : 18);
  }
});
