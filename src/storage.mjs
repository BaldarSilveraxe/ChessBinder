// Keep the historical key so existing ChessPGN drafts remain discoverable.
export const STORAGE_KEY = "chessBinderPGNProjectV0";
const RECOVERY_PREFIX = STORAGE_KEY + ".recovery.";

export class AutosaveStore {
  constructor({ getStorage = () => localStorage, onChange = () => {} } = {}) {
    this.getStorage = getStorage;
    this.onChange = onChange;
    this.expected = null;
    this.mode = "initial";
    this.dirty = false;
    this.reason = "";
    this.recoveryRaw = null;
    this.backupKey = null;
    this.blocked = false;
    this.accessUnknown = false;
    this.savedAt = null;
  }

  state() {
    return {
      mode: this.mode,
      dirty: this.dirty,
      reason: this.reason,
      hasRecovery: this.recoveryRaw !== null,
      backupKey: this.backupKey,
      blocked: this.blocked,
      accessUnknown: this.accessUnknown,
      savedAt: this.savedAt,
    };
  }

  notify(mode, reason = "") {
    this.mode = mode;
    this.reason = reason;
    this.onChange(this.state());
  }

  // Backups are best-effort, never overwrite a different recovery record,
  // and never justify touching the primary auto-save key on their own.
  backup(raw) {
    if (raw === null) return null;
    try {
      const storage = this.getStorage();
      for (let i = 0; i < storage.length; i++) {
        const k = storage.key(i);
        if (k?.startsWith(RECOVERY_PREFIX) && storage.getItem(k) === raw)
          return k;
      }
      const stamp = new Date().toISOString().replace(/[^0-9]/g, "");
      let k = RECOVERY_PREFIX + stamp,
        suffix = 0;
      while (storage.getItem(k) !== null)
        k = RECOVERY_PREFIX + stamp + "." + ++suffix;
      storage.setItem(k, raw);
      return k;
    } catch {
      return null;
    }
  }

  // Count UTF-16 code units for a rough localStorage estimate. Browser quotas vary.
  recoveryInventory() {
    const storage = this.getStorage(),
      items = [];
    let totalBytes = 0;
    for (let i = 0; i < storage.length; i++) {
      const key = storage.key(i);
      if (!key) continue;
      const raw = storage.getItem(key);
      if (raw === null) continue;
      const bytes = 2 * (key.length + raw.length);
      totalBytes += bytes;
      if (key.startsWith(RECOVERY_PREFIX))
        items.push({ key, raw, bytes, protected: key === this.backupKey });
    }
    items.sort((a, b) => b.key.localeCompare(a.key, "en", { numeric: true }));
    if (items.length) items[0].protected = true;
    return { items, totalBytes };
  }

  readBackup(item) {
    if (!item.key.startsWith(RECOVERY_PREFIX))
      throw Error("Invalid backup key.");
    const current = this.getStorage().getItem(item.key);
    if (current === null || current !== item.raw)
      throw Error("Backup changed. Reopen the list.");
    return current;
  }

  deleteBackup(item) {
    // Recheck both the contents and protected status after confirmation.
    const found = this.recoveryInventory().items.find(
      (other) => other.key === item.key,
    );
    if (!found || found.protected || item.protected)
      throw Error("This backup is protected or no longer available.");
    this.readBackup(item);
    this.getStorage().removeItem(item.key);
  }

  protect(raw, reason) {
    this.expected = raw;
    this.blocked = true;
    this.accessUnknown = false;
    this.recoveryRaw = raw;
    this.backupKey = this.backup(raw);
    this.dirty = true;
    this.notify("recovery", reason);
  }

  // Distinguish a missing draft from a failed read or failed restore.
  boot(restore) {
    let raw;
    try {
      raw = this.getStorage().getItem(STORAGE_KEY);
    } catch (e) {
      this.blocked = true;
      this.accessUnknown = true;
      this.dirty = true;
      this.notify(
        "failed",
        "Browser storage could not be read. Use Save ChessPGNMarkdown to keep your work. Retry when storage is available.",
      );
      return "unavailable";
    }
    this.expected = raw;
    if (raw === null) {
      this.notify("unsaved");
      return "empty";
    }
    try {
      restore(JSON.parse(raw));
      this.savedAt = Date.now();
      this.notify("saved");
      return "restored";
    } catch (e) {
      this.protect(
        raw,
        "The saved project could not be restored: " + (e.message || e),
      );
      return "recovery";
    }
  }

  markDirty() {
    this.dirty = true;
    // A new edit never hides a storage failure or recovery warning.
    if (!this.blocked && this.mode !== "failed") this.notify("unsaved");
  }

  save(raw) {
    if (this.blocked) return false;
    try {
      const storage = this.getStorage();
      const actual = storage.getItem(STORAGE_KEY);
      if (actual !== this.expected) {
        this.protect(
          actual,
          "Another window or process changed the saved project. Autosave is paused to avoid overwriting it.",
        );
        return false;
      }
      if (actual !== raw) storage.setItem(STORAGE_KEY, raw);
      this.expected = raw;
      this.dirty = false;
      this.savedAt = Date.now();
      this.notify("saved");
      return true;
    } catch (e) {
      this.dirty = true;
      this.notify(
        "failed",
        "Autosave failed: " +
          (e.message || e) +
          ". Save a ChessPGNMarkdown project manually.",
      );
      return false;
    }
  }

  // A retry after an inaccessible read must check the old key first.
  retry(raw) {
    if (!this.accessUnknown) return this.save(raw);
    try {
      const existing = this.getStorage().getItem(STORAGE_KEY);
      if (existing !== null) {
        this.protect(
          existing,
          "Browser storage is available again. An existing saved project was found; choose whether to replace it.",
        );
        return false;
      }
      this.expected = null;
      this.blocked = false;
      this.accessUnknown = false;
      return this.save(raw);
    } catch (e) {
      this.notify(
        "failed",
        "Browser storage is still unavailable: " + (e.message || e),
      );
      return false;
    }
  }

  // Only called after explicit user confirmation. Detect fresh conflicts again.
  resume(raw, { allowUnbacked = false } = {}) {
    if (!this.blocked || this.accessUnknown) return false;
    try {
      const actual = this.getStorage().getItem(STORAGE_KEY);
      if (actual !== this.expected) {
        this.protect(
          actual,
          "The saved project changed again. Review the latest recovery data before resuming autosave.",
        );
        return false;
      }
      if (
        this.backupKey &&
        this.getStorage().getItem(this.backupKey) !== actual
      )
        this.backupKey = null;
      this.backupKey = this.backupKey || this.backup(actual);
      if (actual !== null && !this.backupKey && !allowUnbacked) {
        this.notify(
          "recovery",
          "The separate backup is unavailable. Download recovery data and confirm before replacing the original.",
        );
        return false;
      }
      this.blocked = false;
      if (!this.save(raw)) {
        if (!this.blocked) {
          this.blocked = true;
          this.notify(
            "recovery",
            "Autosave could not resume. The previous saved project remains protected.",
          );
        }
        return false;
      }
      this.recoveryRaw = null;
      this.backupKey = null;
      this.notify("saved");
      return true;
    } catch (e) {
      this.notify("recovery", "Autosave could not resume: " + (e.message || e));
      return false;
    }
  }
}
