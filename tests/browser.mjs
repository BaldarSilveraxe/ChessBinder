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
    const a = await editor("annotator");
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
    const results = await md.evaluate(() => ChessMarkdown.runTests());
    assert(
      results.passed >= 44 && !results.failed,
      JSON.stringify(results.results.filter((t) => !t.passed)),
    );
    assert.deepEqual(
      await a.locator("#annotations button").allTextContents(),
      await m.locator("#annotations button").allTextContents(),
    );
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
