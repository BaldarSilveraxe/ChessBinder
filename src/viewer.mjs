import { localFiles } from "./local-files.mjs";
import { fileError, notifyFile } from "./file-feedback.mjs";
import "./file-menu.mjs";
import { loadGames, readFile, pgnFiles, studyFiles } from "./formats.mjs";
import { visibleComment } from "./shared/pgn-comments.mjs";
import { EXAMPLE } from "./constants.mjs";
import {
  projectMarkdown,
  projectData,
} from "./project.mjs";
import { openSession } from "./viewer-session.mjs";
import { key, findKey, moveName, turnCaption, outcome, continuationTitle, isContinuation } from "./game-tree.mjs";
import { displayMarker } from "./markers.mjs";
import { openingNote } from "./openings.mjs";
import {
  esc,
  diagram,
  nagSymbol,
  applyFigurineNotation,
} from "./shared/renderer.mjs";
import { copyText, downloadFile } from "./export.mjs";
import { setupDepth, thresholds } from "./engine.mjs";
import { drawBoard } from "./viewer-board.mjs";
import { positionNag } from "./position-nag.mjs";
import { reviewProgress } from "./review-progress.mjs";
import { startReview } from "./viewer-engine.mjs";

const $ = (id) => document.getElementById(id);
const offline = location.protocol === "file:" || location.protocol === "about:";
if (offline || self !== top) $("home").removeAttribute("href");
if (self !== top) {
  document.body.classList.add("embedded");

  document.querySelector('a[href="about.html"]').href = "index.html#about";
  if (offline)
    document.querySelector('a[href="index.html#about"]').onclick = (e) => {
      e.preventDefault();
      parent.location.hash = "about";
    };
}
const book = $("book");
const progress = reviewProgress($("reviewProgress"));
let games, game, current, black, opts, review;
let projectOpenings, studyOptions;
const trail = [];
const nodes = new Map();
const prefKey = "chessViewer.settings.1";
setupDepth($("reviewDepth"));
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
let defaultOpenings = $("showOpenings").checked;
function preferences() {
  opts = Object.fromEntries(controls.map((c) => [c.id, c[prop(c)]]));
  $("showOpenings").disabled = opts.hide;
  $("features").hidden = !opts.engine;
  $("speed").disabled = !opts.animate;
  $("floating").disabled = !opts.meter;
  $("reviewDepth").disabled = !opts.diamonds;
  $("threshold").disabled = !opts.diamonds;
  document.documentElement.style.setProperty("--size", opts.size / 100);
  try {
    if (projectOpenings === undefined) defaultOpenings = opts.showOpenings;
    localStorage.setItem(prefKey, JSON.stringify({ ...opts, showOpenings: defaultOpenings }));
  } catch {}
}
preferences();
$("settings").onchange = preferences;
$("settings").onclose = () => {
  preferences();
  render();
};
$("options").onclick = () => {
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
let session,
  positions = {},
  activeIndex,
  restoring = false;
function storageWarning() {
  $("storageWarning").hidden = false;
  $("storageWarning").textContent =
    "Session could not be saved. Keep a copy of your game.";
}
function remember() {
  if (!game || restoring) return;
  positions[activeIndex] = {
    move: key(current),
    black,
    closed: game.closed || [],
  };
  session?.save({ activeIndex, positions, showOpenings: opts.showOpenings });
}
async function read(text, example = false, bookmark = null, name = "", kind = "auto") {
  const collection = loadGames(text, name, kind);
  const { data } = collection;
  if (!collection.games.length) throw Error("No games found.");
  if (!restoring && session) {
    document.body.inert = true;
    try {
      await session.replace(text);
    } finally {
      document.body.inert = false;
    }
  }
  // A project supplies the initial display setting. A reader's override
  // stays with its bookmark and never changes the imported project.
  studyOptions = data?.options;
  projectOpenings = typeof data?.options?.showOpenings === "boolean"
    ? data.options.showOpenings : undefined;
  $("showOpenings").checked = typeof bookmark?.showOpenings === "boolean"
    ? bookmark.showOpenings : projectOpenings ?? defaultOpenings;
  preferences();
  positions = bookmark?.positions || {};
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
  const index = bookmark?.activeIndex;
  selectGame(
    Number.isInteger(index) && games[index] ? index : collection.activeGame,
  );
}
function selectGame(index) {
  $("games").selectedIndex = index;
  trail.length = 0;
  activeIndex = index;
  game = games[index];
  const saved = positions[index];
  current = findKey(saved?.move, game.root) || game.selected || game.root;
  black = saved?.black ?? game.orientation === "black";
  game.closed = Array.isArray(saved?.closed) ? saved.closed : [];
  $("names").textContent = names(game);
  $("event").textContent = [game.tags.Event, game.tags.Date]
    .filter((x) => x && !x.startsWith("?"))
    .join(" · ");
  $("result").textContent = game.tags.Result === "*" ? "" : game.tags.Result;
  render();
}
$("games").onchange = () => selectGame($("games").selectedIndex);
const menu = $("fileMenu");
document.addEventListener("click", (event) => {
  if (!menu.contains(event.target)) menu.open = false;
});
menu.onkeydown = (e) => {
  if (e.key === "Escape") {
    menu.open = false;
    menu.querySelector("summary").focus();
  }
};
$("clearSession").onclick = async () => {
  menu.open = false;
  if (
    !confirm(
      "Clear the saved ChessViewer session and return to the example? Your editor drafts and viewer settings will stay intact.",
    )
  )
    return;
  try {
    if (!session) throw Error();
    await session.clear();
    $("storageWarning").hidden = true;
  } catch {
    $("storageWarning").hidden = false;
    $("storageWarning").textContent =
      "Unable to clear the saved session in this browser.";
  }
  $("source").value = "";
  restoring = true;
  try {
    await read(EXAMPLE, true);
  } finally {
    restoring = false;
  }
};
$("loadExample").onclick = async () => {
  menu.open = false;
  await read(EXAMPLE, true);
};
$("open").onclick = $("importPgn").onclick = (event) => {
  $("file").accept = event.currentTarget.id === "open" ? studyFiles : pgnFiles;
  menu.open = false;
  files.pick($("file"), event.currentTarget.id === "open" ? "study" : "pgn");
};
const files = localFiles("viewer", openLocalGame);
$("file").accept = studyFiles;
$("file").onchange = async (e) => {
  const f = e.target.files[0];
  e.target.value = "";
  if (f) openLocalGame(f, e.target.accept === studyFiles ? "study" : "pgn").catch(fileError);
};
async function openLocalGame(f, kind) {
  const { text, legacy } = await readFile(f);
  await read(text, false, null, f.name, kind);
  notifyFile((kind === "study" ? "Opened " : "Imported ") + f.name + ".", legacy);
  return true;
}
$("paste").onclick = () => {
  menu.open = false;
  $("error").textContent = "";
  $("importer").showModal();
  $("source").focus();
};
$("load").onclick = async () => {
  try {
    await read($("source").value);
    $("importer").close();
    $("source").value = "";
    notifyFile("Loaded pasted game data.");
  } catch (err) {
    fileError(err);
  }
};

function notation() {
  nodes.clear();
  let diagrams = 0,
    variations = 0;
  const note = (s) => (!opts.hide && s ? "<p>" + esc(s) + "</p>" : "");
  function entry(n, side, pair = false, label = "") {
    nodes.set(n.id, n);
    let html = note(visibleComment(n.before));
    if (n.move)
      html +=
        '<button class="move" id="m' +
        n.id +
        '" data-node="' +
        n.id +
        '">' +
        esc(
          pair && (opts.hide || !visibleComment(n.before))
            ? n.move.san
            : moveName(n),
        ) +
        (opts.hide ? "" : n.nags.map((k) => nagSymbol(k) || "$" + k).join("")) +
        '</button><span class="diamond" hidden>◇</span>';
    if (n.resultEnd) html += ' <strong class="game-end">' + outcome(game.tags.Result) + '</strong>';
    if (side && !n.children.length) {
      const target = resumeAt(n);
      const label = esc("Return to " + moveName(target));
      html +=
        '<button class="resume" id="return-' +
        n.id +
        '" data-node="' +
        target.id +
        '" title="' +
        label +
        '" aria-label="' +
        label +
        '">↩</button>';
    }
    if (label) html += '<p class="opening-note">' + esc(label) + "</p>";
    html += note(visibleComment(n.after));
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
      first = true,
      pair = false;
    for (; n; n = n.children[0]) {
      const name = opts.showOpenings && !opts.hide ? openingNote(n) : "";
      let label = name.replace(/^([A-E]\d{2}) — /, "[$1] — ");
      if (label && (n.after.includes(label) || n.before.includes(label) || n.before.includes(name)))
        label = "";
      html += entry(n, side, pair, label);
      pair =
        n.parent.fen.split(" ")[1] === "w" &&
        (opts.hide || (!label && !visibleComment(n.after) && !n.marker)) &&
        ((first && side) || n.parent.children.length === 1);
      if (!first || !side)
        for (const alt of n.parent.children.slice(1)) {
          html +=
            '<details open><summary aria-label="Toggle variation"><span>' +
            esc(moveName(alt)) +
            "</span></summary>" +
            line(alt, true) +
            "</details>";
        }
      if (n.resultEnd && n.children.length) {
        return html + '<section class="continuation"><strong>' + continuationTitle +
          '</strong><br>' + line(n.children[0]) + '</section>';
      }
      first = false;
    }
    return html;
  }
  book.innerHTML = entry(game.root, false) + line(game.root.children[0]);
  if (opts.fan) applyFigurineNotation(book);
  const branches = book.querySelectorAll("details");
  branches.forEach((branch, index) => {
    branch.dataset.branch = index;
  });
  for (const index of game.closed)
    if (branches[index]) branches[index].open = false;
}
book.addEventListener(
  "toggle",
  (e) => {
    const branch = e.target;
    if (!branch.matches("details") || !book.contains(branch)) return;
    const index = Number(branch.dataset.branch);
    const closed = new Set(game.closed);
    if (closed.has(index) === !branch.open) return;
    if (branch.open) closed.delete(index);
    else closed.add(index);
    game.closed = [...closed];
    remember();
  },
  true,
);
book.onclick = (e) => {
  const button = e.target.closest("button");
  if (!button) return;
  if (button.dataset.ref) {
    const n = nodes.get(+button.dataset.ref);
    $("reference").textContent = button.textContent + " · " + moveName(n);
    $("figure").innerHTML = diagram(displayMarker(n), 0);
    $("picture").showModal();
  } else visit(nodes.get(+button.dataset.node));
};
function display(value) {
  if (!value) {
    $("bar").hidden = true;
    $("status").textContent = "Position timed out";
    return;
  }
  $("bar").hidden = !opts.meter;
  const sign = current.fen.split(" ")[1] === "w" ? 1 : -1;
  const pawns =
    value.mate !== undefined
      ? (value.mate > 0 ? 12 : -12) * sign
      : (value.cp * sign) / 100;
  $("fill").style.transform = $("pointer").style.transform =
    "translateY(" + (50 - 49 * Math.tanh(pawns / 4)) + "%)";
  if (opts.meter && opts.floating) {
    $("evaluation").innerHTML = nagSymbol(positionNag(value, sign));
    $("evaluation").hidden = false;
  }
  $("bar").removeAttribute("aria-busy");
  $("status").textContent = "";
}
function render() {
  review?.stop();
  review = null;
  progress.message();
  notation();
  $("status").textContent = "";
  $("bar").hidden = true;
  $("evaluation").hidden = true;
  $("fill").style.removeProperty("transform");
  $("pointer").style.removeProperty("transform");
  if (opts.engine && !opts.hide && (opts.meter || opts.diamonds)) {
    $("bar").hidden = !opts.meter;
    review = startReview(
      game.root,
      () => current,
      opts,
      display,
      (n) => ($("m" + n.id).nextElementSibling.hidden = false),
      () => {
        $("bar").hidden = true;
        $("status").textContent = "Engine unavailable";
      },
      progress,
    );
  }
  navigate(current, false);
  for (const i of game.closed) {
    const branch = book.querySelector('[data-branch="' + i + '"]');
    if (branch) branch.open = false;
  }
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
  setEnding(false);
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
    "</span>";
  drawBoard(
    $("board"),
    $("caption"),
    n,
    animate ? previous : null,
    black,
    opts,
  );
  if (isContinuation(n)) $("caption").textContent += " · Continuation";
  $("bar").classList.toggle("flipped", black);
  if (!$("bar").hidden) $("bar").setAttribute("aria-busy", "true");
  review?.run();
  $("first").disabled = !n.parent;
  $("prev").disabled = !trail.length && !n.parent;
  $("next").disabled = !forward(n);
  $("last").disabled = !n.children.length;
  remember();
}
// At a branch end, replay the move this variation replaced. Stop at
// the nearest fork so a nested line returns to its enclosing variation.
function resumeAt(n) {
  while (n.parent) {
    const preferred = n.parent.children[0];
    if (preferred !== n) return preferred;
    n = n.parent;
  }
  return null;
}
function forward(n) {
  return n.children[0] || resumeAt(n);
}
function visit(target) {
  if (target === current) return setEnding(false);
  if (!target) return;
  trail.push(current);
  navigate(target);
}
$("first").onclick = () => {
  trail.length = 0;
  navigate(game.root, false);
};
// The return cue is a reading step only. Keep the position, engine and
// navigation history intact until the reader advances again.
function setEnding(active) {
  $("ending").hidden = !active;
  const next = $("next");
  next.textContent = active ? "↩" : "›";
  const label = active
    ? "Return to " + moveName(resumeAt(current))
    : "Next move";
  next.title = label + " (Right)";
  next.setAttribute("aria-label", label);
  if (!current) return;
  const marker = $("return-" + current.id);
  if (!marker) return;
  marker.classList.toggle("pending", active);
  if (active) {
    $("destination").textContent = marker.closest("details details")
      ? "Advance to return to the parent variation."
      : "Advance to return to the mainline.";
    for (
      let p = marker.closest("details");
      p;
      p = p.parentElement.closest("details")
    )
      p.open = true;
    const bounds = book.getBoundingClientRect(),
      rect = marker.getBoundingClientRect();
    if (rect.top < bounds.top || rect.bottom > bounds.bottom)
      book.scrollTop += rect.top - bounds.top - bounds.height / 2;
  }
}
$("prev").onclick = () => {
  if (!$("ending").hidden) return setEnding(false);
  navigate(trail.pop() || current.parent);
};
$("next").onclick = () => {
  if (!current.children.length && $("ending").hidden) return setEnding(true);
  visit(forward(current));
};
$("last").onclick = () => {
  let end = current;
  while (end.children.length && (!end.resultEnd || end === current)) {
    trail.push(end);
    end = end.children[0];
  }
  navigate(end, false);
};
document.addEventListener("keydown", (e) => {
  if (!current || restoring || menu.open) return;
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
  }[e.key];
  if (!action) return;
  e.preventDefault();
  if (e.repeat && action === "next" && !$("ending").hidden) return;
  $(action).click();
});
$("flip").onclick = () => {
  black = !black;
  navigate(current, false);
};
$("fen").onclick = async () => {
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
  const body = projectMarkdown(
    projectData({
      ...game,
      selected: current,
      orientation: black ? "black" : "white",
      options: studyOptions,
      filename: "viewer",
    }),
  );
  const name = "viewer.cbpgn";
  const fallback = () => {
    downloadFile(body, name);
    notifyFile("Download started: " + name);
    $("status").textContent = "Open the download in ChessAnnotator.";
  };
  if (offline) return fallback();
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
if (offline) $("edit").textContent = "Download for ChessAnnotator";
async function initialize() {
  restoring = true;
  document.body.inert = true;
  try {
    session = await openSession(storageWarning);
    const saved = await session.restore();
    await read(saved.source?.text ?? EXAMPLE, !saved.source || saved.source.text === EXAMPLE, saved.bookmark);
  } catch {
    $("storageWarning").hidden = false;
    $("storageWarning").textContent =
      "Session unavailable. Keep a copy of your game.";
    await read(EXAMPLE, true);
  } finally {
    restoring = false;
    document.body.inert = false;
  }
}
initialize();
