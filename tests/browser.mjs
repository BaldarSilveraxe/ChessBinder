import { chromium } from "playwright";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { resolve, extname } from "node:path";
import { pathToFileURL } from "node:url";
import assert from "node:assert/strict";
const types = {
  ".js": "application/javascript",
  ".html": "text/html",
  ".svg": "image/svg+xml",
  ".css": "text/css",
};
const server = createServer(async (req, res) => {
  const path =
    new URL(req.url, "http://localhost").pathname.slice(1) || "index.html";
  try {
    if (
      !/^[\w./-]+$/.test(path) ||
      path.includes("..") ||
      !types[extname(path)]
    )
      throw Error();
    const file = await readFile(path);
    res.setHeader("Content-Type", types[extname(path)]);
    res.end(file);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((done) => server.listen(0, "127.0.0.1", done));
const origin = "http://127.0.0.1:" + server.address().port + "/";
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM });
try {
  for (const url of [
    origin,
    pathToFileURL(resolve("dist/ChessBinder.html")).href,
  ]) {
    const page = await browser.newPage();
    page.setDefaultTimeout(10000);
    const errors = [],
      messages = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("dialog", async (d) => {
      messages.push(d.message());
      await d.accept();
    });
    await page.goto(url);
    const clean = async () =>
      assert(
        !(await page
          .locator("body")
          .innerText()
          .then((t) => t.includes("undefined"))),
      );
    await clean();
    async function editor(name) {
      await page.locator('nav a[href="#' + name + '"]').click();
      const f = page.frameLocator(
        'iframe[title="Chess' +
          name[0].toUpperCase() +
          name.slice(1) +
          ' — ChessBinder"]',
      );
      await f
        .locator("#annotations button")
        .first()
        .waitFor({ state: "attached" });
      return f;
    }
    await page.setViewportSize({ width: 1366, height: 768 });
    const a = await editor("annotator");
    assert(
      await a.locator("#after").evaluate((el) => {
        const box = el.getBoundingClientRect();
        return (
          box.height >= 70 &&
          box.bottom <= innerHeight &&
          box.bottom <= el.closest(".left").getBoundingClientRect().bottom
        );
      }),
      "Comment editor must fit on a laptop display",
    );
    const square = (name) => a.locator('[data-square="' + name + '"]');
    const focused = (locator) =>
      locator.evaluate((el) => el === document.activeElement);
    await a.locator("#tree [data-node]").first().press("Enter");
    assert(await focused(a.locator("#tree .move.selected")));
    await a.locator("#tree .move.selected").press("ArrowRight");
    assert(await focused(a.locator("#tree .move.selected")));
    await a.locator("#tree .move.selected").press("Home");
    assert.equal(await a.locator('#board [tabindex="0"]').count(), 1);
    await square("e2").press("Enter");
    assert(await focused(square("e2")));
    await page.keyboard.press("ArrowUp");
    await page.keyboard.press("ArrowUp");
    assert(await focused(square("e4")));
    await page.keyboard.press("Space");
    assert(await focused(square("e4")));
    assert.match(await a.locator("#tree .move.selected").innerText(), /e4/);
    await a.locator('[data-action="add-nag"]').click();
    await a.locator('#annotations [data-nag="144"]').press("Enter");
    assert(await focused(a.locator('[data-action="add-nag"]')));
    assert.match(await a.locator("#current-nags").innerText(), /\$144/);
    await a.locator("#diagram-button").click();
    await a.locator('[data-action="apply-diagram"]').click();
    assert(await focused(a.locator("#remove-diagram")));
    await a.locator("#remove-diagram").press("Enter");
    assert(await focused(a.locator("#diagram-button")));
    await square("e7").press("Enter");
    await page.keyboard.press("Escape");
    assert.equal(await a.locator("#board .target").count(), 0);
    await a.locator("#after").fill("Comment");
    await a.locator("#after").press("ArrowLeft");
    assert(await focused(a.locator("#after")));
    const action = (name) =>
      a
        .locator('[data-action="' + name + '"]')
        .first()
        .evaluate((b) => b.click());
    const game =
      '[White "Player A"]\n[Black "Player B"]\n[Result "*"]\n\n1. d4 $1 {Plan [%clk 0:05:00]} (1. e4 e5 (1... c5)) 1... Nf6 2. Bf4 *';
    async function load(text) {
      await action("paste-pgn");
      await a.locator("#paste-text").fill(text);
      await action("import-paste");
      await a.locator("#paste-dialog").waitFor({ state: "hidden" });
      await action("annotated");
      return a.locator("#output-text").textContent();
    }
    const fenGame = (fen) =>
      '[Variant "From Position"]\n[SetUp "1"]\n[FEN "' + fen + '"]\n\n*';
    await load(fenGame("7k/P7/8/8/8/8/8/7K w - - 0 1"));
    await action("headers");
    await action("apply-headers");
    assert(!(await a.locator("#headers-dialog").isVisible()));
    await square("a7").press("Enter");
    await square("a8").press("Enter");
    assert.equal(await a.locator("#promotion-choices button").count(), 4);
    assert(await focused(a.locator('[data-piece="q"]')));
    await page.keyboard.press("Escape");
    await a.locator("#promotion").waitFor({ state: "hidden" });
    assert.equal(await a.locator("#tree .move").count(), 1);
    await square("a7").press("Enter");
    await square("a8").press("Enter");
    await page.keyboard.press("n");
    await a
      .locator('#board [data-square="a8"][aria-label="a8 White n"]')
      .waitFor();
    assert(await focused(square("a8")));
    await load(fenGame("7k/8/8/8/8/8/p7/7K b - - 0 15"));
    await square("a2").click();
    await square("a1").click();
    await a.locator('#promotion [data-piece="r"]').click();
    await a.locator('#board [aria-label="a1 Black r"]').waitFor();
    const exported = await load(game);
    for (const tok of ["Player A", "$1", "Plan", "[%clk", "c5", "Bf4"])
      assert(exported.includes(tok));
    assert.equal(await load(exported), exported);
    await action("send-game");
    const m = page.frameLocator('iframe[title="ChessMarkdown — ChessBinder"]');
    await m.locator("#source").waitFor();
    const md = await (
      await page
        .locator('iframe[title="ChessMarkdown — ChessBinder"]')
        .elementHandle()
    ).contentFrame();
    await md.waitForFunction(() =>
      document.querySelector("#source").value.includes("Player A"),
    );
    const source = m.locator("#source");
    const first = await source.inputValue();
    assert(
      first.startsWith("---\nfigurine:") &&
        !first.includes("ChessMarkdown User Guide"),
    );
    assert.match(
      await m.locator("#status").innerText(),
      /Game inserted on page 1/,
    );
    await source.press("Control+z");
    assert((await source.inputValue()).includes("ChessMarkdown User Guide"));
    await editor("annotator");
    await action("send-position");
    assert((await source.inputValue()).startsWith("```chess"));
    await source.press("Control+z");
    assert((await source.inputValue()).includes("ChessMarkdown User Guide"));
    const edited = (await source.inputValue()) + "\nMy own notes\n";
    await source.fill(edited);
    await editor("annotator");
    await action("send-game");
    assert((await source.inputValue()).startsWith(edited));
    assert(
      !(await source.inputValue()).slice(edited.length).includes("figurine:"),
    );
    assert.match(
      await m.locator("#status").innerText(),
      /Game inserted on page [1-9]\d/,
    );
    assert(await m.locator(".preview-area").evaluate((el) => el.scrollTop > 0));
    await source.fill("");
    await editor("annotator");
    await action("send-position");
    assert((await source.inputValue()).includes("fen:"));
    assert.match(
      await m.locator("#status").innerText(),
      /Diagram inserted on page 1/,
    );
    const results = await md.evaluate(() => ChessMarkdown.runTests());
    assert(
      results.passed >= 44 && !results.failed,
      JSON.stringify(results.results.filter((t) => !t.passed)),
    );
    assert.deepEqual(
      await a.locator("#annotations button").allTextContents(),
      await m.locator("#annotations button").allTextContents(),
    );
    for (const frame of [a, m]) {
      const codes = await frame
        .locator("#annotations [data-nag]")
        .evaluateAll((nodes) => nodes.map((n) => Number(n.dataset.nag)));
      assert.equal(new Set(codes).size, 64);
      for (const n of [42, 43, 46, 47, 144]) assert(codes.includes(n));
    }
    await page.setViewportSize({ width: 340, height: 680 });
    await m.locator("#source").fill("Narrow screen");
    await md.waitForFunction(() =>
      document.querySelector("#status").textContent.includes("Print-ready SVG"),
    );
    assert(
      await m.locator("#status").evaluate((el) => {
        const r = el.getBoundingClientRect(),
          box = el.parentElement.getBoundingClientRect();
        return (
          r.bottom <= box.bottom + 1 &&
          r.right <= innerWidth + 1 &&
          el.scrollHeight <= el.clientHeight + 1
        );
      }),
      "status clipped",
    );
    await page.setViewportSize({ width: 1280, height: 800 });
    await editor("annotator");
    await action("send-position");
    await md.waitForFunction(() =>
      document.querySelector("#source").value.includes("fen:"),
    );
    await md.evaluate(() => {
      delete window.appendStudyText;
    });
    await editor("annotator");
    await action("send-game");
    assert(messages.at(-1).includes("Could not confirm"));
    await page.locator('nav a[href="#home"]').click();
    await clean();
    assert.deepEqual(errors, []);
    console.log(
      url,
      results.passed,
      "Markdown tests and integration checks passed",
    );
    await page.close();
  }
} finally {
  await browser.close();
  server.close();
}
