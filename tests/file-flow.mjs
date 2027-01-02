import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

export async function testFiles(browser, origin) {
  for (const url of [
    origin,
    pathToFileURL(resolve("dist/ChessBinder.html")).href,
  ]) {
    const page = await browser.newPage({
      viewport: { width: 1366, height: 768 },
    });
    page.setDefaultTimeout(15000);
    // Keep coverage of the download and file-input fallback in Chromium.
    await page.addInitScript(() => {
      window.showOpenFilePicker = window.showSaveFilePicker = window.showDirectoryPicker = undefined;
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("dialog", (d) =>
      d.type() === "prompt" ? d.accept("London.md") : d.accept(),
    );
    await page.goto(url);
    async function tool(name) {
      await page.click('nav a[href="#' + name.toLowerCase() + '"]');
      return page.frameLocator(
        'iframe[title="Chess' + name + ' — ChessBinder"]',
      );
    }
    async function download(button, name) {
      const pending = page.waitForEvent("download");
      await button.click();
      const file = await pending;
      assert.equal(file.suggestedFilename(), name);
      return {
        name,
        mimeType: "text/plain",
        buffer: await readFile(await file.path()),
      };
    }
    async function checkMenu(frame, groups, native) {
      const menu = frame.locator("details.file-menu").first();
      const summary = menu.locator("summary");
      await summary.click();
      assert.equal(await summary.innerText(), "File");
      assert.deepEqual(await menu.locator(".file-group").allTextContents(), groups);
      for (const [label, extension] of [["Import PGN", ".pgn"], native]) {
        if (!(await menu.evaluate((el) => el.open))) await summary.click();
        const command = menu.locator("button").filter({ hasText: label });
        assert.equal(await command.getAttribute("data-ext"), extension);
        const pending = page.waitForEvent("filechooser");
        await command.click();
        const picker = await pending;
        const accept = await picker.element().getAttribute("accept");
        assert.equal(accept.split(",")[0], extension);
        await picker.setFiles([]);
      }
    }
    const editorGroups = ["New", "Open", "Import", "Save", "Export", "Other"];
    const studyCommand = ["Open Study", ".cbpgn"];
    async function pick(frame, command, file) {
      await frame.locator("details.file-menu summary").first().click();
      const chooser = page.waitForEvent("filechooser");
      await frame.locator(command).click();
      await (await chooser).setFiles(file);
    }
    const legacy = {
      name: "legacy.pgn",
      mimeType: "text/plain",
      buffer: Buffer.from('[White "Müller"]\n\n1. e4 *', "latin1"),
    };
    const a = await tool("Annotator");
    await checkMenu(a, editorGroups, studyCommand);
    await a.locator("summary").filter({ hasText: /^Game$/ }).click();
    await a.locator('.file-panel [data-action="headers"]').waitFor();
    await a.locator("summary").filter({ hasText: /^Game$/ }).click();
    await a
      .locator("#file")
      .setInputFiles({
        name: "London.chesspgn.md",
        mimeType: "text/plain",
        buffer: await readFile("dist/samples/London.cbpgn"),
      });
    await a.locator("#docname").filter({ hasText: "London" }).waitFor();
    const study = await download(a.locator(".save-study"), "London.cbpgn");
    await a
      .locator(".output-menu summary")
      .filter({ hasText: "Export" })
      .click();
    const lesson = await download(
      a.locator('.output-menu [data-action="save-md"]'),
      "London.cbmd",
    );
    await a
      .locator("#file")
      .setInputFiles({ ...study, name: "Reopened.cbpgn" });
    await a.locator("#docname").filter({ hasText: "Reopened" }).waitFor();
    const viewer = await tool("Viewer");
    await page.setViewportSize({ width: 375, height: 740 });
    assert.equal(await viewer.locator("header > button#paste").count(), 0);
    await viewer.locator("#fileMenu #paste").waitFor({ state: "attached" });
    assert.equal(await viewer.locator("#fileMenu").evaluate((el) => getComputedStyle(el).borderLeftWidth), "0px");
    await checkMenu(viewer, ["Open", "Import", "Other"], studyCommand);
    await page.setViewportSize({ width: 1366, height: 768 });
    await viewer.locator("#file").setInputFiles(study);
    await viewer.locator("#book .ref").nth(2).waitFor({ state: "attached" });
    await pick(viewer, "#importPgn", legacy);
    await viewer.locator("#names").filter({ hasText: "Müller" }).waitFor();
    await viewer.locator(".file-notice").filter({ hasText: "Windows-1252" }).waitFor();
    await pick(viewer, "#importPgn", { ...legacy, buffer: Buffer.from("hello there") });
    const failure = viewer.locator(".file-error");
    await failure.locator("p").filter({ hasText: "doesn't look like a PGN" }).waitFor();
    assert.doesNotMatch(await failure.innerText(), /rnbqkbnr/);
    await failure.locator("summary").click();
    assert.match(await failure.innerText(), /hello/);
    await failure.locator("button").click();
    assert.match(await viewer.locator("#names").innerText(), /Müller/);
    const m = await tool("Markdown");
    await checkMenu(m, editorGroups, ["Import Study", ".cbpgn"]);
    await m.locator("#load").setInputFiles(lesson);
    const source = m.locator("#source");
    const waitFor = async (text) =>
      source.evaluate(
        (el, s) =>
          new Promise((ok, fail) => {
            const started = Date.now();
            function check() {
              if (el.value.includes(s)) ok();
              else if (Date.now() - started > 8000) fail(Error(s));
              else setTimeout(check, 40);
            }
            check();
          }),
        text,
      );
    await waitFor("How can White support d4?");
    await source.fill("# Notes");
    for (const wrong of [study, legacy]) {
      await m.locator("#load").setInputFiles(wrong);
      await m.locator(".file-error p").filter({ hasText: "Import" }).waitFor();
      await m.locator(".file-error button").click();
      assert.equal(await source.inputValue(), "# Notes");
    }
    await m.locator("#importGames").setInputFiles(study);
    await waitFor("How can White support d4?");
    assert.match(await source.inputValue(), /^# Notes/);
    assert.doesNotMatch(
      await source.inputValue(),
      /ChessPGNMarkdown|figurine: true/,
    );
    await pick(m, "#importPgn", {
        name: "more.pgn",
        mimeType: "text/plain",
        buffer: Buffer.from("1. e4 {My imported comment} *"),
      });
    await waitFor("My imported comment");
    await m
      .locator("summary")
      .filter({ hasText: /^File$/ })
      .click();
    const saved = await download(m.locator("#save"), "London.cbmd");
    assert.equal(saved.buffer.toString(), await source.inputValue());
    await m
      .locator("#load")
      .setInputFiles({
        name: "Old.md",
        mimeType: "text/markdown",
        buffer: Buffer.from("# Legacy document"),
      });
    await waitFor("Legacy document");
    await m.locator("#load").setInputFiles(saved);
    await waitFor("My imported comment");
    assert.equal(await source.inputValue(), saved.buffer.toString());
    await m.locator("summary").filter({ hasText: /^File$/ }).click();
    await m.locator("#newDocument").click();
    assert.equal(await source.inputValue(), "");
    assert.deepEqual(errors, []);
    await page.close();
    console.log(url, "file workflow passed");
  }
}
