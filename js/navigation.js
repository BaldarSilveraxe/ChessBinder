const apps = {
    viewer: "chessviewer.html",
    about: "about.html",
    markdown: "chessmarkdown.html",
    annotator: "chessannotator.html",
  },
  frames = {},
  home = document.querySelector("main");
function route() {
  const key = Object.hasOwn(apps, location.hash.slice(1))
    ? location.hash.slice(1)
    : "home";
  home.hidden = key !== "home";
  for (const link of document.querySelectorAll("nav a")) {
    const active = link.hash === "#" + key;
    if (active) {
      link.setAttribute("aria-current", "page");
      document.title =
        key === "home" ? "ChessBinder" : link.textContent + " — ChessBinder";
    } else link.removeAttribute("aria-current");
  }
  if (key !== "home" && !frames[key]) {
    const frame = (frames[key] = document.createElement("iframe"));
    if (key === "viewer") frame.allowFullscreen = true;
    frame.title = document.title;
    frame.addEventListener("load", () => {
      frame.dataset.loaded = "true";
    });
    if (window.portablePages) {
      const pages = window.portablePages;
      // Keep only one copy of Stockfish in the offline download.
      frame.srcdoc =
        key === "viewer" || key === "annotator"
          ? pages[key].replace(
              "<body>",
              () =>
                '<body><script type="application/json" id="packed-engine">' +
                JSON.stringify(pages.engine) +
                "<" +
                "/script>",
            )
          : pages[key];
    } else frame.src = apps[key];
    document.body.append(frame);
  }
  for (const name in frames) frames[name].hidden = name !== key;
  window.dispatchEvent(new Event("resize"));
}
function appendStudy(content, kind) {
  if (
    !confirm(
      "Send this " +
        kind +
        " to ChessMarkdown? It will start a new document if the editor is empty or still shows the untouched guide. Otherwise it will be added at the end of your draft.",
    )
  )
    return;
  location.hash = "markdown";
  route();
  const f = frames.markdown;
  let timeout;
  function finish() {
    clearTimeout(timeout);
    f.removeEventListener("load", finish);
    try {
      if (typeof f.contentWindow.appendStudyText === "function") {
        f.contentWindow.appendStudyText(content, kind);
        return;
      }
    } catch (error) {
      console.error("Unable to append to ChessMarkdown", error);
    }
    alert(
      "Could not confirm the transfer. Check your Markdown draft before retrying. Your game is still in ChessAnnotator.",
    );
  }
  if (f.dataset.loaded) finish();
  else {
    f.addEventListener("load", finish, { once: true });
    timeout = setTimeout(finish, 15000);
  }
}
if (location.protocol === "file:" && !window.portablePages) {
  document.querySelector("nav").hidden = true;
  home.hidden = true;
  document.getElementById("local-help").hidden = false;
} else {
  onhashchange = route;
  route();
}
