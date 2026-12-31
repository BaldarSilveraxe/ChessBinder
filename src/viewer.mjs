import { EXAMPLE } from "./constants.mjs";
import { parsePGNCollection } from "./pgn-parser.mjs";
import {
  parseProjectMarkdown,
  validateCollection,
  projectMarkdown,
  projectData,
} from "./project.mjs";
import { mainline, lastFrom, moveName, turnCaption } from "./game-tree.mjs";
import { markerData } from "./markers.mjs";
import { openingNote } from "./openings.mjs";
import {
  esc,
  diagram,
  nagSymbol,
  applyFigurineNotation,
} from "./shared/renderer.mjs";
import { copyText, downloadFile } from "./export.mjs";
import { thresholds } from "./engine.mjs";
import { drawBoard } from "./viewer-board.mjs";
import { startReview } from "./viewer-engine.mjs";

const $ = (id) => document.getElementById(id);
const book = $("book");
let games, game, current, black, opts, timer, review;
const nodes = new Map();
const prefKey = "chessViewer.settings.1";
for (const cp of thresholds)
  $("threshold").add(new Option(String(cp / 100), String(cp)));
$("threshold").value = "50";
$("animate").checked = !matchMedia("(prefers-reduced-motion: reduce)").matches;
const controls = [...$("settings").querySelectorAll("input,select")];
const prop = (c) => (c.type === "checkbox" ? "checked" : "value");
try {
  const saved = JSON.parse(localStorage.getItem(prefKey));
  for (const c of controls)
    if (typeof saved?.[c.id] === typeof c[prop(c)]) {
      const value = saved[c.id];
      if (
        c.tagName !== "SELECT" ||
        [...c.options].some((o) => o.value === value)
      )
        c[prop(c)] = value;
    }
} catch {}
function preferences() {
  opts = Object.fromEntries(controls.map((c) => [c.id, c[prop(c)]]));
  $("features").hidden = !opts.engine;
  $("speed").disabled = !opts.animate;
  $("threshold").disabled = !opts.diamonds;
  document.documentElement.style.setProperty("--size", opts.size / 100);
  try {
    localStorage.setItem(prefKey, JSON.stringify(opts));
  } catch {}
}
preferences();
$("settings").onchange = preferences;
$("settings").onclose = () => {
  preferences();
  render();
};
$("options").onclick = () => {
  pause();
  $("settings").showModal();
};
function player(g, side) {
  const name = g.tags[side],
    rating = g.tags[side + "Elo"];
  return (
    (name && name !== "?" ? name : side) +
    (rating && rating !== "?" ? " (" + rating + ")" : "")
  );
}
function names(g) {
  return player(g, "White") + " — " + player(g, "Black");
}
function read(text, example = false) {
  const project = /^\s*# ChessPGNMarkdown\s*$/m.test(text);
  if (text.length > (project ? 20000000 : 5000000))
    throw Error("File too large.");
  const collection = project
    ? validateCollection(parseProjectMarkdown(text))
    : { games: parsePGNCollection(text), activeGame: 0 };
  if (!collection.games.length) throw Error("No games found.");
  games = collection.games;
  if (example) {
    const [bishop, knight] = games[0].root.children[0].children[0].children;
    bishop.marker = {
      caption: "The bishop is outside the pawn chain.",
      arrows: "e2e3",
      circles: "f4",
    };
    knight.children[0].marker = {
      caption: "White can still play Bf4.",
      arrows: "c1f4",
    };
  }
  $("games").replaceChildren(
    ...games.map((g, i) => new Option(i + 1 + ". " + names(g))),
  );
  $("games").hidden = games.length === 1;
  selectGame(collection.activeGame);
}
function selectGame(index) {
  pause();
  $("games").selectedIndex = index;
  game = games[index];
  current = game.selected || game.root;
  black = game.orientation === "black";
  $("names").textContent = names(game);
  $("event").textContent = [game.tags.Event, game.tags.Date]
    .filter((x) => x && !x.startsWith("?"))
    .join(" · ");
  $("result").textContent = game.tags.Result === "*" ? "" : game.tags.Result;
  render();
}
$("games").onchange = () => selectGame($("games").selectedIndex);
$("open").onclick = () => {
  pause();
  $("file").click();
};
$("file").onchange = async (e) => {
  const f = e.target.files[0];
  e.target.value = "";
  if (!f) return;
  try {
    if (f.size > 20000000) throw Error("File exceeds 20 MB.");
    read(await f.text());
  } catch (err) {
    alert(err.message);
  }
};
$("paste").onclick = () => {
  pause();
  $("error").textContent = "";
  $("importer").showModal();
  $("source").focus();
};
$("load").onclick = () => {
  try {
    read($("source").value);
    $("importer").close();
    $("source").value = "";
  } catch (err) {
    $("error").textContent = err.message;
  }
};

function notation() {
  nodes.clear();
  let diagrams = 0,
    variations = 0;
  const note = (s) => (!opts.hide && s ? "<p>" + esc(s) + "</p>" : "");
  function entry(n, side) {
    nodes.set(n.id, n);
    let html = note(n.before);
    if (n.move)
      html +=
        '<button class="move" id="m' +
        n.id +
        '" data-node="' +
        n.id +
        '">' +
        esc(moveName(n)) +
        (opts.hide ? "" : n.nags.map((k) => nagSymbol(k) || "$" + k).join("")) +
        '</button><span class="diamond" hidden>◇</span>';
    html += note(n.after);
    if (!opts.hide && n.marker)
      html +=
        '<button class="ref" data-ref="' +
        n.id +
        '">Diagram ' +
        (side ? "V" + ++variations : ++diagrams) +
        "</button>";
    return html;
  }
  function line(n, side = false) {
    let html = "",
      first = true;
    for (; n; n = n.children[0]) {
      html += entry(n, side);
      if (!first || !side)
        for (const alt of n.parent.children.slice(1)) {
          html +=
            "<details open><summary>Variation · " +
            esc(moveName(alt)) +
            "</summary>" +
            line(alt, true) +
            "</details>";
        }
      first = false;
    }
    return html;
  }
  book.innerHTML = entry(game.root, false) + line(game.root.children[0]);
  if (opts.fan) applyFigurineNotation(book);
}
book.onclick = (e) => {
  const button = e.target.closest("button");
  if (!button) return;
  pause();
  if (button.dataset.ref) {
    const n = nodes.get(+button.dataset.ref);
    $("reference").textContent = button.textContent + " · " + moveName(n);
    $("figure").innerHTML = diagram(markerData(n), 0);
    $("picture").showModal();
  } else navigate(nodes.get(+button.dataset.node));
};
function display(value) {
  const sign = current.fen.split(" ")[1] === "w" ? 1 : -1;
  const pawns =
    value.mate !== undefined
      ? (value.mate > 0 ? 12 : -12) * sign
      : (value.cp * sign) / 100;
  $("numberValue").textContent = opts.number
    ? value.mate === 0
      ? "Checkmate"
      : (pawns > 0 ? "+" : pawns < 0 ? "−" : "") +
        (value.mate !== undefined
          ? "M" + Math.abs(value.mate)
          : Math.abs(pawns).toFixed(2))
    : "";
  $("bar").firstElementChild.style.height =
    50 + 49 * Math.tanh(pawns / 4) + "%";
  $("bar").style.visibility = "visible";
  $("status").textContent = "";
}
function render() {
  review?.stop();
  review = null;
  notation();
  $("status").textContent = "";
  $("bar").hidden = true;
  if (
    opts.engine &&
    !opts.hide &&
    (opts.meter || opts.number || opts.diamonds)
  ) {
    $("bar").hidden = !opts.meter;
    review = startReview(
      game.root,
      () => current,
      opts,
      display,
      (n) => ($("m" + n.id).nextElementSibling.hidden = false),
      () => {
        $("status").textContent = "Engine unavailable";
      },
    );
  }
  navigate(current, false);
}
function opening(n) {
  for (; n.parent; n = n.parent) {
    const match = openingNote(n) || n.after.match(/^[A-E]\d\d — .+/)?.[0];
    if (match) return match;
  }
  return [game.tags.ECO, game.tags.Opening].filter(Boolean).join(" — ");
}
function navigate(n, animate = true) {
  if (!n) return;
  const previous = current;
  current = n;
  book.querySelector("[aria-current]")?.removeAttribute("aria-current");
  const button = $("m" + n.id);
  if (button) {
    button.setAttribute("aria-current", "step");
    for (let p = button.parentElement; p !== book; p = p.parentElement)
      if (p.tagName === "DETAILS") p.open = true;
    const b = button.getBoundingClientRect(),
      r = book.getBoundingClientRect();
    if (b.top < r.top || b.bottom > r.bottom - 65)
      book.scrollTop += b.top - r.top - r.height * 0.28;
  } else book.scrollTop = 0;
  $("opening").textContent = opts.hide ? "" : opening(n);
  $("top").textContent = player(game, black ? "White" : "Black");
  $("bottom").innerHTML =
    '<strong class="near">' +
    esc(player(game, black ? "Black" : "White")) +
    '</strong><b id="caption"></b><span>' +
    turnCaption(n.fen) +
    '</span><b id="numberValue"></b>';
  drawBoard(
    $("board"),
    $("caption"),
    n,
    animate ? previous : null,
    black,
    opts,
  );
  $("bar").style.transform = black ? "rotate(180deg)" : "";
  $("bar").style.visibility = "hidden";
  review?.run();
  $("back").hidden = mainline(n);
  $("first").disabled = $("prev").disabled = !n.parent;
  $("last").disabled =
    $("next").disabled =
    $("play").disabled =
      !n.children.length;
}
function pause() {
  clearTimeout(timer);
  timer = null;
  $("play").textContent = "Play";
}
function play() {
  if (timer) return pause();
  if (!current.children.length) return;
  $("play").textContent = "Pause";
  function tick() {
    const next = current.children[0];
    navigate(next);
    if (
      !next.children.length ||
      (!opts.hide && opts.pause && (next.before || next.after))
    )
      return pause();
    timer = setTimeout(tick, opts.delay * 1000);
  }
  timer = setTimeout(tick, opts.delay * 1000);
}
$("play").onclick = play;
for (const [id, target] of Object.entries({
  first: () => game.root,
  prev: () => current.parent,
  next: () => current.children[0],
  last: () => lastFrom(current),
  back: () => {
    let n = current;
    while (!mainline(n)) n = n.parent;
    return n;
  },
})) {
  $(id).onclick = () => {
    pause();
    navigate(target(), id === "prev" || id === "next");
  };
}
document.addEventListener("keydown", (e) => {
  if (
    e.altKey ||
    e.ctrlKey ||
    e.metaKey ||
    document.querySelector("dialog[open]") ||
    e.target.closest("select,input,textarea")
  )
    return;
  const action = {
    ArrowLeft: "prev",
    ArrowRight: "next",
    Home: "first",
    End: "last",
    " ": "play",
  }[e.key];
  if (
    !action ||
    (e.key === " " &&
      e.target.closest("button,summary") &&
      e.target.matches(":focus-visible") &&
      e.target.id !== "play")
  )
    return;
  e.preventDefault();
  $(action).click();
});
$("flip").onclick = () => {
  black = !black;
  navigate(current, false);
};
$("fen").onclick = async () => {
  pause();
  try {
    await copyText(current.fen);
    $("fen").textContent = "Copied";
    setTimeout(() => ($("fen").textContent = "Copy FEN"), 1500);
  } catch {
    prompt("Copy FEN", current.fen);
  }
};
$("full").hidden = !document.fullscreenEnabled;
$("full").onclick = () =>
  document.fullscreenElement
    ? document.exitFullscreen()
    : document.documentElement.requestFullscreen();

// Use the editor's normal file-open path, including its replacement prompt.
// Never write to the editor's storage or put game data in the URL.
$("edit").onclick = () => {
  pause();
  const body = projectMarkdown(
    projectData({
      ...game,
      selected: current,
      orientation: black ? "black" : "white",
      filename: "viewer",
    }),
  );
  const name = "viewer.chesspgn.md";
  const fallback = () => {
    downloadFile(body, name);
    $("status").textContent = "Open the download in ChessAnnotator.";
  };
  if (location.protocol === "file:") return fallback();
  const tab = window.open("index.html#annotator", "_blank");
  if (!tab) return fallback();
  let retries = 100;
  function transfer() {
    try {
      if (tab.closed) return;
      const frame = tab.document.querySelector(
        'iframe[src="chessannotator.html"][data-loaded]',
      );
      if (!frame && --retries) return setTimeout(transfer, 100);
      const input = frame.contentDocument.getElementById("file");
      const dt = new DataTransfer();
      dt.items.add(new File([body], name));
      input.files = dt.files;
      input.dispatchEvent(new Event("change"));
    } catch {
      fallback();
    }
  }
  transfer();
};
if (location.protocol === "file:")
  $("edit").textContent = "Download for ChessAnnotator";
read(EXAMPLE, true);
