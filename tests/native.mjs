import assert from "node:assert/strict";

// Substitute the operating system dialogs only. Chromium supplies real private
// file handles, writable streams, structured cloning and IndexedDB persistence.
export async function testNative(browser, origin) {
  const p = await browser.newPage();
  p.setDefaultTimeout(12000);
  p.on("dialog", d => d.accept());
  const errors = [];
  p.on("pageerror", e => errors.push(e.message));
  await p.addInitScript(() => {
    window.chosen = "First.cbmd";
    window.calls = [];
    window.directory = async () =>
      (await navigator.storage.getDirectory()).getDirectoryHandle("Lessons", { create: true });
    window.file = async name => (await window.directory()).getFileHandle(name, { create: true });
    window.showDirectoryPicker = window.directory;
    window.showSaveFilePicker = async options => {
      window.calls.push(options.startIn?.name);
      if (!window.chosen) throw new DOMException("Cancelled", "AbortError");
      return window.file(window.chosen);
    };
    window.showOpenFilePicker = async () => [await window.file(window.chosen)];
    FileSystemHandle.prototype.requestPermission = async () => window.deny ? "denied" : "granted";
  });
  const click = selector => p.locator(selector).first().click();
  async function menu(selector) {
    await click(".file-menu summary");
    await click(selector);
  }
  async function saved(name) {
    await p.locator(".file-notice").filter({ hasText: "Saved " + name }).waitFor().catch(async e => { console.log(errors, await p.locator(".file-notice,dialog[open]").allTextContents()); throw e; });
    await p.waitForFunction(() => !document.getElementById("recentFiles").hasAttribute("aria-busy"));
    await p.evaluate(() => document.querySelector(".file-notice")?.remove());
  }
  const contents = name => p.evaluate(async n => (await (await window.file(n)).getFile()).text(), name);
  await p.goto(origin + "chessmarkdown.html");
  await p.getByText("Options", { exact: true }).first().click();
  await click("#workingFolder");
  await p.getByText("Select Folder…", { exact: true }).click();
  await p.getByText("Working folder: Lessons", { exact: true }).waitFor();
  await p.fill("#source", "# First");
  await menu("#save");
  await saved("First.cbmd");
  assert.equal(await contents("First.cbmd"), "# First");
  await p.evaluate(() => { window.chosen = null; });
  await menu("#saveAs");
  await p.waitForFunction(() => window.calls.length === 2);
  await p.waitForFunction(() => !document.getElementById("recentFiles").hasAttribute("aria-busy"));
  await p.fill("#source", "# Second");
  await p.keyboard.press("Control+s");
  await saved("First.cbmd");
  assert.deepEqual(await p.evaluate(() => window.calls), ["Lessons", "Lessons"]);
  await p.evaluate(() => { window.chosen = "Copy.cbmd"; });
  await menu("#saveAs");
  await saved("Copy.cbmd");
  await p.fill("#source", "# Third");
  await p.keyboard.press("Control+s");
  await saved("Copy.cbmd");
  assert.equal(await contents("First.cbmd"), "# Second");
  assert.equal(await contents("Copy.cbmd"), "# Third");
  await p.evaluate(async () => {
    const writer = await (await window.file("Copy.cbmd")).createWritable();
    await writer.write("# Other");
    await writer.close();
  });
  await menu("#save");
  await p.getByText(/changed outside ChessBinder/).waitFor();
  await click(".file-error button");
  assert.equal(await contents("Copy.cbmd"), "# Other");
  await p.reload();
  await menu("#recentFiles");
  await p.getByText("Open First.cbmd", { exact: true }).click();
  await p.waitForFunction(() => document.querySelector("#source").value === "# Second");
  await p.waitForFunction(() => !document.getElementById("recentFiles").hasAttribute("aria-busy"));
  await p.evaluate(() => { window.deny = true; });
  await menu("#save");
  await p.getByText(/Write access denied/).waitFor();
  await click(".file-error button");
  await menu("#newDocument");
  assert.match(await p.locator(".save-destination").textContent(), /first save/);
  await p.goto(origin + "chessannotator.html");
  await p.evaluate(() => { window.chosen = "Game.cbpgn"; });
  await click(".save-study");
  await saved("Game.cbpgn");
  assert.deepEqual(await p.evaluate(() => window.calls), ["Lessons"]);
  assert.match(await contents("Game.cbpgn"), /^# ChessPGNMarkdown/);
  await menu('[data-action="open"]');
  await p.getByText("Opened Game.cbpgn.", { exact: true }).first().waitFor();
  await p.waitForFunction(() => !document.getElementById("recentFiles").hasAttribute("aria-busy"));
  await p.keyboard.press("Control+s");
  await saved("Game.cbpgn");
  assert.equal(await p.evaluate(() => window.calls.length), 1);
  await p.evaluate(() => { window.chosen = "Export.pgn"; });
  await menu('[data-action="save-pgn"]');
  await saved("Export.pgn");
  assert.match(await contents("Export.pgn"), /1\. d4/);
  await p.keyboard.press("Control+s");
  await saved("Game.cbpgn");
  await p.goto(origin + "chessviewer.html");
  await menu("#recentFiles");
  await p.getByText("Open Game.cbpgn", { exact: true }).waitFor();
  assert.equal(await p.locator(".local-files").getByText(/\.cbmd/).count(), 0);
  await p.getByText("Clear Recent Files", { exact: true }).click();
  await menu("#recentFiles");
  await p.getByText(/No recent files/).waitFor();
  await click(".local-files button");
  await click("#options");
  await click("#workingFolder");
  await p.getByText("Forget Folder", { exact: true }).click();
  await p.getByText("Working folder forgotten.", { exact: true }).waitFor();
  assert.deepEqual(errors, []);
  await p.close();
  console.log("Native file workflows passed");
}
