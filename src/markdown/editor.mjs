import { localFiles } from "../local-files.mjs";
import { fileError, notifyFile } from "../file-feedback.mjs";
import { checkFile, loadGames, publishCollection, readFile, pgnFiles, studyFiles } from "../formats.mjs";
import { safeFilename } from "../export.mjs";
import { assignDiagramNumbers } from "../shared/diagram-links.mjs";
import { starter, previewDelay } from "./starter.mjs";
import { sample } from "./guide.mjs";
import {
  NAG_MENU_GROUPS,
  NAG_MENU_SYMBOLS,
  annotationLabel,
  fill,
} from "../shared/annotations.mjs";
import {
  NAG_META,
  CONFIG,
  START_FEN,
  DIAGRAM_DEFAULT_KEYS,
  readEndnote,
  noteReference,
  esc,
  parseSquare,
  parseFen,
  params,
  diagramColor,
  diagramToggle,
  diagram,
  diagramFence,
  nagSymbol,
  annotationTokens,
  annotationSpacing,
  movesFence,
  parseGameTags,
  formatGameDate,
  compactGameFence,
  gameFence,
  figurineIsBold,
  figurineIsItalic,
  makeFigurine,
  visibleTextNodes,
  applyFigurineNotation,
} from "../shared/renderer.mjs";
const el = (id) => document.getElementById(id);
const source = el("source"),
  preview = el("preview"),
  status = el("status");
let renderTimer,
  saveTimer,
  stale = false;
const manual = el("manualPreview");
const isSample = () => source.value === starter || source.value === sample;
let markdown;
const RUNNING_FIELDS = ["left", "center", "right"];
const LAYOUT_COMMANDS = ["pagebreak", "twocolumn", "onecolumn", "columnbreak"];
const PUBLICATION_COMMANDS = ["header", "footer", "pagenumber"];
const DEFAULT_FOOTER = Object.freeze({
  left: "",
  center: "{page}",
  right: "",
});
const readStored = (key, fallback = null) => {
  try {
    return localStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
};
const writeStored = (key, value) => {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
};
let lastStoredDraft = readStored(CONFIG.storage.draft);
let draftConflict = false;
function saveDraft() {
  const raw = source.value;
  try {
    const stored = localStorage.getItem(CONFIG.storage.draft);
    if (stored === raw) {
      lastStoredDraft = raw;
      draftConflict = false;
      return true;
    }
    // A draft written by another tab must not be silently overwritten.
    if (stored !== lastStoredDraft || draftConflict) {
      draftConflict = true;
      return false;
    }
    localStorage.setItem(CONFIG.storage.draft, raw);
    lastStoredDraft = raw;
    return true;
  } catch {
    return false;
  }
}
function draftStatus(saved, normal = "Saved locally") {
  return draftConflict
    ? "Autosave paused — draft changed in another tab. Save Document before reloading."
    : saved
      ? normal
      : "Autosave unavailable — use Save Document";
}
// Optional, intentionally restricted YAML-style front matter.
function publicationSettings(raw, warnings) {
  const settings = {
    diagram: Object.create(null),
    header: null,
    footer: null,
    columns: 1,
  };
  const match = raw.match(
    /^\uFEFF?---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/,
  );
  if (
    !match ||
    !/^(?:title|author|diagram|header|footer|columns|figurine|page-number):/m.test(
      match[1],
    )
  )
    return { body: raw, settings };
  let group = "";
  const unquote = (v) => (/^(['"]).*\1$/.test(v) ? v.slice(1, -1) : v);
  for (const line of match[1].split(/\r?\n/)) {
    if (!line.trim() || /^\s*#/.test(line)) continue;
    const m = line.match(/^( *)([a-z][a-z-]*):[ \t]*(.*)$/);
    if (!m) {
      warnings.push("Invalid front matter line: " + line.slice(0, 80));
      continue;
    }
    const [, indent, key, rawValue] = m,
      value = unquote(rawValue.trim());
    try {
      if (!indent) {
        group = "";
        if (["diagram", "header", "footer"].includes(key) && !value) {
          group = key;
          if (key !== "diagram")
            settings[key] = { left: "", center: "", right: "" };
        } else if (key === "title" || key === "author") settings[key] = value;
        else if (key === "columns") {
          if (!/^[12]$/.test(value)) throw Error("columns must be 1 or 2.");
          settings.columns = Number(value);
        } else if (key === "figurine")
          settings.figurine = diagramToggle(value, true, key);
        else if (key === "page-number")
          settings.pageNumber = pageNumberValue(value);
        else if (key === "header" || key === "footer")
          settings[key] = runningParts(value);
        else warnings.push("Unknown front matter setting: " + key);
      } else if (group === "diagram" && DIAGRAM_DEFAULT_KEYS.includes(key)) {
        if (key.endsWith("-color")) diagramColor(value, "", key);
        else if (key === "coordinates" || key === "number")
          diagramToggle(value, true, key);
        else if (
          key === "size" &&
          (!Number.isFinite(Number(value)) ||
            Number(value) < CONFIG.diagram.min ||
            Number(value) > CONFIG.diagram.max)
        )
          throw Error("Diagram size must be 180–700.");
        else if (key === "orientation" && !/^(white|black)$/i.test(value))
          throw Error("orientation must be white or black.");
        settings.diagram[key] = value;
      } else if (
        ["header", "footer"].includes(group) &&
        RUNNING_FIELDS.includes(key)
      )
        settings[group][key] = value;
      else warnings.push("Unknown nested front matter setting: " + key);
    } catch (error) {
      warnings.push(error.message);
    }
  }
  return { body: raw.slice(match[0].length), settings };
}
function runningParts(value) {
  if (value.trim().toLowerCase() === "off")
    return { left: "", center: "", right: "" };
  const parts = value.split("|").map((v) => v.trim());
  if (parts.length > 3)
    throw Error("Header/footer accepts at most three pipe-separated fields.");
  return {
    left: parts[0] || "",
    center: parts[1] || "",
    right: parts[2] || "",
  };
}
function pageNumberValue(value) {
  if (value.trim().toLowerCase() === "off") return null;
  if (!/^\d{1,6}$/.test(value) || Number(value) < 1)
    throw Error("Page number must be a positive integer or off.");
  return Number(value);
}
// Balanced brackets allow ordinary Markdown links inside single-line notes.
let renderedDiagrams = null;
let activeDiagram = null;
function editableDiagramRef(token, env) {
  if (!env?.diagramRefs || !token.map || token.level !== 0) return null;
  const first = env.lineMap[token.map[0]],
    last = env.lineMap[token.map[1] - 1];
  if (first === undefined || last <= first) return null;
  const opening = env.bodyLines[first].match(
    /^( {0,3})(`{3,}|~{3,})[ \t]*chess[ \t]*$/i,
  );
  const closing = env.bodyLines[last]?.match(/^ {0,3}(`{3,}|~{3,})[ \t]*$/);
  if (
    !opening ||
    !closing ||
    closing[1][0] !== opening[2][0] ||
    closing[1].length < opening[2].length
  )
    return null;
  const start = env.lineOffsets[first],
    end = Math.min(
      env.raw.length,
      env.lineOffsets[last] + env.bodyLines[last].length + 1,
    );
  return {
    start,
    end,
    indent: opening[1],
    block: env.raw.slice(start, end),
    data: params(token.content),
  };
}
const DIAGRAM_EDITOR_FIELDS = [
  "fen",
  "orientation",
  "size",
  "coordinates",
  "arrows",
  "highlight",
  "circles",
  "arrow-color",
  "highlight-color",
  "circle-color",
  "number",
  "caption",
];
// Preserve untouched directives, unknown properties, whitespace, and the original fence.
function patchDiagramBlock(ref, changes) {
  const trailing = ref.block.endsWith("\n") ? "\n" : "";
  const lines = ref.block
    .slice(0, ref.block.length - trailing.length)
    .split("\n");
  const opening = lines.shift(),
    closing = lines.pop();
  for (const [key, value] of Object.entries(changes)) {
    const aliases = key === "circles" ? ["circle", "circles"] : [key];
    const matches = [];
    lines.forEach((line, index) => {
      const m = line.match(/^\s*([a-zA-Z][a-zA-Z-]*)\s*:/);
      if (m && aliases.includes(m[1].toLowerCase())) matches.push(index);
    });
    const at = matches.length ? matches[0] : lines.length;
    const indent = matches.length ? lines[at].match(/^\s*/)[0] : ref.indent;
    for (const index of matches.reverse()) lines.splice(index, 1);
    if (value) lines.splice(at, 0, indent + key + ": " + value);
  }
  return [opening, ...lines, closing].join("\n") + trailing;
}
function diagramEditorValue(data, key) {
  if (key === "circles")
    return [data.circles, data.circle].filter(Boolean).join(", ");
  if (key === "coordinates" || key === "number")
    return data[key] === undefined
      ? ""
      : String(diagramToggle(data[key], true, key));
  if (key === "orientation") return (data[key] || "").toLowerCase();
  return data[key] || "";
}
function openDiagramEditor(figure) {
  if (renderedDiagrams?.raw !== source.value) {
    flushPendingRender();
    return; // A stale preview must never edit another source block.
  }
  const ref = renderedDiagrams.refs[Number(figure.dataset.diagramEdit)];
  if (!ref) return;
  const dialog = el("diagramEditor"),
    form = el("diagramEditorForm");
  const initial = Object.create(null);
  for (const key of DIAGRAM_EDITOR_FIELDS) {
    const control = form.elements.namedItem(key);
    initial[key] = diagramEditorValue(ref.data, key);
    control.value = initial[key];
    if (key === "size" || key.endsWith("-color")) {
      const fallback = {
        size: CONFIG.diagram.defaultSize,
        "arrow-color": CONFIG.diagram.arrow,
        "highlight-color": CONFIG.diagram.highlight,
        "circle-color": CONFIG.diagram.circle,
      }[key];
      control.placeholder = String(renderedDiagrams.defaults[key] ?? fallback);
    }
  }
  activeDiagram = {
    ref,
    raw: source.value,
    defaults: renderedDiagrams.defaults,
    initial,
    figure,
  };
  el("diagramEditorError").hidden = true;
  dialog.showModal();
}
function diagramEditorError(error) {
  const node = el("diagramEditorError");
  node.textContent = error.message;
  node.hidden = false;
}
function currentDiagramEdit() {
  if (!activeDiagram || activeDiagram.raw !== source.value)
    throw Error(
      "The Markdown has changed. Close these options and reopen the diagram.",
    );
  const form = el("diagramEditorForm");
  const changes = Object.create(null);
  for (const key of DIAGRAM_EDITOR_FIELDS) {
    const value = form.elements.namedItem(key).value.trim();
    if (value !== activeDiagram.initial[key]) changes[key] = value;
  }
  const block = patchDiagramBlock(activeDiagram.ref, changes);
  const data = params(block.trimEnd().split("\n").slice(1, -1).join("\n"));
  const html = diagram({ ...activeDiagram.defaults, ...data }, 0); // Same validation as preview.
  return { block, html };
}
function exportableDiagramSvg(svg) {
  const copy = svg.cloneNode(true);
  copy.removeAttribute("tabindex");
  copy.removeAttribute("aria-haspopup");
  copy.setAttribute(
    "aria-label",
    copy
      .getAttribute("aria-label")
      .replace(/^Edit chess diagram: /, "Chess position, "),
  );
  copy.setAttribute("role", "img");
  return copy;
}
function bindDiagramEditor() {
  const dialog = el("diagramEditor"),
    form = el("diagramEditorForm");
  const close = () => dialog.close();
  el("diagramEditorClose").onclick = close;
  el("diagramEditorCancel").onclick = close;
  dialog.addEventListener("close", () => {
    activeDiagram = null;
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    try {
      const { block } = currentDiagramEdit();
      const { ref } = activeDiagram;
      close();
      if (block !== ref.block) insertEditorText(block, ref.start, ref.end);
    } catch (error) {
      diagramEditorError(error);
    }
  });
  el("diagramEditorSvg").onclick = () => {
    if (!form.reportValidity()) return;
    try {
      const { html } = currentDiagramEdit();
      const t = document.createElement("template");
      t.innerHTML = html;
      download(
        "chess-diagram-" +
          (Number(activeDiagram.figure.dataset.index) + 1) +
          ".svg",
        new XMLSerializer().serializeToString(t.content.querySelector("svg")),
        "image/svg+xml;charset=utf-8",
      );
      el("diagramEditorError").hidden = true;
    } catch (error) {
      diagramEditorError(error);
    }
  };
  el("diagramEditorRemove").onclick = () => {
    if (!activeDiagram || activeDiagram.raw !== source.value)
      return diagramEditorError(
        Error("The Markdown has changed. Reopen the diagram."),
      );
    if (!window.confirm("Remove this chess diagram from the Markdown?")) return;
    const { ref } = activeDiagram;
    close();
    insertEditorText("", ref.start, ref.end);
  };
  preview.addEventListener("keydown", (event) => {
    const figure = event.target.closest("figure[data-diagram-edit]");
    if (
      figure &&
      event.target === figure.querySelector(":scope > svg") &&
      ["Enter", " "].includes(event.key)
    ) {
      event.preventDefault();
      openDiagramEditor(figure);
    }
  });
}
// 04. Annotation engine
// Standard PGN NAG assignments (0–139), section 10 of the PGN specification.
// Labels are written for compact publication. Selected codes 140–146 are common nonstandard extensions.
function annotationInsertion(value, position, code) {
  const before = value[position - 1],
    after = value[position];
  const prefix =
    before && !/\s/.test(before) && before !== "(" && before !== "[" ? " " : "";
  const suffix =
    after && !/\s/.test(after) && !/[)\]},.;!?]/.test(after) ? " " : "";
  const token = prefix + "$" + code;
  return { text: token + suffix, cursor: position + token.length };
}
function insertAnnotation(code) {
  if (!Number.isInteger(code) || code <= 0 || !Object.hasOwn(NAG_META, code))
    return;
  // The textarea retains its selection after a menu receives focus.
  // Insert at the end of a selection rather than deleting selected text.
  const position = source.selectionEnd;
  const insertion = annotationInsertion(source.value, position, code);
  insertEditorText(insertion.text, position, position);
  source.setSelectionRange(insertion.cursor, insertion.cursor);
  queueRender();
}
function initAnnotations() {
  fill(el("annotations"), insertAnnotation);
  window.appendStudyText = (text, kind) => {
    const replace = !source.value.trim() || isSample();
    const start = replace ? 0 : source.value.length;
    if (!replace) {
      // A second settings block would become visible document content.
      text = text.replace(
        /^---\r?\nfigurine: (?:true|false)\r?\ncolumns: [12]\r?\n---(?:\r?\n)+/,
        "",
      );
    }
    const prefix = replace ? "" : "\n\n";
    insertEditorText(prefix + text.trim() + "\n", start, source.value.length);
    if (replace) rememberMarkdownFilename("");
    source.scrollTop = source.scrollHeight;
    render({
      start: start + prefix.length,
      label: kind === "diagram" ? "Diagram" : "Game",
    });
  };
}
function initMarkdown() {
  if (typeof window.markdownit !== "function") {
    render();
    preview.textContent =
      "The embedded Markdown-it parser failed to initialize. Reload ChessMarkdown or open a fresh copy.";
    return;
  }
  markdown = window.markdownit({
    html: false,
    linkify: true,
    typographer: true,
  });
  // Preserve escaped dollar codes before Markdown's normal escape processing.
  markdown.inline.ruler.before("escape", "literal_nag", (state, silent) => {
    const match = state.src
      .slice(state.pos, state.posMax)
      .match(/^\\(\$\d+)(?![\w]|[.,]\d)/);
    if (!match) return false;
    if (!silent) {
      const token = state.push("literal_nag", "", 0);
      token.content = match[1];
    }
    state.pos += match[0].length;
    return true;
  });
  markdown.renderer.rules.literal_nag = (tokens, idx) =>
    '<span class="literal-nag">' + esc(tokens[idx].content) + "</span>";
  markdown.inline.ruler.before("escape", "endnote", (state, silent) => {
    if (!state.env?.notes || state.env.inEndnote || state.linkLevel > 0)
      return false;
    const note = readEndnote(state.src.slice(0, state.posMax), state.pos);
    if (!note) return false;
    if (!silent) state.push("endnote", "", 0).content = note.content;
    state.pos = note.end;
    return true;
  });
  markdown.renderer.rules.endnote = (tokens, idx, options, env) =>
    noteReference(tokens[idx].content, env);
  const defaultFence = markdown.renderer.rules.fence;
  const renderFence = (tokens, idx, options, env, self) => {
    const lang = (tokens[idx].info || "").trim().toLowerCase();
    if (lang === "chess") {
      const html = diagramFence(
        tokens,
        idx,
        env?.warnings || [],
        env?.settings?.diagram,
      );
      if (!html.startsWith("<figure")) return html;
      const ref = editableDiagramRef(tokens[idx], env);
      if (!ref) return html;
      const id = env.diagramRefs.push(ref) - 1;
      return html
        .replace("<figure ", '<figure data-diagram-edit="' + id + '" ')
        .replace("<svg ", '<svg tabindex="0" aria-haspopup="dialog" ')
        .replace(
          'role="img" aria-label="Chess position, ',
          'role="button" aria-label="Edit chess diagram: ',
        );
    }
    if (lang === "moves")
      return movesFence(tokens[idx].content, env?.warnings || [], env);
    if (lang === "game") return gameFence(tokens[idx].content);
    if (/^game\s+compact(?:\s+result)?$/.test(lang))
      return compactGameFence(tokens[idx].content, /\bresult$/.test(lang));
    if (lang === "publication-command") {
      const match = tokens[idx].content
        .trimEnd()
        .match(/^(toc|header|footer|pagenumber)(?:[ \t]+(.*))?$/);
      if (match)
        return (
          '<div data-layout-command="' +
          match[1] +
          '" data-value="' +
          esc(match[2] || "") +
          '"></div>'
        );
    }
    if (LAYOUT_COMMANDS.includes(lang))
      return `<div data-layout-command="${lang}"></div>`;
    return defaultFence(tokens, idx, options, env, self);
  };
  // Anchor the actual first imported block, even when pagination moves it
  // to the next column or groups its heading and diagram together.
  markdown.renderer.rules.fence = (tokens, idx, options, env, self) => {
    const html = renderFence(tokens, idx, options, env, self);
    const transfer = env?.transfer;
    if (!transfer || transfer.marked || !tokens[idx].map) return html;
    const offset = env.lineOffsets[env.lineMap[tokens[idx].map[0]]];
    if (!(offset >= transfer.start) || !html.trim()) return html;
    transfer.marked = true;
    return html.replace(/<(figure|div|header)\b/, "<$1 data-transfer-start");
  };
  render();
}
function normalize(m, lineMap) {
  let fence = null;
  return m
    .replace(/^\uFEFF/, "")
    .split(/\r\n?|\n/)
    .map((line, lineNumber) => {
      // Map expanded publication commands back to their original source line.
      const track = (value) => {
        if (lineMap) lineMap.push(...value.split("\n").map(() => lineNumber));
        return value;
      };
      const f = line.match(/^ {0,3}(`{3,}|~{3,})(.*)$/);
      if (f) {
        if (!fence) fence = f[1];
        else if (
          f[1][0] === fence[0] &&
          f[1].length >= fence.length &&
          !f[2].trim()
        )
          fence = null;
        return track(line);
      }
      const publication =
        !fence &&
        line.match(
          /^ {0,3}\\(toc|header|footer|pagenumber)(?:[ \t]+(.*))?[ \t]*$/,
        );
      if (publication)
        return track(
          "\n```publication-command\n" +
            publication[1] +
            " " +
            (publication[2] || "") +
            "\n```\n",
        );
      const cmd =
        !fence &&
        line.match(
          /^ {0,3}\\(pagebreak|twocolumn|onecolumn|columnbreak)[ \t]*$/,
        );
      return track(cmd ? "\n```" + cmd[1] + "\n```\n" : line);
    })
    .join("\n");
}
function fitPages(preview = el("preview")) {
  const available = preview.parentElement.clientWidth - CONFIG.page.outerMargin;
  preview.style.setProperty(
    "--page-scale",
    Math.max(0.1, Math.min(1, available / CONFIG.page.width)),
  );
}
// 08. Figurine and inline annotation rendering
// Recognize complete SAN piece moves and pawn promotions in visible text.
function inlineNagParts(text) {
  const parts = [];
  let last = 0,
    changed = false;
  for (const token of annotationTokens(text)) {
    const { start, end, code, escaped, raw } = token;
    if (!escaped && !Object.hasOwn(NAG_META, code)) continue;
    let before = text.slice(last, start);
    if (escaped) {
      parts.push(before, raw.slice(1));
    } else {
      const spacing = annotationSpacing(text, start, end, code);
      if (spacing.trim) before = before.replace(/[ \t]+$/, "");
      if (spacing.before) before += " ";
      parts.push(before, { code });
      if (spacing.after) parts.push(" ");
    }
    last = end;
    changed = true;
  }
  if (!changed) return null;
  parts.push(text.slice(last));
  return parts;
}
function applyInlineAnnotations(root) {
  const nodes = visibleTextNodes(
    root,
    ",.chess-move-line,.nag,.literal-nag,.game-header",
  ).filter((n) => n.nodeValue.includes("$"));
  for (const n of nodes) {
    const parts = inlineNagParts(n.nodeValue);
    if (!parts) continue;
    const frag = document.createDocumentFragment();
    const bold = figurineIsBold(n.parentElement),
      italic = figurineIsItalic(n.parentElement);
    for (const part of parts) {
      if (typeof part === "string") {
        frag.append(document.createTextNode(part));
        continue;
      }
      if (part.code === 0) continue;
      const template = document.createElement("template");
      template.innerHTML = nagSymbol(part.code);
      const glyph = template.content.firstElementChild;
      glyph.dataset.nagCode = String(part.code);
      if (bold) glyph.classList.add("nag-bold");
      if (italic) glyph.classList.add("nag-italic");
      frag.append(glyph);
    }
    n.replaceWith(frag);
  }
}
// 09. Publication layout
// Adjacent compact headers and diagrams are measured and paginated together.

function groupCompactGameDiagrams(root) {
  for (const header of Array.from(root.children)) {
    if (!header.classList.contains("game-compact")) continue;
    const diagram = header.nextElementSibling;
    if (!diagram || !diagram.classList.contains("diagram")) continue;
    const group = document.createElement("div");
    group.className = "game-diagram-group";
    group.style.width =
      diagram.style.width || CONFIG.diagram.defaultSize + "px";
    header.before(group);
    group.append(header, diagram);
  }
}
const imageSizes = new Map();
function imageKey(img) {
  try {
    return new URL(img.getAttribute("src"), document.baseURI).href;
  } catch {
    return img.getAttribute("src");
  }
}
function prepareImages(root) {
  for (const img of root.querySelectorAll("img")) {
    const dimensions = imageSizes.get(imageKey(img));
    if (
      dimensions &&
      !img.hasAttribute("width") &&
      !img.hasAttribute("height")
    ) {
      img.setAttribute("width", dimensions.width);
      img.setAttribute("height", dimensions.height);
    }
  }
}
function appendEndnotes(template, notes) {
  if (!notes.length) return;
  const root = template.content;
  const command = document.createElement("div");
  command.dataset.layoutCommand = "endnotes";
  root.append(command);
  const heading = document.createElement("h1");
  heading.textContent = "Endnotes";
  heading.dataset.generated = "true";
  root.append(heading);
  notes.forEach((note, i) => {
    const n = i + 1,
      item = document.createElement("div");
    item.className = "endnote-item";
    item.id = "endnote-" + n;
    const number = document.createElement("span");
    number.textContent = n + ".";
    const body = document.createElement("div");
    body.innerHTML = markdown.renderInline(note, { inEndnote: true });
    const back = document.createElement("a");
    back.className = "endnote-back";
    back.href = "#note-ref-" + n;
    back.textContent = "↩︎";
    back.setAttribute("aria-label", "Return to endnote " + n + " reference");
    body.append(back);
    item.append(number, body);
    root.append(item);
  });
}
function insertContents(root, warnings) {
  const commands = Array.from(root.children).filter(
    (n) => n.dataset.layoutCommand === "toc",
  );
  if (!commands.length) return;
  const command = commands[0],
    raw = command.dataset.value.trim();
  const depth = /^[123]$/.test(raw) ? Number(raw) : 2;
  if (raw && !/^[123]$/.test(raw))
    warnings.push("TOC depth must be 1, 2 or 3; using 2.");
  if (commands.length > 1)
    warnings.push("Only the first TOC directive is used.");
  commands.slice(1).forEach((n) => n.remove());
  const entries = [];
  for (
    let node = command.nextElementSibling;
    node;
    node = node.nextElementSibling
  ) {
    if (!/^H[1-3]$/.test(node.tagName) || Number(node.tagName[1]) > depth)
      continue;
    const label = node.cloneNode(true);
    label.querySelectorAll(".endnote-ref").forEach((n) => n.remove());
    node.id = "chess-heading-" + (entries.length + 1);
    entries.push({
      id: node.id,
      level: Number(node.tagName[1]),
      label: label.textContent,
    });
  }
  const heading = document.createElement("h1");
  heading.textContent = "Contents";
  heading.dataset.generated = "true";
  command.before(heading);
  for (const entry of entries) {
    const row = document.createElement("div");
    row.className = "toc-entry toc-level-" + entry.level;
    const link = document.createElement("a");
    link.href = "#" + entry.id;
    link.textContent = entry.label;
    const page = document.createElement("span");
    page.className = "toc-page";
    page.dataset.target = entry.id;
    page.textContent = "—";
    row.append(link, page);
    command.before(row);
  }
  command.remove();
}
function headingText(node) {
  if (node.dataset.runningTitle !== undefined) return node.dataset.runningTitle;
  const copy = node.cloneNode(true);
  copy.querySelectorAll(".endnote-ref").forEach((n) => n.remove());
  copy
    .querySelectorAll("svg.fan-piece")
    .forEach((n) =>
      n.replaceWith(
        document.createTextNode(
          n.dataset.piece || n.getAttribute("aria-label") || "",
        ),
      ),
    );
  // Convert rendered annotations into their plain-text equivalents for running matter.
  for (const nag of copy.querySelectorAll(".nag[data-nag-code]")) {
    const meta = NAG_META[Number(nag.dataset.nagCode)];
    if (!meta) continue;
    const symbol = NAG_MENU_SYMBOLS[meta.symbol] || meta.symbol;
    nag.replaceWith(
      document.createTextNode(
        symbol
          ? symbol + (meta.side ? " " + meta.side : "")
          : "(" + meta.label + ")",
      ),
    );
  }
  return copy.textContent.trim();
}
// Apply running matter and fill TOC labels after body placement.
function finalizePages(pageInfo, settings, preview) {
  let chapter = "",
    section = "";
  const resolve = (text, info) =>
    info.number === null && text.includes("{page}")
      ? ""
      : text.replace(
          /\{(page|pages|chapter|section|title|author)\}/g,
          (_, key) =>
            ({
              page: info.number ?? "",
              pages: pageInfo.size,
              chapter,
              section,
              title: settings.title || "",
              author: settings.author || "",
            })[key],
        );
  for (const [page, info] of pageInfo) {
    const headings = Array.from(
      page.querySelectorAll(".page-column > h1,.page-column > h2"),
    ).filter((h) => !h.dataset.generated);
    const firstH1 = headings.find((h) => h.tagName === "H1");
    if (firstH1) {
      chapter = headingText(firstH1);
      section = "";
    }
    const firstH2 = headings.find(
      (h) =>
        h.tagName === "H2" &&
        (!firstH1 ||
          h.compareDocumentPosition(firstH1) &
            Node.DOCUMENT_POSITION_PRECEDING),
    );
    if (firstH2) section = headingText(firstH2);
    for (const type of ["header", "footer"]) {
      const values = info[type];
      if (!values) continue;
      const band = document.createElement("div");
      band.className = "running-" + type;
      for (const key of RUNNING_FIELDS) {
        const cell = document.createElement("span");
        cell.textContent = resolve(values[key] || "", info);
        band.append(cell);
      }
      if (band.textContent.trim()) page.append(band);
    }
    for (const h of headings) {
      if (h.tagName === "H1") {
        chapter = headingText(h);
        section = "";
      } else section = headingText(h);
    }
    page.dataset.pageNumber = info.number ?? "";
  }
  // TOC number cells reserve fixed width so filling page numbers cannot reflow entries.
  for (const cell of preview.querySelectorAll(".toc-page")) {
    const target = preview.querySelector("#" + cell.dataset.target);
    cell.textContent = target?.closest(".sheet")?.dataset.pageNumber || "—";
  }
}
function paginate(
  html,
  settings = { diagram: {}, columns: 1 },
  notes = [],
  warnings = [],
  preview = el("preview"),
) {
  const template = document.createElement("template");
  template.innerHTML = html;
  appendEndnotes(template, notes);
  insertContents(template.content, warnings);
  prepareImages(template.content);
  for (const link of template.content.querySelectorAll("a[href]")) {
    if (/^https?:\/\//i.test(link.getAttribute("href"))) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
  }
  assignDiagramNumbers(template.content, el("numberDiagrams").checked);
  groupCompactGameDiagrams(template.content);
  // Apply figurines first, keeping the original complete move text available.
  if (settings.figurine ?? el("figurineNotation").checked)
    applyFigurineNotation(template.content);
  applyInlineAnnotations(template.content);
  for (const h of template.content.querySelectorAll("h1,h2"))
    h.dataset.runningTitle = headingText(h);
  const previousScroll = preview.parentElement.scrollTop;
  preview.replaceChildren();
  preview.style.setProperty("--page-scale", "1");
  let sheet,
    content,
    columns = [],
    active = 0,
    oversized = 0,
    mode = settings.columns || 1;
  let header = settings.header,
    footer = settings.footer ?? DEFAULT_FOOTER;
  let nextNumber = settings.pageNumber === undefined ? 1 : settings.pageNumber;
  const pageInfo = new Map();
  function newPage() {
    sheet = document.createElement("article");
    sheet.className = "sheet";
    content = document.createElement("div");
    content.className = "page-content" + (mode === 2 ? " two-column" : "");
    columns = Array.from({ length: mode }, () => {
      const c = document.createElement("div");
      c.className = "page-column";
      content.append(c);
      return c;
    });
    active = 0;
    pageInfo.set(sheet, { header, footer, number: nextNumber });
    if (nextNumber !== null) nextNumber++;
    sheet.append(content);
    preview.append(sheet);
  }
  function empty() {
    return columns.every((c) => !c.childElementCount);
  }
  function discardEmptyPage() {
    if (!empty()) return;
    nextNumber = pageInfo.get(sheet).number;
    pageInfo.delete(sheet);
    sheet.remove();
  }
  function advance() {
    if (active + 1 < mode) active++;
    else newPage();
  }
  function exceeds(c) {
    return c.scrollHeight > c.clientHeight + CONFIG.page.overflowTolerance;
  }
  // A single long variation or comment can exceed even an empty column.
  // Split only between words, keeping inline SVG, NAGs and note links intact.
  function splitMove(row, column) {
    if (!row.classList.contains("chess-move-line")) return null;
    const span = row.firstElementChild;
    const cuts = [];
    for (const child of span.childNodes) {
      if (child.nodeType !== Node.TEXT_NODE) continue;
      for (const match of child.data.matchAll(/\s+/g)) {
        if (match.index) cuts.push([child, match.index]);
      }
    }
    const range = document.createRange();
    range.setStart(span, 0);
    const bottom =
      column.getBoundingClientRect().bottom -
      parseFloat(getComputedStyle(row).lineHeight) * 0.35;
    let lo = 0,
      hi = cuts.length;
    while (lo < hi) {
      const mid = Math.floor((lo + hi) / 2);
      range.setEnd(...cuts[mid]);
      if (range.getBoundingClientRect().bottom <= bottom) lo = mid + 1;
      else hi = mid;
    }
    if (!lo) return null;
    range.setStart(...cuts[lo - 1]);
    range.setEnd(span, span.childNodes.length);
    const rest = row.cloneNode(false);
    rest.removeAttribute("id");
    const body = span.cloneNode(false);
    body.append(range.extractContents());
    rest.append(body);
    row.classList.remove("move-keep");
    return rest;
  }
  newPage();
  for (let node of Array.from(template.content.children)) {
    const cmd = node.dataset.layoutCommand;
    if (PUBLICATION_COMMANDS.includes(cmd)) {
      try {
        const info = pageInfo.get(sheet);
        if (cmd === "pagenumber") {
          nextNumber = pageNumberValue(node.dataset.value);
          if (empty()) {
            info.number = nextNumber;
            if (nextNumber !== null) nextNumber++;
          }
        } else {
          const value = runningParts(node.dataset.value);
          if (cmd === "header") header = value;
          else footer = value;
          if (empty()) info[cmd] = value;
        }
      } catch (error) {
        warnings.push(error.message);
      }
      continue;
    }
    if (cmd === "endnotes") {
      mode = 1;
      discardEmptyPage();
      newPage();
      continue;
    }
    if (cmd === "pagebreak") {
      newPage();
      continue;
    }
    if (cmd === "columnbreak") {
      advance();
      continue;
    }
    if (cmd === "twocolumn" || cmd === "onecolumn") {
      mode = cmd === "twocolumn" ? 2 : 1;
      discardEmptyPage();
      newPage();
      continue;
    }
    let c = columns[active],
      hadContent = c.childElementCount > 0;
    c.append(node);
    if (
      exceeds(c) &&
      hadContent &&
      node.classList.contains("chess-move-line") &&
      node.offsetHeight > c.clientHeight
    ) {
      const rest = splitMove(node, c);
      if (rest) {
        advance();
        c = columns[active];
        c.append(rest);
        node = rest;
        hadContent = false;
      }
    }
    if (exceeds(c) && hadContent) {
      node.remove();
      // Carry headings and linked move/opening lines with the next block when both fit.
      // Never empty an existing column or override an explicit layout break.
      const previousColumn = c;
      const headings = [];
      for (
        let tail = c.lastElementChild;
        tail &&
        (/^H[1-6]$/.test(tail.tagName) || tail.classList.contains("move-keep"));
        tail = tail.previousElementSibling
      ) {
        headings.unshift(tail);
      }
      if (headings.length === c.childElementCount) headings.length = 0;
      advance();
      c = columns[active];
      c.append(...headings, node);
      if (headings.length && exceeds(c) && !node.matches(".chess-move-line"))
        previousColumn.append(...headings);
    }
    while (exceeds(c)) {
      const rest = splitMove(node, c);
      if (!rest) break;
      advance();
      c = columns[active];
      c.append(rest);
      node = rest;
    }
    if (exceeds(c)) {
      sheet.classList.add("overflowing");
      oversized++;
      newPage();
    }
  }
  if (pageInfo.size > 1) discardEmptyPage();
  finalizePages(pageInfo, settings, preview);
  fitPages(preview);
  preview.parentElement.scrollTop = previousScroll;
  return {
    count: pageInfo.size,
    oversized,
    diagrams: preview.querySelectorAll(".diagram").length,
  };
}
function compose(raw, warnings, transfer, target) {
  const { body, settings } = publicationSettings(raw, warnings);
  const notes = [],
    lineMap = [],
    diagramRefs = [];
  const bodyLines = body.split("\n");
  let offset = raw.length - body.length;
  const lineOffsets = bodyLines.map((line) => {
    const start = offset;
    offset += line.length + 1;
    return start;
  });
  const normalized = normalize(body, lineMap);
  const pages = paginate(
    markdown.render(normalized, {
      warnings,
      settings,
      notes,
      diagramRefs,
      lineMap,
      lineOffsets,
      transfer,
      bodyLines,
      raw,
    }),
    settings,
    notes,
    warnings,
    target,
  );
  return { pages, settings, diagramRefs };
}
function render(transfer = null) {
  clearTimeout(renderTimer);
  renderTimer = undefined;
  clearTimeout(saveTimer);
  stale = false;
  const raw = source.value;
  const saved = saveDraft();
  if (!markdown) {
    status.textContent =
      draftStatus(saved, "Draft saved") +
      " · Markdown parser could not load. Reload when connected.";
    return;
  }
  const warnings = [];
  try {
    const { pages, settings, diagramRefs } = compose(
      raw,
      warnings,
      transfer,
      preview,
    );
    renderedDiagrams = { raw, refs: diagramRefs, defaults: settings.diagram };
    const messages = [
      draftStatus(saved),
      pages.count + " page(s)",
      pages.diagrams + " chess diagram(s)",
    ];
    if (pages.oversized)
      warnings.push(
        pages.oversized + " oversized block(s); split them before printing.",
      );
    const diagramErrors = preview.querySelectorAll(".diagram-error").length;
    if (diagramErrors)
      warnings.push(diagramErrors + " invalid diagram or game header(s).");
    messages.push(
      warnings.length
        ? "Warning: " +
            warnings[0] +
            (warnings.length > 1
              ? " (+" + (warnings.length - 1) + " more)"
              : "")
        : "Print-ready SVG",
    );
    if (transfer) {
      const target = preview.querySelector("[data-transfer-start]");
      if (target) {
        target.removeAttribute("data-transfer-start");
        const sheet = target.closest(".sheet");
        const area = preview.parentElement;
        const inset = area.querySelector(".panel-heading").offsetHeight + 12;
        area.scrollTop +=
          target.getBoundingClientRect().top -
          area.getBoundingClientRect().top -
          inset;
        messages.unshift(
          transfer.label +
            " inserted on page " +
            (sheet.dataset.pageNumber ||
              Array.from(preview.querySelectorAll(".sheet")).indexOf(sheet) +
                1),
        );
      } else {
        messages.unshift(
          transfer.label +
            " added to source. Check the Markdown near the insertion.",
        );
      }
    }
    status.textContent = messages.join(" · ");
    status.title = warnings.join("\n");
  } catch (error) {
    status.textContent =
      draftStatus(saved, "Draft saved") +
      " · Rendering error: " +
      error.message;
    status.title = error.message;
  }
}
function queueRender() {
  clearTimeout(renderTimer);
  stale = true;
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    const saved = saveDraft();
    if (!saved || manual.checked)
      status.textContent = draftStatus(saved) + " · Preview pending";
  }, CONFIG.timing.renderDelay);
  if (!manual.checked)
    renderTimer = setTimeout(render, previewDelay(source.value.length));
}
function flushPendingRender() {
  if (stale) render();
}
let printSvgHidden = false;
function preparePrint() {
  if (preview.classList.contains("show-svg-buttons")) {
    printSvgHidden = true;
    preview.classList.remove("show-svg-buttons");
    render();
  } else flushPendingRender();
}
function restorePrint() {
  if (!printSvgHidden) return;
  printSvgHidden = false;
  preview.classList.toggle("show-svg-buttons", el("showSvg").checked);
  render();
}
function onImageLoad(event) {
  const img = event.target;
  if (img.tagName !== "IMG" || !img.naturalWidth || !img.naturalHeight) return;
  const key = imageKey(img);
  const previous = imageSizes.get(key);
  if (
    previous &&
    previous.width === img.naturalWidth &&
    previous.height === img.naturalHeight
  )
    return;
  imageSizes.set(key, { width: img.naturalWidth, height: img.naturalHeight });
  if (!manual.checked || !stale) queueRender();
}
// 10. Storage, file handling and editor controls
function download(filename, content, type) {
  const blob = new Blob([content], { type }),
    url = URL.createObjectURL(blob),
    a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), CONFIG.timing.downloadCleanup);
}
// Suggested names persist independently of the active file handle.
let markdownFilename = readStored(CONFIG.storage.filename, "");
let lastFileSource = null;
let loadRequest = 0;
function confirmReplace() {
  return (
    source.value === lastFileSource ||
    isSample() ||
    window.confirm(
      "Replace the current document? Save your document first if you want to keep your changes.",
    )
  );
}
function replaceDocument(text, filename) {
  files.forget();
  source.value = text;
  fallbackUndo.length = fallbackRedo.length = 0;
  lastFileSource = source.value;
  source.scrollTop = preview.parentElement.scrollTop = 0;
  rememberMarkdownFilename(filename);
  imageSizes.clear();
  render();
}
function normalizeMarkdownFilename(value) {
  let name = String(value || "")
    .trim()
    .replace(/[<>:"/\\|?*\u0000-\u001f\u007f]/g, "-")
    .replace(/[. ]+$/g, "");
  if (!name) return "";
  name = name.replace(/\.(?:cbmd|md|txt)$/i, "") + ".cbmd";
  if (/^(?:CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])(?:\.|$)/i.test(name))
    name = "_" + name;
  return name;
}
function rememberMarkdownFilename(name) {
  markdownFilename = name;
  writeStored(CONFIG.storage.filename, name);
}
function suggestedMarkdownFilename() {
  if (markdownFilename) return normalizeMarkdownFilename(markdownFilename);
  const heading = source.value.match(/^#\s+(.+?)\s*#*\s*$/m);
  const title = heading ? heading[1].replace(/[*_`]/g, "") : "chessmarkdown";
  return normalizeMarkdownFilename(title) || "chessmarkdown.cbmd";
}
function saveMarkdown(as = false) {
  if (!files.canSave) return downloadMarkdown();
  return files.save(suggestedMarkdownFilename(), source.value, as, (name, text) => {
    rememberMarkdownFilename(name);
    lastFileSource = text;
  });
}
function downloadMarkdown() {
  const requested = window.prompt(
    "Save Document as:",
    suggestedMarkdownFilename(),
  );
  if (requested === null || !requested.trim()) return;
  const filename = normalizeMarkdownFilename(requested);
  if (!filename) {
    window.alert("Please enter a valid filename.");
    return;
  }
  download(filename, source.value, "text/markdown;charset=utf-8");
  notifyFile("Download started: " + filename);
  if (!files.canSave) {
    rememberMarkdownFilename(filename);
    lastFileSource = source.value;
  }
}
function diagramTemplate() {
  return "\n\n```chess\nfen: " + START_FEN + "\ncaption: New diagram\n```\n";
}
// Native textarea edits preserve undo on browsers that support insertText.
// A bounded, exact-state fallback protects programmatic edits if they do not.
const fallbackUndo = [],
  fallbackRedo = [];
function insertEditorText(
  text,
  start = source.selectionStart,
  end = source.selectionEnd,
) {
  const before = source.value;
  const expected = before.slice(0, start) + text + before.slice(end);
  const originalSelection = [source.selectionStart, source.selectionEnd];
  source.focus({ preventScroll: true });
  source.setSelectionRange(start, end);
  let native = false;
  try {
    document.execCommand("insertText", false, text);
    native = source.value === expected;
  } catch {
    native = source.value === expected;
  }
  if (!native) {
    if (source.value !== before) source.value = before;
    source.setRangeText(text, start, end, "end");
    fallbackUndo.push({
      before,
      after: expected,
      originalSelection,
      cursor: start + text.length,
    });
    if (fallbackUndo.length > 20) fallbackUndo.shift();
  }
  fallbackRedo.length = 0;
  queueRender();
}
function insertAtCursor(text) {
  const at = source.selectionEnd;
  insertEditorText(text, at, at);
}
function handleFallbackHistory(event) {
  if (!(event.ctrlKey || event.metaKey) || event.altKey) return;
  const key = event.key.toLowerCase();
  const redo = key === "y" || (key === "z" && event.shiftKey);
  if (key !== "z" && !redo) return;
  const from = redo ? fallbackRedo : fallbackUndo;
  const to = redo ? fallbackUndo : fallbackRedo;
  const edit = from[from.length - 1];
  if (!edit || source.value !== (redo ? edit.before : edit.after)) return;
  event.preventDefault();
  from.pop();
  to.push(edit);
  source.value = redo ? edit.after : edit.before;
  source.setSelectionRange(
    ...(redo ? [edit.cursor, edit.cursor] : edit.originalSelection),
  );
  queueRender();
}
function bindMenus() {
  const menus = [...document.querySelectorAll(".ui-menu")];
  const closeMenus = (except) =>
    menus.forEach((menu) => {
      if (menu !== except) menu.open = false;
    });
  function position(menu) {
    const panel = menu.querySelector(".menu-panel");
    panel.style.setProperty("--menu-offset", "0px");
    const rect = panel.getBoundingClientRect();
    panel.style.setProperty(
      "--menu-offset",
      Math.min(0, window.innerWidth - 12 - rect.right) + "px",
    );
    panel.style.setProperty(
      "--menu-height",
      Math.max(100, window.innerHeight - rect.top - 12) + "px",
    );
  }
  for (const menu of menus) {
    const trigger = menu.querySelector("summary");
    const controls = () => [
      ...menu.querySelectorAll(".menu-panel button, .menu-option input"),
    ];
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      const open = !menu.open;
      closeMenus();
      menu.open = open;
      if (open) position(menu);
    });
    menu.addEventListener("keydown", (event) => {
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      if (!menu.open) {
        closeMenus();
        menu.open = true;
        position(menu);
      }
      const items = controls(),
        index = items.indexOf(document.activeElement);
      const next =
        event.key === "Home"
          ? 0
          : event.key === "End"
            ? items.length - 1
            : event.key === "ArrowDown"
              ? (index + 1) % items.length
              : index < 0
                ? items.length - 1
                : (index - 1 + items.length) % items.length;
      items[next]?.focus();
    });
    menu.addEventListener("click", (event) => {
      const button = event.target.closest(".menu-panel button");
      if (!button) return;
      menu.open = false;
      if (
        document.activeElement === button ||
        document.activeElement === document.body
      )
        trigger.focus();
    });
  }
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".ui-menu")) closeMenus();
  });
  document.addEventListener("focusin", (event) => {
    closeMenus(event.target.closest(".ui-menu"));
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || el("help").classList.contains("open")) return;
    const open = menus.find((menu) => menu.open);
    if (open) {
      event.preventDefault();
      closeMenus();
      open.querySelector("summary").focus();
    }
  });
  window.addEventListener("resize", () =>
    menus.filter((menu) => menu.open).forEach(position),
  );
}
function endnoteInsertion(value, start, end) {
  const selected = value.slice(start, end);
  const wrapped = "^[" + selected + "]";
  const parsed = /[\r\n]/.test(selected) ? null : readEndnote(wrapped, 0);
  if (parsed?.end === wrapped.length)
    return { text: wrapped, start, end, selectPlaceholder: false };
  return { text: "^[Note text]", start: end, end, selectPlaceholder: true };
}
function insertGlobalSettings() {
  // Front matter is unique and must begin the source. Never overwrite an existing block.
  if (
    /^\uFEFF?---[ \t]*\r?\n(?:[ \t]*#.*\r?\n|[ \t]*\r?\n)*(?:[a-z][a-z-]*:|---[ \t]*(?:\r?\n|$))/.test(
      source.value,
    )
  ) {
    source.focus();
    source.setSelectionRange(0, 0);
    source.scrollTop = 0;
    return;
  }
  const settings =
    '---\ntitle: My Chess Document\ndiagram:\n  arrow-color: "#159a82"\n  highlight-color: "#e7c74a"\n  circle-color: "#c0392b"\n---\n\n';
  insertEditorText(settings, 0, 0);
  source.setSelectionRange(
    settings.indexOf("My Chess Document"),
    settings.indexOf("My Chess Document") + "My Chess Document".length,
  );
  source.scrollTop = 0;
}
function openHelp(section) {
  el("help").classList.add("open");
  document.querySelector(".topbar").inert = true;
  document.querySelector(".workspace").inert = true;
  el("closeHelp").focus({ preventScroll: true });
  el(section).scrollIntoView({ block: "start" });
}
function closeHelp() {
  el("help").classList.remove("open");
  document.querySelector(".topbar").inert = false;
  document.querySelector(".workspace").inert = false;
  el("helpButton").closest(".ui-menu").querySelector("summary").focus();
}
function bindControls() {
  bindMenus();
  bindDiagramEditor();
  source.addEventListener("input", queueRender);
  window.addEventListener("pagehide", saveDraft);
  window.addEventListener("beforeunload", (event) => {
    if (!saveDraft() && source.value !== lastFileSource && !isSample()) {
      event.preventDefault();
      event.returnValue = "";
    }
  });
  window.addEventListener("storage", (event) => {
    if (event.key === CONFIG.storage.draft || event.key === null) queueRender();
  });
  preview.addEventListener("load", onImageLoad, true);
  source.addEventListener("keydown", (e) => {
    handleFallbackHistory(e);
    if (e.defaultPrevented) return;
    if (
      e.key === "Tab" &&
      !e.shiftKey &&
      !e.ctrlKey &&
      !e.metaKey &&
      !e.altKey
    ) {
      e.preventDefault();
      const start = source.selectionStart,
        end = source.selectionEnd;
      insertEditorText("  ", start, end);
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && el("help").classList.contains("open")) {
      closeHelp();
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
      e.preventDefault();
      if (!e.repeat && !document.querySelector("dialog[open]")) saveMarkdown(e.shiftKey);
    }
  });
  el("insert").onclick = () => {
    insertAtCursor(diagramTemplate());
  };
  el("insertGame").onclick = () => {
    const selected = source.value.slice(
      source.selectionStart,
      source.selectionEnd,
    );
    const header =
      selected.trim() ||
      '[Event ""]\n[Site ""]\n[Date "????.??.??"]\n[Round "?"]\n[White ""]\n[Black ""]\n[Result "*"]\n[WhiteElo ""]\n[BlackElo ""]\n[ECO ""]\n[Opening ""]\n[Variation ""]\n[TimeControl ""]';
    const block = "\n\n```game\n" + header + "\n```\n\n";
    insertEditorText(block);
  };
  el("insertCompactGame").onclick = () => {
    const selected = source.value.slice(
      source.selectionStart,
      source.selectionEnd,
    );
    const header =
      selected.trim() ||
      '[White ""]\n[Black ""]\n[Site ""]\n[Date "????.??.??"]';
    const block = "\n\n```game compact\n" + header + "\n```\n\n";
    insertEditorText(block);
  };
  el("insertMoves").onclick = () => {
    const selected = source.value.slice(
      source.selectionStart,
      source.selectionEnd,
    );
    const moves = selected || "1. d4 Nf6\n2. Bf4 d5\n3. e3 e6";
    const block = "\n\n```moves\n" + moves.replace(/\r?\n$/, "") + "\n```\n\n";
    insertEditorText(block);
  };
  el("insertPage").onclick = () => {
    insertAtCursor("\n\n\\pagebreak\n\n");
  };
  for (const [id, cmd] of [
    ["twoColumn", "twocolumn"],
    ["columnBreak", "columnbreak"],
    ["oneColumn", "onecolumn"],
    ["insertToc", "toc 2"],
    ["insertHeader", "header {title} | | {chapter}"],
    ["insertFooter", "footer | {page} of {pages} |"],
    ["insertPageNumber", "pagenumber 1"],
  ]) {
    el(id).onclick = () => {
      insertAtCursor("\n\n\\" + cmd + "\n\n");
    };
  }
  if (typeof ResizeObserver !== "undefined")
    new ResizeObserver(() => requestAnimationFrame(() => fitPages())).observe(
      preview.parentElement,
    );
  el("insertSettings").onclick = insertGlobalSettings;
  el("insertEndnote").onclick = () => {
    const edit = endnoteInsertion(
      source.value,
      source.selectionStart,
      source.selectionEnd,
    );
    insertEditorText(edit.text, edit.start, edit.end);
    if (edit.selectPlaceholder)
      source.setSelectionRange(
        edit.start + 2,
        edit.start + edit.text.length - 1,
      );
  };
  files = localFiles("document", openLocalDocument);
  el("importGames").accept = studyFiles;
  el("importFile").onclick = el("importPgn").onclick = (event) => {
    el("importGames").accept = event.currentTarget.id === "importFile" ? studyFiles : pgnFiles;
    files.pick(el("importGames"), event.currentTarget.id === "importFile" ? "study" : "pgn");
  };
  el("openFile").onclick = () => files.pick(el("load"), "document");
  el("save").onclick = () => saveMarkdown();
  el("saveAs").onclick = () => saveMarkdown(true);
  el("downloadCopy").onclick = downloadMarkdown;
  el("print").onclick = () => {
    flushPendingRender();
    window.print();
  };
  window.addEventListener("beforeprint", preparePrint);
  window.addEventListener("afterprint", restorePrint);
  el("load").onchange = el("importGames").onchange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    // Clear immediately so selecting the same file again works after cancellation.
    e.target.value = "";
    await openLocalDocument(file, e.target.id === "load" ? "document"
      : e.target.accept === studyFiles ? "study" : "pgn");
  };
  async function openLocalDocument(file, kind) {
    const request = ++loadRequest;
    try {
      const { text, legacy } = await readFile(file);
      if (request !== loadRequest) return;
      if (kind !== "document") {
        const collection = loadGames(text, file.name, kind);
        const replace = !source.value.trim() || isSample();
        const lesson = publishCollection(collection);
        window.appendStudyText(lesson, "game");
        if (replace) rememberMarkdownFilename(normalizeMarkdownFilename(safeFilename(file.name)));
        notifyFile("Added " + file.name + " to your document.", legacy);
        return true;
      }
      checkFile(text, file.name, kind);
      if (!confirmReplace()) return;
      replaceDocument(
        text,
        normalizeMarkdownFilename(file.name.replace(/\.txt$/i, "")),
      );
      notifyFile("Opened " + file.name + ".", legacy);
      return true;
    } catch (error) {
      if (request === loadRequest) fileError(error);
    }
  };
  preview.addEventListener("click", (e) => {
    const btn = e.target.closest("button.export-svg");
    if (!btn) {
      const figure = e.target.closest("figure[data-diagram-edit]");
      if (
        figure &&
        e.target.closest("svg") === figure.querySelector(":scope > svg")
      )
        openDiagramEditor(figure);
      return;
    }
    const fig = btn.closest(".diagram"),
      svg = fig?.querySelector("svg");
    if (!svg) return;
    download(
      "chess-diagram-" + (Number(fig.dataset.index) + 1) + ".svg",
      new XMLSerializer().serializeToString(exportableDiagramSvg(svg)),
      "image/svg+xml;charset=utf-8",
    );
  });
  const guide = el("guideReader");
  el("readGuide").onclick = () => {
    guide.showModal();
    compose(sample, [], null, el("guidePages"));
    guide.scrollTop = 0;
  };
  el("closeGuide").onclick = () => guide.close();
  guide.onclose = () => el("guidePages").replaceChildren();
  el("newDocument").onclick = () => {
    if (!confirmReplace()) return;
    ++loadRequest;
    replaceDocument("", "");
    source.focus();
  };
  el("loadStarter").onclick = () => {
    if (!confirmReplace()) return;
    ++loadRequest;
    replaceDocument(starter, "");
  };
  el("loadGuide").onclick = () => {
    if (!confirmReplace()) return;
    ++loadRequest;
    guide.close();
    replaceDocument(sample, "");
  };
  el("helpButton").onclick = () => openHelp("help-title");
  el("shortcutHelp").onclick = () => openHelp("help-shortcuts");
  el("aboutHelp").onclick = () => openHelp("help-about");
  el("closeHelp").onclick = closeHelp;
  el("help").addEventListener("click", (e) => {
    if (e.target === el("help")) closeHelp();
  });
}
function initialize() {
  source.value = readStored(CONFIG.storage.draft, starter);
  manual.checked = readStored("chessBinderManualPreview") === "true";
  el("refreshPreview").hidden = !manual.checked;
  el("refreshPreview").onclick = () => render();
  manual.onchange = () => {
    writeStored("chessBinderManualPreview", String(manual.checked));
    el("refreshPreview").hidden = !manual.checked;
    flushPendingRender();
  };
  const showSvg = el("showSvg");
  showSvg.checked = readStored(CONFIG.storage.showSvg) === "true";
  const applySvgPreference = () =>
    preview.classList.toggle("show-svg-buttons", showSvg.checked);
  applySvgPreference();
  showSvg.addEventListener("change", () => {
    applySvgPreference();
    writeStored(CONFIG.storage.showSvg, String(showSvg.checked));
    render();
  });
  const figurineNotation = el("figurineNotation");
  figurineNotation.checked = readStored(CONFIG.storage.figurine) !== "false";
  figurineNotation.addEventListener("change", () => {
    writeStored(CONFIG.storage.figurine, String(figurineNotation.checked));
    render();
  });
  const numberDiagrams = el("numberDiagrams");
  numberDiagrams.checked =
    readStored(CONFIG.storage.numberDiagrams) !== "false";
  numberDiagrams.addEventListener("change", () => {
    writeStored(CONFIG.storage.numberDiagrams, String(numberDiagrams.checked));
    render();
  });
  bindControls();
  initAnnotations();
  initMarkdown();
}
let files;
initialize();
window.ChessMarkdown = Object.freeze({ version: CONFIG.version });
// Keep the former diagnostics name for compatibility.
window.ChessBinder = window.ChessMarkdown;
