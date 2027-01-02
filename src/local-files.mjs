import { fileError, notifyFile } from "./file-feedback.mjs";

const extensions = {
  study: [".cbpgn", ".md", ".json"],
  document: [".cbmd", ".md", ".txt"],
  pgn: [".pgn", ".txt"],
};
const labels = { study: "ChessBinder study", document: "ChessBinder document", pgn: "PGN games" };

// Only handle references go in IndexedDB. A restored draft never inherits a write target.
let database;
function preferences(change) {
  database ??= new Promise((resolve, reject) => {
    const request = indexedDB.open("chessbinder-local-files", 1);
    request.onupgradeneeded = () => request.result.createObjectStore("settings");
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  return database.then(db => new Promise((resolve, reject) => {
    const tx = db.transaction("settings", change ? "readwrite" : "readonly");
    const store = tx.objectStore("settings");
    const request = store.get("files");
    let state;
    request.onsuccess = () => {
      state = request.result || { recent: [] };
      if (change) {
        change(state);
        store.put(state, "files");
      }
    };
    tx.oncomplete = () => resolve(state);
    tx.onabort = () => reject(tx.error);
  }));
}

async function remember(handle, kind) {
  try {
    const { recent } = await preferences();
    const prior = await Promise.all(recent.map(async item =>
      await handle.isSameEntry(item.handle) ? item.id : null));
    await preferences(state => {
      const entry = { handle, kind, id: crypto.randomUUID() };
      state.recent = [entry, ...state.recent.filter(item => !prior.includes(item.id))].slice(0, 10);
    });
  } catch {
    notifyFile("File processed, but the browser could not update Open Recent.");
  }
}

function dialog(title) {
  const panel = document.createElement("dialog");
  panel.className = "file-error local-files";
  panel.setAttribute("aria-label", title);
  const heading = document.createElement("h2");
  heading.textContent = title;
  panel.append(heading);
  panel.onclose = () => panel.remove();
  document.body.append(panel);
  return panel;
}
function button(panel, text, run) {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = text;
  b.onclick = () => attempt(run);
  panel.append(b);
  return b;
}
async function attempt(run) {
  try {
    await run();
  } catch (e) {
    if (e.name === "AbortError") return;
    const message = {
      NotAllowedError: "Access was denied. Choose the file again or save a copy with Save As.",
      NotFoundError: "The file or folder may have moved. Choose it again or use Save As.",
      SecurityError: "This browser blocked file access. Use a regular browser window or download a copy.",
    }[e.name];
    fileError(message ? new Error(message, { cause: e }) : e);
  }
}

async function folderSettings() {
  const { folder } = await preferences();
  const panel = dialog("Working Folder");
  const note = document.createElement("p");
  note.textContent = (folder ? "Current folder: " + folder.name : "No folder selected.") +
    " File pickers in all three tools will start here when possible. Forgetting a folder leaves files on disk.";
  panel.append(note);
  if (window.showDirectoryPicker) {
    button(panel, folder ? "Change Folder…" : "Select Folder…", async () => {
      const selected = await window.showDirectoryPicker({ mode: "read" });
      await preferences(state => { state.folder = selected; });
      panel.close();
      notifyFile("Working folder: " + selected.name);
    });
  }
  if (folder) button(panel, "Forget Folder", async () => {
    await preferences(state => { delete state.folder; });
    panel.close();
    notifyFile("Working folder forgotten.");
  });
  button(panel, "Close", () => panel.close());
  panel.showModal();
}

async function pickerOptions(kind, suggestedName) {
  const ext = suggestedName ? extensions[kind].slice(0, 1) : extensions[kind];
  const options = { types: [{ description: labels[kind], accept: { "text/plain": ext } }] };
  if (suggestedName) options.suggestedName = suggestedName;
  try {
    const { folder } = await preferences();
    if (folder) options.startIn = folder;
  } catch { /* Picker still works without persistent storage. */ }
  return options;
}

// Compare the entire previous snapshot. A stale File also fails closed on read.
async function unchanged(previous, current) {
  if (previous.size !== current.size) return false;
  try {
    const a = new Uint8Array(await previous.arrayBuffer());
    const b = new Uint8Array(await current.arrayBuffer());
    return a.every((byte, i) => byte === b[i]);
  } catch { return false; }
}

export function localFiles(kind, load) {
  let target = null, busy = false, generation = 0;
  const canOpen = !!window.showOpenFilePicker;
  const canSave = !!window.showSaveFilePicker;
  const recent = document.getElementById("recentFiles");
  const folder = document.getElementById("workingFolder");
  const saveAs = document.getElementById("saveAs");
  if (saveAs) {
    saveAs.hidden = !canSave;
    document.getElementById("downloadCopy").hidden = !canSave;
    for (const item of [saveAs, document.getElementById("downloadCopy")])
      item.addEventListener("click", () => { item.closest("details").open = false; });
  }
  const destination = document.createElement("span");
  if (saveAs && canSave) {
    destination.className = "save-destination";
    saveAs.previousElementSibling.before(destination);
  }
  function setTarget(handle, snapshot) {
    target = handle ? { handle, snapshot } : null;
    destination.textContent = handle ? "Saving to " + handle.name : "Choose a location on first save";
  }
  const forget = () => { setTarget(null); generation++; };
  forget();
  function operation(run) {
    if (busy) return notifyFile("Please wait for the current file operation.");
    busy = true;
    recent.setAttribute("aria-busy", "true");
    return attempt(run).finally(() => { busy = false; recent.removeAttribute("aria-busy"); });
  }
  async function open(handle, type, append = false) {
    const file = await handle.getFile();
    if (!await load(file, type, append)) return;
    if (kind === type && file.name.toLowerCase().endsWith(extensions[type][0])) {
      setTarget(handle, file);
    }
    await remember(handle, type);
  }
  recent.hidden = !canOpen;
  folder.hidden = !window.showDirectoryPicker;
  folder.onclick = () => {
    folder.closest("details")?.removeAttribute("open");
    folder.closest("dialog")?.close();
    attempt(folderSettings);
  };
  recent.onclick = () => {
    recent.closest("details").open = false;
    attempt(async () => {
      const { recent: entries } = await preferences();
      const panel = dialog("Open Recent");
      const list = entries.filter(item => kind === "document" || item.kind !== "document");
      if (!list.length) panel.append("No recent files for this tool.");
      for (const item of list) {
        const imports = item.kind === "pgn" || (kind === "document" && item.kind === "study");
        button(panel, (imports ? "Import " : "Open ") + item.handle.name, () => {
          panel.close();
          return operation(async () => {
            if (await item.handle.requestPermission({ mode: "read" }) !== "granted")
              throw Error("Read access denied. Open the file again from the File menu.");
            await open(item.handle, item.kind);
          });
        });
      }
      if (entries.length) button(panel, "Clear Recent Files", async () => {
        await preferences(state => { state.recent = []; });
        panel.close();
      });
      button(panel, "Close", () => panel.close());
      panel.showModal();
    });
  };

  return {
    forget, canSave,
    pick(input, type, append = false) {
      if (!canOpen) return input.click();
      return operation(async () => {
        const [handle] = await window.showOpenFilePicker(await pickerOptions(type));
        await open(handle, type, append);
      });
    },
    save(name, content, as, saved, output = kind) {
      return operation(async () => {
        const revision = generation;
        // Exports choose a destination without changing the editable file.
        // The browser confirms overwrites when showing the save picker.
        const handle = !as && target ? target.handle :
          await window.showSaveFilePicker(await pickerOptions(output, name));
        const ext = extensions[output][0];
        if (!handle.name.toLowerCase().endsWith(ext))
          throw Error("Choose a filename ending in " + ext + ".");
        if (await handle.requestPermission({ mode: "readwrite" }) !== "granted")
          throw Error("Write access denied. Use Save As to choose a different file.");
        const same = target && await target.handle.isSameEntry(handle);
        const previous = same ? target.snapshot : await handle.getFile();
        const stream = await handle.createWritable({ mode: "exclusive" });
        try {
          await stream.write(content);
          if (generation !== revision) throw Error("The active file changed. Save again.");
          if (!await unchanged(previous, await handle.getFile()))
            throw Error("The file changed outside ChessBinder. Use Save As with a different name to keep both versions.");
          await stream.close();
        } catch (error) {
          await stream.abort().catch(() => {});
          throw error;
        }
        if (generation === revision && saved) {
          setTarget(handle, new Blob([content]));
          saved(handle.name, content);
        }
        notifyFile("Saved " + handle.name + ".");
        if (saved) await remember(handle, kind);
      });
    },
  };
}
