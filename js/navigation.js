const apps = {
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
    frame.title = document.title;
    if (window.portablePages) frame.srcdoc = window.portablePages[key];
    else frame.src = apps[key];
    document.body.append(frame);
  }
  for (const name in frames) frames[name].hidden = name !== key;
  window.dispatchEvent(new Event("resize"));
}
function appendStudy(content) {
  if (!confirm("Append to the end of your ChessMarkdown draft and open it?"))
    return;
  location.hash = "markdown";
  route();
  const f = frames.markdown;
  function send() {
    if (f.contentWindow.appendStudyText)
      f.contentWindow.appendStudyText(content);
    else
      alert(
        "ChessMarkdown did not load. Your game is still in ChessAnnotator.",
      );
  }
  if (f.contentWindow.appendStudyText) send();
  else f.addEventListener("load", send, { once: true });
}
// Only discard a stray top-level text node. Editor content lives inside frames.
function cleanShellText() {
  for (const node of document.body.childNodes) {
    if (
      node.nodeType === Node.TEXT_NODE &&
      node.textContent.trim() === "undefined"
    )
      node.remove();
  }
}
new MutationObserver(cleanShellText).observe(document.body, {
  childList: true,
});
cleanShellText();
if (location.protocol === "file:" && !window.portablePages) {
  document.querySelector("nav").hidden = true;
  home.hidden = true;
  document.getElementById("local-help").hidden = false;
} else {
  onhashchange = route;
  route();
}
