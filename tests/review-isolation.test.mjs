import test from "node:test";
import assert from "node:assert/strict";
import { startReview } from "../src/viewer-engine.mjs";
import { parsePGN } from "../src/pgn-parser.mjs";
import { reviewNodes } from "../src/engine.mjs";

test("Viewer isolates live searches and suppresses only confirmed best moves", async (t) => {
  const game = parsePGN(
    "1. d4 d5 2. Bf4 Nf6 3. Nf3 Nc6 4. e3 a6 5. c3 Bf5 6. Bd3 Bxd3 7. Qxd3 e6 8. Nbd2 Bd6 9. Ne5 O-O 10. Ndf3 h6 11. h4 Ne4 12. g4 f6 13. Ng6 Re8 14. g5 Bxf4 15. Nxf4 fxg5 16. hxg5 hxg5 17. Ng6 Kf7 18. Nfe5+ Nxe5 19. Nxe5+ Ke7 20. f3 Nf6 21. Qg6 Kd6 22. Nf7+ Kc6 23. Nxd8+ Raxd8 24. Qxg7 Nd7 25. Qxg5 *",
  );
  const line = [game.root, ...reviewNodes(game.root, game.root, "main")];
  // Recorded Stockfish scores after resetting history for each position.
  const scores = {
    16: [22, 23],
    17: [20, 15],
    26: [27, 39],
    27: [30, 47],
    40: [389, 459],
    41: [-343, -349],
    42: [600, 662],
    48: [654, 619],
    49: [-583, -564],
  };
  const workers = [];
  globalThis.document = { getElementById: () => null };
  globalThis.Worker = class {
    commands = [];
    constructor() {
      workers.push(this);
    }
    terminate() {}
    postMessage(cmd) {
      this.commands.push(cmd);
      const reply = (data) => this.onmessage({ data });
      if (cmd === "uci") reply("uciok");
      if (cmd === "isready") reply("readyok");
      if (cmd.startsWith("position"))
        this.index = line.findIndex((n) => cmd === "position fen " + n.fen);
      if (cmd.startsWith("go")) {
        const cp = scores[this.index]?.[cmd === "go depth 20" ? 1 : 0] ?? 0;
        reply("info score cp " + cp);
        const best = { 40: "d3g6", 41: "e8g8", 48: "e1e2" }[this.index];
        reply(best ? "bestmove " + best + " ponder g6g5" : "bestmove");
      }
    }
  };
  t.after(() => {
    delete globalThis.Worker;
    delete globalThis.document;
  });
  for (const index of [17, 27, 41, 42, 49]) {
    const root = { ...line[index - 1], parent: null, children: [] };
    const move = { ...line[index], parent: root, children: [] };
    root.children = [move];
    const done = Promise.withResolvers();
    const flags = [],
      values = [];
    const review = startReview(
      root,
      () => root,
      { meter: true, diamonds: true, reviewDepth: "standard", threshold: 50 },
      (v) => values.push(v.cp),
      (n) => flags.push(n.move.san),
      () => done.reject(Error("meter failed")),
      {
        update() {},
        message(s) {
          if (s) done.reject(Error(s));
        },
        complete: done.resolve,
      },
    );
    review.run();
    await done.promise;
    review.stop();
    assert.deepEqual(flags, [17, 41].includes(index) ? [] : [move.move.san]);
    assert.deepEqual(values, [scores[index - 1][0]]);
  }
  assert.equal(workers.length, 10);
  for (const { commands } of workers) {
    const searches = commands.filter((c) => c.startsWith("go"));
    assert.ok(
      searches.every((c) => c === "go depth 12") ||
        !searches.includes("go depth 12"),
    );
    commands.forEach((c, i) => {
      if (c.startsWith("position"))
        assert.deepEqual(commands.slice(i - 2, i), ["ucinewgame", "isready"]);
    });
  }
});
