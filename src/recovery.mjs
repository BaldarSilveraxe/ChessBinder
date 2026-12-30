import { downloadFile } from "./export.mjs";
const size = (bytes) =>
  (bytes / 1024).toLocaleString(undefined, { maximumFractionDigits: 1 }) +
  " KiB";
function timestamp(key) {
  const stamp = key.split(".recovery.")[1].split(".")[0];
  if (!/^\d{17}$/.test(stamp)) return stamp;
  const date = new Date(
    stamp.replace(/^(....)(..)(..)(..)(..)(..)(...)$/, "$1-$2-$3T$4:$5:$6.$7Z"),
  );
  return Number.isNaN(date.valueOf()) ? stamp : date.toLocaleString();
}
export function showBackups(store, restore) {
  const dialog = document.getElementById("backup-manager");
  const list = document.getElementById("backup-list");
  const summary = document.getElementById("backup-summary");
  const warning = document.getElementById("backup-warning");
  const report = (e) => {
    warning.textContent = e.message || String(e);
  };
  function refresh() {
    const { items, totalBytes } = store.recoveryInventory();
    const bytes = items.reduce((n, item) => n + item.bytes, 0);
    summary.textContent =
      items.length +
      " recovery backup(s) · " +
      size(bytes) +
      " in backups · " +
      size(totalBytes) +
      " estimated local storage used on this origin.";
    list.replaceChildren();
    if (!items.length) {
      list.textContent = "No recovery backups are stored in this browser.";
      return;
    }
    for (const item of items) {
      const row = document.createElement("li"),
        title = document.createElement("strong"),
        actions = document.createElement("div");
      title.textContent =
        timestamp(item.key) +
        " · " +
        size(item.bytes) +
        (item.protected ? " · Protected" : "");
      function button(name, fn) {
        const b = document.createElement("button");
        b.type = "button";
        b.textContent = name;
        b.onclick = () => {
          warning.textContent = "";
          try {
            fn();
          } catch (e) {
            report(e);
          }
        };
        actions.append(b);
        return b;
      }
      button("Download", () =>
        downloadFile(
          store.readBackup(item),
          "ChessBinder-recovery-" + item.key.split(".recovery.")[1] + ".json",
          "application/json",
        ),
      );
      button("Restore", () => {
        if (
          !confirm(
            "Replace the open collection with this backup? This can be undone. Save a copy first if needed.",
          )
        )
          return;
        restore(store.readBackup(item));
        dialog.close();
      });
      const remove = button("Delete", () => {
        if (
          !confirm(
            "Permanently delete this recovery backup from this browser? Download a copy first if needed.",
          )
        )
          return;
        store.deleteBackup(item);
        refresh();
      });
      remove.disabled = item.protected;
      row.append(title, actions);
      list.append(row);
    }
  }
  warning.textContent = "";
  list.replaceChildren();
  summary.textContent = "";
  dialog.showModal();
  try {
    refresh();
  } catch (e) {
    report(e);
  }
}
