import { projectData, projectMarkdown } from "../src/project.mjs";
import { parsePGN } from "../src/pgn-parser.mjs";
import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
export async function testViewer(browser, origin) {
  for (const url of [
    origin + "chessviewer.html",
    pathToFileURL("dist/ChessViewer.html").href,
  ]) {
    const p = await browser.newPage({ viewport: { width: 1366, height: 768 } });
    const errors = [],
      requests = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("request", (r) => requests.push(r.url()));
    p.setDefaultTimeout(10000);
    await p.goto(url);
    await p.waitForSelector("#caption");
    const reload = async () => {
      await p.reload();
      await p.waitForSelector("#caption");
    };
    const click = (s) => p.locator(s).first().click();
    const paste = async (text) => {
      await click("#fileMenu summary");
      await click("#fileMenu #paste");
      await p.fill("#source", text);
      await click("#load");
      await p.locator("#importer").waitFor({ state: "hidden" });
      assert.equal(await p.innerText("#error"), "");
    };
    await p.keyboard.press("ArrowRight");
    assert.equal(await p.innerText("#caption"), "1. d4");
    await reload();
    assert.equal(await p.innerText("#caption"), "1. d4");
    await click("#book > .move:nth-of-type(3)");
    await p.waitForSelector(".badge");
    await click("details .ref");
    assert.match(await p.innerText("#reference"), /Diagram V1/);
    await p.keyboard.press("Escape");
    assert.equal(await p.innerText("#caption"), "2. Bf4");
    await click("details details .move");
    const at = async (name) =>
      assert.equal(await p.innerText("#caption"), name);
    await click("#next");
    await at("2... g6");
    assert.match(await p.innerText("#ending"), /parent variation/);
    await click("#next");
    await at("2... d5");
    await click("#next");
    await at("3. Bf4");
    await click("#next");
    await at("3. Bf4");
    await click("#next");
    await at("2. Bf4");
    await click("#prev");
    await at("3. Bf4");
    assert.equal(await p.locator("#controls button").count(), 4);
    assert.equal(await p.locator("#play,#delay,#pause,#back").count(), 0);
    await paste(
      "1. d4 {[%clk 0:03:00]} Nf6 2. Nf3 {Plan [%eval 0.18] [%cal Gf3e5] [%csl Rd4]} e6 *",
    );
    assert.deepEqual(await p.locator("#book .move").allTextContents(), [
      "1. d4",
      "Nf6",
      "2. Nf3",
      "2... e6",
    ]);
    assert.equal(await p.innerText("#book p"), "Plan");
    await click("#book .move:nth-of-type(3)");
    assert.equal(await p.locator("#board .board-arrow").count(), 1);
    assert.equal(await p.locator("#board .board-circle").count(), 1);
    await paste("1. e4 e5 (1... d6) 2. Nf3 *");
    assert.equal((await p.innerText("#book")).split("1... d6").length, 2);
    await click("#book summary");
    assert.equal(await p.locator("details .move").isVisible(), false);
    await click("#book summary");
    await click("details .move");
    await at("1... d6");
    await p.keyboard.press("ArrowRight");
    await at("1... d6");
    assert.match(await p.innerText("#ending"), /mainline/);
    assert.equal(await p.innerText("#next"), "↩");
    assert(await p.isVisible(".resume.pending"));
    await click("#prev");
    assert(await p.isHidden("#ending"));
    await at("1... d6");
    await p.keyboard.press("ArrowRight");
    await p.keyboard.press("ArrowRight");
    assert(await p.isHidden("#ending"));
    await at("1... e5");
    await click("#next");
    await at("2. Nf3");
    assert(await p.isDisabled("#next"));
    await p.keyboard.press("ArrowLeft");
    await click("#prev");
    await at("1... d6");
    await click(".resume");
    await at("1... e5");
    await click("#flip");
    await click("#prev");
    await click("#next");
    assert(!requests.some((s) => s.includes("stockfish")));
    const postgame = parsePGN("1. e4 e5 (1... c5) 2. Nf3 *");
    postgame.tags.Result = "1-0";
    postgame.root.children[0].resultEnd = true;
    await paste(projectMarkdown(projectData({ ...postgame, selected: postgame.root })));
    assert.equal(await p.innerText("#book .game-end"), "1–0");
    assert.match(await p.innerText("#book .continuation"), /Had the game continued…/);
    await click("#last");
    await at("1. e4");
    await click("#next");
    await at("1... e5 · Continuation");
    await reload();
    await at("1... e5 · Continuation");
    await click("#prev");
    await at("1. e4");
    const london = parsePGN("1. d4 d5 2. Bf4 Nf6 3. Nf3 *");
    const project = showOpenings => projectMarkdown(projectData({
      ...london, selected: london.root, options: { showOpenings, exportOpenings: !showOpenings },
    }));
    await paste(project(true));
    assert.deepEqual(await p.locator(".opening-note").allTextContents(), [
      "[A40] — Queen's Pawn Game",
      "[D00] — Queen's Pawn Game",
      "[D00] — Queen's Pawn Game: Accelerated London System",
      "[D02] — Queen's Pawn Game: London System",
    ]);
    assert.equal(await p.locator("#book .move").nth(1).innerText(), "1... d5");
    await click("#options");
    await p.uncheck("#showOpenings");
    await click("#settings .close");
    await p.locator(".opening-note").first().waitFor({state:"detached"});
    await reload();
    assert.equal(await p.locator(".opening-note").count(), 0);
    await paste(project(false));
    assert.equal(await p.locator(".opening-note").count(), 0);
    await paste("1. d4 {[A40] — Queen's Pawn Game} d5 (1... Nf6) *");
    await click("#options");
    await p.check("#showOpenings");
    await click("#settings .close");
    await p.waitForSelector("details .opening-note");
    assert.equal((await p.innerText("#book")).split("[A40]").length, 2);
    await click("#options");
    await p.check("#hide");
    await click("#settings .close");
    await p.locator(".opening-note").first().waitFor({state:"detached"});
    await click("#options");
    await p.uncheck("#hide");
    await p.uncheck("#showOpenings");
    await click("#settings .close");
    const game = parsePGN("1. e4 (1. d4) e5 *");
    const selected = game.root.children[1];
    selected.marker = { caption: "Central control", arrows: "d4e5" };
    await paste(
      projectMarkdown(projectData({ ...game, selected, orientation: "white" })),
    );
    assert.equal(await p.innerText("#caption"), "1. d4");
    await reload();
    await at("1. d4");
    await click(".ref");
    assert.equal(await p.innerText("figcaption"), "Central control");
    await p.keyboard.press("Escape");
    if (url.startsWith("http")) {
      const dialog = new Promise((resolve) =>
        p.context().once("dialog", async (d) => {
          resolve(d.message());
          await d.accept();
        }),
      );
      const opened = p.waitForEvent("popup");
      await click("#edit");
      const editor = await opened;
      const frame = editor.frameLocator("iframe");
      await frame
        .locator("#status")
        .filter({ hasText: "Opened viewer" })
        .waitFor({ timeout: 12000 });
      assert.match(await dialog, /Replace/);
      await editor.close();
    }
    await p.setViewportSize({ width: 375, height: 812 });
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await paste(
      '[White "A"]\n\n1. e4 *\n\n[White "B"]\n\n1. d4 d5 (1... Nf6) (1... e6) *',
    );
    await p.selectOption("#games", { index: 1 });
    await click("details .move");
    await click("#flip");
    await p.locator("#book summary").last().click();
    await p.waitForFunction(
      () =>
        JSON.parse(localStorage.getItem("chessViewer.bookmark.v1")).positions[1]
          .closed.length === 1,
    );
    await reload();
    assert.equal(
      await p.locator("#games").evaluate((el) => el.selectedIndex),
      1,
    );
    await at("1... Nf6");
    assert.equal(await p.innerText("#top"), "B");
    assert.equal(await p.locator("#book details:not([open])").count(), 1);
    await p.selectOption("#games", { index: 0 });
    await p.selectOption("#games", { index: 1 });
    await at("1... Nf6");
    await click("#fileMenu summary");
    p.once("dialog", (d) => d.accept());
    await click("#clearSession");
    await p
      .locator("#caption")
      .filter({ hasText: "Starting position" })
      .waitFor();
    await reload();
    assert(await p.isHidden("#games"));
    assert.match(await p.innerText("#names"), /Player One/);
    await paste("1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. O-O *");
    await click("#last");
    await click("#prev");
    await at("3... Bc5");
    assert.equal(
      await p.evaluate(() => {
        document.querySelector("#next").click();
        return document.querySelector("#board").getAnimations({ subtree: true })
          .length;
      }),
      2,
    );
    await p.setViewportSize({ width: 1280, height: 800 });
    await paste("1. f3 e5 2. g4 Qh4# *");
    await click("#last");
    await click("#options");
    for (const id of ["engine", "meter", "diamonds"]) await p.check("#" + id);
    assert.equal(await p.inputValue("#reviewDepth"), "standard");
    await p.selectOption("#reviewDepth", "quick");
    await click("#settings .close");
    await p.waitForSelector("#reviewProgress progress, .diamond:visible");
    await p.waitForSelector(".diamond:visible", { timeout: 60000 });
    assert.equal(await p.locator("#number,#numberValue").count(), 0);
    const symbol = p.locator("#evaluation .nag");
    assert.match(await symbol.getAttribute("aria-label"), /Black.*decisive/);
    await click("#first");
    assert.match(await symbol.getAttribute("aria-label"), /Drawish/);
    assert.equal(await p.locator("#fill").evaluate(el => el.style.transform), "translateY(50%)");
    await p.locator("#reviewProgress").filter({ hasText: "critical moment" }).waitFor();
    assert.match(await symbol.getAttribute("aria-label"), /Drawish/);
    await click("#last");
    await p.waitForSelector("#bar:not([aria-busy])");
    await click("#flip");
    assert.match(await symbol.getAttribute("aria-label"), /Black.*decisive/);
    await click("#options");
    await p.uncheck("#floating");
    await click("#settings .close");
    await p.locator("#evaluation").waitFor({ state: "hidden" });
    await p.waitForSelector("#bar:not([aria-busy])");
    assert(await p.isVisible("#bar"));
    assert(await p.isHidden("#evaluation"));
    const fill = p.locator("#bar div");
    const old = await fill.evaluate((el) => el.style.transform);
    await click("#first");
    assert(await p.isVisible("#bar"));
    await p.waitForFunction(
      (old) => document.querySelector("#bar div").style.transform !== old,
      old,
    );
    assert.notEqual(
      await fill.evaluate((el) => getComputedStyle(el).transitionDuration),
      "0s",
    );
    await p.emulateMedia({ reducedMotion: "reduce" });
    assert.equal(
      await fill.evaluate((el) => getComputedStyle(el).transitionDuration),
      "0s",
    );
    await click("#options");
    await p.check("#hide");
    await click("#settings .close");
    // The native dialog dispatches close on a later task, after the click.
    await p.locator("#bar").waitFor({ state: "hidden" });
    assert.equal(await p.locator(".diamond:visible,#bar:visible").count(), 0);
    assert.deepEqual(errors, []);
    await p.close();
    console.log(url, "viewer checks passed");
  }
}
