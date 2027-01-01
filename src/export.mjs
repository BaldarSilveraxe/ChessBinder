// Browser export helpers are independent of the editable chess tree.
export function safeFilename(name) {
  return (
    (name || "game")
      .replace(/[^\p{L}\p{N}._ -]+/gu, "_")
      .replace(/(?:\.chesspgn\.md|\.(pgn|cbpgn|cbmd|md|txt|json))$/i, "")
      .slice(0, 100) || "game"
  );
}

export function downloadFile(body, filename, type = "text/plain") {
  const blob = new Blob([body], { type: type + ";charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 3000);
}

export async function copyText(body) {
  try {
    await navigator.clipboard.writeText(body);
  } catch {
    const t = document.createElement("textarea");
    t.value = body;
    t.style.position = "fixed";
    t.style.opacity = 0;
    document.body.append(t);
    t.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } finally {
      t.remove();
    }
    if (!ok)
      throw Error(
        "Clipboard unavailable. Use Source or Raw PGN and copy the text manually.",
      );
  }
}

let printSession = null;

// Non-blocking print dialogs need the temporary title until afterprint.
// Restore immediately only if invoking print itself throws.
export function printWithTitle(title, win = window, doc = document) {
  if (printSession) {
    win.print();
    return;
  }
  const previousTitle = doc.title;
  const restore = () => {
    doc.title = previousTitle;
    win.removeEventListener("afterprint", restore);
    printSession = null;
  };
  printSession = { restore };
  doc.title = title;
  win.addEventListener("afterprint", restore, { once: true });
  try {
    win.print();
  } catch (e) {
    restore();
    throw e;
  }
}
