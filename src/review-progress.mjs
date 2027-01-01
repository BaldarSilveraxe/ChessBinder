// Keep the counter visual so screen readers don't announce every move.
export function reviewProgress(host) {
  let timer;
  const label = document.createElement("span");
  const count = document.createElement("span");
  const bar = document.createElement("progress");
  bar.setAttribute("aria-label", "Stockfish review progress");
  function message(text = "") {
    clearTimeout(timer);
    host.hidden = !text;
    host.textContent = text;
  }
  function update(done, total) {
    if (bar.parentNode !== host) {
      message();
      host.hidden = false;
      label.textContent = "Reviewing with Stockfish for ◇ Critical Moments";
      host.replaceChildren(label, count, bar);
    }
    count.textContent = done + " of " + total;
    bar.max = total;
    bar.value = done;
  }
  function complete(found, skipped = 0) {
    message(
      "Stockfish review complete · " +
        found +
        " critical moment" +
        (found === 1 ? "" : "s") +
        (skipped ? " · " + skipped + " skipped" : ""),
    );
    if (!skipped) timer = setTimeout(() => message(), 4500);
  }
  return { message, update, complete };
}
