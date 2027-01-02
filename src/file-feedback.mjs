let timer;
export function notifyFile(message, legacy = false) {
  let notice = document.querySelector(".file-notice");
  if (!notice) {
    notice = document.createElement("div");
    notice.className = "file-notice";
    notice.setAttribute("role", "status");
    document.body.append(notice);
  }
  notice.textContent = message + (legacy ? " Read as Windows-1252. Check accented names before saving." : "");
  clearTimeout(timer);
  timer = setTimeout(() => notice.remove(), legacy ? 9000 : 4000);
}

export function fileError(error) {
  const dialog = document.createElement("dialog");
  dialog.className = "file-error";
  dialog.setAttribute("aria-label", "File error");
  const message = document.createElement("p");
  message.textContent = error.message;
  dialog.append(message);
  if (error.cause) {
    const details = document.createElement("details");
    const summary = document.createElement("summary");
    summary.textContent = "Show details";
    details.append(summary, document.createTextNode(error.cause.message.slice(0, 1500)));
    dialog.append(details);
  }
  const close = document.createElement("button");
  close.textContent = "Close";
  close.onclick = () => dialog.close();
  dialog.append(close);
  dialog.onclose = () => dialog.remove();
  document.body.append(dialog);
  dialog.showModal();
}
