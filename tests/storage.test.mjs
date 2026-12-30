import test from "node:test";
import assert from "node:assert/strict";
import { AutosaveStore, STORAGE_KEY } from "../src/storage.mjs";
function mock(initial = null) {
  const data = new Map(initial === null ? [] : [[STORAGE_KEY, initial]]);
  const flags = { failRead: false, failWrite: false };
  const storage = {
    get length() {
      return data.size;
    },
    key: (i) => [...data.keys()][i] ?? null,
    removeItem: (k) => data.delete(k),
    getItem(k) {
      if (flags.failRead) throw Error("Blocked");
      return data.get(k) ?? null;
    },
    setItem(k, v) {
      if (flags.failWrite) throw Error("QuotaExceeded");
      data.set(k, String(v));
    },
  };
  return {
    storage,
    flags,
    data,
    store: new AutosaveStore({ getStorage: () => storage }),
  };
}
test("fresh storage, save, and valid restore never need a destructive startup rewrite", () => {
  const m = mock();
  assert.equal(
    m.store.boot(() => assert.fail()),
    "empty",
  );
  m.store.markDirty();
  assert.equal(m.store.mode, "unsaved");
  assert.equal(m.store.save('{"ok":1}'), true);
  assert.equal(m.data.get(STORAGE_KEY), '{"ok":1}');
  let restored;
  const next = new AutosaveStore({ getStorage: () => m.storage });
  assert.equal(
    next.boot((d) => (restored = d)),
    "restored",
  );
  assert.deepEqual(restored, { ok: 1 });
  assert.equal(next.mode, "saved");
});
test("corrupt or unsupported project is preserved, backed up, and locked", () => {
  for (const raw of ["not json", '{"version":999}', ""]) {
    const m = mock(raw);
    assert.equal(
      m.store.boot(() => {
        throw Error("Unsupported project");
      }),
      "recovery",
    );
    assert.equal(m.data.get(STORAGE_KEY), raw);
    assert.equal(m.data.get(m.store.backupKey), raw);
    assert.equal(m.store.save("replacement"), false);
    assert.equal(m.data.get(STORAGE_KEY), raw);
    assert.equal(m.store.resume("replacement"), true);
    assert.equal(m.data.get(STORAGE_KEY), "replacement");
    assert.ok(
      [...m.data.entries()].some(
        ([k, v]) => k.startsWith(STORAGE_KEY + ".recovery.") && v === raw,
      ),
    );
  }
});
test("quota failure making recovery backup never overwrites the original", () => {
  const m = mock("malformed");
  m.flags.failWrite = true;
  assert.equal(
    m.store.boot(() => {}),
    "recovery",
  );
  assert.equal(m.store.backupKey, null);
  assert.equal(m.store.recoveryRaw, "malformed");
  m.store.markDirty();
  assert.equal(m.store.save("new"), false);
  assert.equal(m.data.get(STORAGE_KEY), "malformed");
});
test("autosave quota error persists while editing and retry succeeds", () => {
  const m = mock('{"old":true}');
  m.store.boot(() => {});
  m.flags.failWrite = true;
  m.store.markDirty();
  assert.equal(m.store.save("new"), false);
  assert.equal(m.store.mode, "failed");
  m.store.markDirty();
  assert.equal(m.store.mode, "failed");
  assert.equal(m.data.get(STORAGE_KEY), '{"old":true}');
  m.flags.failWrite = false;
  assert.equal(m.store.retry("new"), true);
  assert.equal(m.store.mode, "saved");
});
test("inaccessible storage is never blindly overwritten after a retry", () => {
  const m = mock('{"existing":true}');
  m.flags.failRead = true;
  assert.equal(
    m.store.boot(() => {}),
    "unavailable",
  );
  assert.equal(m.store.save("draft"), false);
  m.flags.failRead = false;
  assert.equal(m.store.retry("draft"), false);
  assert.equal(m.store.mode, "recovery");
  assert.equal(m.data.get(STORAGE_KEY), '{"existing":true}');
});
test("another tab changing or deleting the draft is detected before save and resume", () => {
  const m = mock('{"old":1}');
  m.store.boot(() => {});
  m.data.set(STORAGE_KEY, '{"other":1}');
  assert.equal(m.store.save("current"), false);
  assert.equal(m.store.recoveryRaw, '{"other":1}');
  m.data.set(STORAGE_KEY, '{"other":2}');
  assert.equal(m.store.resume("current"), false);
  assert.equal(m.data.get(STORAGE_KEY), '{"other":2}');
  m.data.delete(STORAGE_KEY);
  assert.equal(m.store.resume("current"), false);
  assert.equal(m.data.has(STORAGE_KEY), false);
  assert.equal(m.store.resume("current"), true);
  assert.equal(m.data.get(STORAGE_KEY), "current");
});

test("backup deletion protects the latest, active recovery, primary draft and unrelated keys", () => {
  const { store, data } = mock("primary");
  data.set("chessBinderDraftV1", "unrelated");
  store.protect("conflict", "test");
  const older = store.backup("old");
  const latest = store.backup("latest");
  const { items, totalBytes } = store.recoveryInventory();
  assert.equal(items.length, 3);
  assert.equal(items[0].key, latest);
  assert(totalBytes > items.reduce((n, b) => n + b.bytes, 0));
  for (const item of items.filter((b) => b.protected))
    assert.throws(() => store.deleteBackup(item));
  assert.throws(() => store.deleteBackup({ key: STORAGE_KEY, raw: "primary" }));
  store.deleteBackup(items.find((b) => b.key === older));
  assert.equal(data.get(STORAGE_KEY), "primary");
  assert.equal(data.get("chessBinderDraftV1"), "unrelated");
  assert.equal(data.get(store.backupKey), "conflict");
  assert.equal(data.has(older), false);
});
test("recheck backups if another tab has modified or removed a copy", () => {
  const { store, data } = mock();
  const key = store.backup("first");
  store.backup("second");
  const item = store.recoveryInventory().items.find((b) => b.key === key);
  data.set(key, "replacement");
  assert.throws(() => store.readBackup(item));
  assert.throws(() => store.deleteBackup(item));
  assert.equal(data.get(key), "replacement");
  data.delete(key);
  assert.throws(() => store.readBackup(item));
});
