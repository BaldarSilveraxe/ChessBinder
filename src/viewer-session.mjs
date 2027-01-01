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
  let id;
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
      let source, bookmark;
      await transaction("readonly", (store) => {
        source = store.get("source");
        bookmark = store.get("bookmark");
      });
      id = bookmark.result?.id;
      return { source: source.result, bookmark: bookmark.result };
    },
    replace(source, bookmark) {
      id = crypto.getRandomValues(new Uint32Array(4)).join("-");
      transaction("readwrite", (store) => {
        store.put(source, "source");
        store.put({ ...bookmark, id }, "bookmark");
      }).catch(warn);
    },
    save(bookmark) {
      if (!id) return;
      const expected = id;
      transaction("readwrite", (store) => {
        const read = store.get("bookmark");
        read.onsuccess = () => {
          // A second tab may have loaded a different game or cleared it.
          if (read.result?.id === expected)
            store.put({ ...bookmark, id: expected }, "bookmark");
          else if (id === expected) {
            id = null;
            warn();
          }
        };
      }).catch(warn);
    },
    clear() {
      id = null;
      return transaction("readwrite", (store) => store.clear());
    },
  };
}
