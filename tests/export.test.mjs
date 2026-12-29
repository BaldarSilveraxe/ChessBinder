import test from "node:test";
import assert from "node:assert/strict";
import { printWithTitle, safeFilename } from "../src/export.mjs";
test("nonblocking print retains title until afterprint; printing failure restores it", () => {
  const doc = { title: "ChessPGN" },
    win = new EventTarget();
  let called = 0;
  win.print = () => {
    called++;
  };
  printWithTitle("Game", win, doc);
  assert.equal(doc.title, "Game");
  assert.equal(called, 1);
  win.dispatchEvent(new Event("afterprint"));
  assert.equal(doc.title, "ChessPGN");
  win.print = () => {
    throw Error("Print error");
  };
  assert.throws(() => printWithTitle("Other", win, doc));
  assert.equal(doc.title, "ChessPGN");
  assert.equal(safeFilename("example.chesspgn.md"), "example");
});
