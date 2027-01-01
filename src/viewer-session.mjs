// IndexedDB keeps large PGNs out of the editors' localStorage allowance.
// Store the original import once and update only the small reading bookmark.
export async function openSession(warn) {
  const db = await new Promise((resolve, reject) => {
    const request = indexedDB.open("ChessBinder.ChessViewer", 1);
    request.onupgradeneeded = () => request.result.createObjectStore("session");
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  db.onversionchange = () => db.close();
  const key = "chessViewer.bookmark.v1";
  const example = "example";
  let id = example;
  function transaction(mode, action) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction("session", mode);
      tx.oncomplete = () => resolve();
      tx.onabort = () => reject(tx.error);
      action(tx.objectStore("session"));
    });
  }
  return {
    async restore() {
      let request;
      await transaction("readonly", (store) => {
        request = store.get("source");
      });
      const source = request.result;
      id = source?.id ?? example;
      let bookmark;
      try {
        const saved = JSON.parse(localStorage.getItem(key));
        if (saved?.id === id) bookmark = saved;
      } catch {
        warn();
      }
      return { source, bookmark };
    },
    async replace(text) {
      const next = crypto.getRandomValues(new Uint32Array(4)).join("-");
      // Commit the collection before exposing it to the reader. Reloading
      // immediately after import must never reopen the previous collection.
      try {
        await transaction("readwrite", (store) =>
          store.put({ id: next, text }, "source"),
        );
        id = next;
        localStorage.setItem(key, JSON.stringify({ id }));
      } catch {
        id = null;
        warn();
      }
    },
    save(bookmark) {
      // A small synchronous bookmark survives reload even in the same task.
      if (!id) return;
      try {
        const saved = JSON.parse(localStorage.getItem(key));
        if ((saved?.id ?? example) !== id) {
          id = null;
          warn();
          return;
        }
        localStorage.setItem(key, JSON.stringify({ ...bookmark, id }));
      } catch {
        warn();
      }
    },
    async clear() {
      await transaction("readwrite", (store) => store.clear());
      id = example;
      localStorage.removeItem(key);
    },
  };
}
