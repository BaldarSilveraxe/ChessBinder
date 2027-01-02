import release from "../../package.json" with { type: "json" };
import { visibleComment } from "./pgn-comments.mjs";
import { SHAPES, PIECE_NOTICE } from "./artwork.mjs";
import { NAG_META, NAG_PATHS } from "./annotations.mjs";
const CONFIG = Object.freeze({
  version: release.version,
  diagram: Object.freeze({
    min: 180,
    max: 700,
    defaultSize: 350,
    square: 80,
    offset: 36,
    viewBox: 712,
    coordinateFontSize: 30,
    pieceViewBox: 45,
    light: "#f4eedf",
    dark: "#a1ae9e",
    arrow: "#159a82",
    highlight: "#e7c74a",
    circle: "#c0392b",
    coordinates: true,
    numbered: true,
    circleRadius: 35,
    circleStroke: 5,
    paper: "#fffdfa",
    border: "#2a3540",
  }),
  notation: Object.freeze({
    boldStrokeScale: 2,
    italicAngle: 12,
    nagStroke: 1.8,
  }),
  page: Object.freeze({ width: 816, outerMargin: 32, overflowTolerance: 1 }),
  timing: Object.freeze({ renderDelay: 130, downloadCleanup: 3000 }),
  // Preserve the original storage keys so existing drafts and preferences remain readable.
  storage: Object.freeze({
    draft: "chessBinderDraftV1",
    filename: "chessBinderMarkdownFilename",
    showSvg: "chessBinderShowSvg",
    figurine: "chessBinderFigurineNotation",
    numberDiagrams: "chessBinderNumberDiagrams",
  }),
});
const alpha = "abcdefgh";
const START_FEN = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
const DIAGRAM_DEFAULT_KEYS = [
  "size",
  "orientation",
  "coordinates",
  "number",
  "arrow-color",
  "highlight-color",
  "circle-color",
];
const DIAGRAM_KEYS = new Set([
  "fen",
  "arrows",
  "highlight",
  "caption",
  "variation",
  "circles",
  "circle",
  ...DIAGRAM_DEFAULT_KEYS,
]);
function readEndnote(text, pos) {
  if (text.slice(pos, pos + 2) !== "^[") return null;
  let depth = 1;
  for (let i = pos + 2; i < text.length; i++) {
    if (text[i] === "\n" || text[i] === "\r") return null;
    if (text[i] === "\\") {
      if (/[\r\n]/.test(text[i + 1] || "")) return null;
      i++;
      continue;
    }
    if (text[i] === "`") {
      // Skip a balanced inline code span without treating its brackets as note delimiters.
      let end = i + 1;
      while (text[end] === "`") end++;
      const run = end - i;
      let cursor = end;
      while (cursor < text.length && !/[\r\n]/.test(text[cursor])) {
        if (text[cursor] !== "`") {
          cursor++;
          continue;
        }
        let close = cursor + 1;
        while (text[close] === "`") close++;
        if (close - cursor === run) {
          i = close - 1;
          break;
        }
        cursor = close;
      }
      if (i >= end) continue;
      i = end - 1;
      continue;
    }
    if (text[i] === "[") depth++;
    if (text[i] === "]" && --depth === 0) {
      const content = text.slice(pos + 2, i);
      return content.trim() ? { content, end: i + 1 } : null;
    }
  }
  return null;
}
function noteReference(content, env) {
  if (!env?.notes || env.inEndnote) return esc("^[" + content + "]");
  const n = env.notes.push(content);
  return (
    '<sup class="endnote-ref" id="note-ref-' +
    n +
    '"><a href="#endnote-' +
    n +
    '" aria-label="Endnote ' +
    n +
    '">' +
    n +
    "</a></sup>"
  );
}
// 03. Diagram and FEN engine
function esc(s) {
  return String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[c],
  );
}
function parseSquare(t) {
  if (!/^[a-h][1-8]$/.test(t)) return null;
  return [alpha.indexOf(t[0]), 8 - Number(t[1])];
}
function parseFen(fen) {
  if (typeof fen !== "string" || !fen.trim())
    throw new Error("Missing fen: directive.");
  const parts = fen.trim().split(/\s+/);
  if (parts.length !== 6)
    throw new Error(
      "FEN must have six fields (placement, turn, castling, en passant, halfmove, fullmove).",
    );
  const [placement, turn, castling, ep, half, full] = parts;
  if (
    !/^[wb]$/.test(turn) ||
    !/^(?:-|K?Q?k?q?)$/.test(castling) ||
    !/^(?:-|[a-h][36])$/.test(ep) ||
    !/^\d+$/.test(half) ||
    !/^[1-9]\d*$/.test(full)
  )
    throw new Error("Invalid FEN state fields.");
  const rows = placement.split("/");
  if (rows.length !== 8) throw new Error("FEN must contain eight ranks.");
  const board = [];
  for (const row of rows) {
    if (/[1-8]{2}/.test(row))
      throw new Error(
        "FEN must combine consecutive empty squares into one number.",
      );
    const pieces = [];
    for (const c of row) {
      if (/[1-8]/.test(c)) {
        for (let j = 0; j < Number(c); j++) pieces.push("");
      } else if (/[KQRBNPkqrbnp]/.test(c)) {
        pieces.push(c);
      } else throw new Error("Invalid piece in FEN: " + c);
    }
    if (pieces.length !== 8)
      throw new Error("Each FEN rank must contain eight squares.");
    board.push(pieces);
  }
  if (
    board.flat().filter((x) => x === "K").length !== 1 ||
    board.flat().filter((x) => x === "k").length !== 1
  )
    throw new Error("FEN requires one white king and one black king.");
  return board;
}
function params(text, warnings = []) {
  const data = Object.create(null);
  for (const line of text.split(/\r?\n/)) {
    if (!line.trim()) continue;
    const m = line.match(/^\s*([a-zA-Z][a-zA-Z-]*)\s*:\s*(.*?)\s*$/);
    if (!m)
      throw new Error("Expected key: value, received: " + line.slice(0, 80));
    const key = m[1].toLowerCase();
    if (!DIAGRAM_KEYS.has(key))
      warnings.push("Unknown diagram property: " + key);
    if (Object.hasOwn(data, key))
      warnings.push("Repeated diagram property: " + key);
    data[key] = m[2];
  }
  if (!data.fen) throw new Error("Missing fen: directive.");
  return data;
}
function squareCenter([file, rank], flip) {
  const { offset, square } = CONFIG.diagram;
  return [file, rank].map(
    (n) => offset + (flip ? 7 - n : n) * square + square / 2,
  );
}
// Restrict colors to safe literal SVG colors: hex or CSS named colors.
function diagramColor(value, fallback, property) {
  if (value === undefined) return fallback;
  const color = value.trim().toLowerCase();
  if (/^#(?:[0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/.test(color))
    return color;
  if (
    /^[a-z]+$/.test(color) &&
    ![
      "inherit",
      "initial",
      "unset",
      "revert",
      "currentcolor",
      "transparent",
    ].includes(color) &&
    typeof CSS !== "undefined" &&
    CSS.supports("color", color)
  )
    return color;
  throw new Error(
    "Invalid " +
      property +
      " color: " +
      value +
      ". Use a named color or hex value.",
  );
}
function diagramToggle(value, fallback, property) {
  if (value === undefined) return fallback;
  const normalized = value.trim().toLowerCase();
  if (["true", "yes", "on", "1"].includes(normalized)) return true;
  if (["false", "no", "off", "0"].includes(normalized)) return false;
  throw new Error(property + " must be true or false.");
}
function coloredMarks(value, pattern, fallback, property) {
  return (value || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .map((entry) => {
      const parts = entry.split(":");
      const target = parts[0].trim().toLowerCase();
      if (parts.length > 2 || !pattern.test(target))
        throw new Error("Invalid " + property + ": " + entry);
      return {
        target,
        color: diagramColor(
          parts.length === 2 ? parts[1] : undefined,
          fallback,
          property,
        ),
      };
    });
}
function arrowSvg(start, end, flip, color = CONFIG.diagram.arrow) {
  const startSq = parseSquare(start),
    endSq = parseSquare(end);
  if (!startSq || !endSq) return "";
  const [x1, y1] = squareCenter(startSq, flip),
    [x2, y2] = squareCenter(endSq, flip);
  const dx = x2 - x1,
    dy = y2 - y1,
    len = Math.hypot(dx, dy);
  if (len < 2) return "";
  const ux = dx / len,
    uy = dy / len,
    baseX = x2 - ux * 35,
    baseY = y2 - uy * 35;
  const perpX = -uy * 11,
    perpY = ux * 11;
  return `<g class="board-arrow" opacity="0.82" fill="${color}" stroke="#fff" stroke-linejoin="round"><path d="M ${x1} ${y1} L ${baseX} ${baseY}" stroke="${color}" stroke-width="11" stroke-linecap="round" fill="none"/><path d="M ${x2} ${y2} L ${baseX + perpX} ${baseY + perpY} L ${baseX - perpX} ${baseY - perpY} Z" stroke="#fff" stroke-width="2.5"/></g>`;
}
export function drawingLayers(data, flip) {
  const cfg = CONFIG.diagram;
  const arrowColor = diagramColor(data["arrow-color"], cfg.arrow, "arrow");
  const highlightColor = diagramColor(
    data["highlight-color"],
    cfg.highlight,
    "highlight",
  );
  const circleColor = diagramColor(data["circle-color"], cfg.circle, "circle");
  let marks = "",
    circles = "",
    arrows = "";
  for (const { target, color } of coloredMarks(
    data.highlight,
    /^[a-h][1-8]$/,
    highlightColor,
    "highlighted square",
  )) {
    const [cx, cy] = squareCenter(parseSquare(target), flip);
    marks += `<rect class="board-highlight" x="${cx - cfg.square / 2}" y="${cy - cfg.square / 2}" width="${cfg.square}" height="${cfg.square}" fill="${color}" opacity="0.5"/>`;
  }
  for (const { target, color } of coloredMarks(
    [data.circles, data.circle].filter(Boolean).join(","),
    /^[a-h][1-8]$/,
    circleColor,
    "circle",
  )) {
    const [cx, cy] = squareCenter(parseSquare(target), flip);
    circles += `<circle class="board-circle" cx="${cx}" cy="${cy}" r="${cfg.circleRadius}" fill="none" stroke="${color}" stroke-width="${cfg.circleStroke}"/>`;
  }
  for (const { target, color } of coloredMarks(
    data.arrows,
    /^[a-h][1-8][a-h][1-8]$/,
    arrowColor,
    "arrow",
  )) {
    arrows += arrowSvg(target.slice(0, 2), target.slice(2, 4), flip, color);
  }
  return { marks, circles, arrows };
}
function diagram(data, index) {
  const cfg = CONFIG.diagram;
  const board = parseFen(data.fen),
    orientation = (data.orientation || "white").trim().toLowerCase();
  if (!["white", "black"].includes(orientation))
    throw new Error("orientation must be white or black.");
  const flip = orientation === "black",
    limit = Number(data.size || cfg.defaultSize);
  if (!Number.isFinite(limit) || limit < cfg.min || limit > cfg.max)
    throw new Error("size must be between 180 and 700.");
  const coordinates = diagramToggle(
    data.coordinates,
    cfg.coordinates,
    "coordinates",
  );
  if (data.variation !== undefined && !/^V[1-9]\d*$/.test(data.variation))
    throw Error("variation must be a diagram label such as V1.");
  const variation = data.variation ? ` data-variation="${data.variation}"` : "";
  const numbered = diagramToggle(data.number, cfg.numbered, "number");
  const { marks, circles, arrows } = drawingLayers(data, flip);
  let squares = "",
    pieces = "",
    labels = "";
  for (let r = 0; r < 8; r++)
    for (let f = 0; f < 8; f++) {
      const origR = flip ? 7 - r : r,
        origF = flip ? 7 - f : f,
        piece = board[origR][origF],
        x = cfg.offset + f * cfg.square,
        y = cfg.offset + r * cfg.square;
      const light = (r + f) % 2 === 0;
      squares += `<rect x="${x}" y="${y}" width="${cfg.square}" height="${cfg.square}" fill="${light ? cfg.light : cfg.dark}"/>`;
      if (piece) {
        pieces += `<g transform="translate(${x} ${y}) scale(${cfg.square / cfg.pieceViewBox})">${SHAPES[piece]}</g>`;
      }
    }
  if (coordinates)
    for (let n = 0; n < 8; n++) {
      const file = flip ? alpha[7 - n] : alpha[n],
        rank = flip ? n + 1 : 8 - n;
      labels += `<text x="${cfg.offset + n * cfg.square + cfg.square / 2}" y="${cfg.viewBox - cfg.offset / 2}" text-anchor="middle" dominant-baseline="central">${file}</text><text x="${cfg.offset / 2}" y="${cfg.offset + n * cfg.square + cfg.square / 2}" text-anchor="middle" dominant-baseline="central">${rank}</text>`;
    }
  // Remove only the coordinate gutter when labels are disabled.
  const inset = coordinates ? 0 : cfg.offset - 2;
  const viewSize = cfg.viewBox - 2 * inset;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Chess position, ${esc(orientation)} at bottom" viewBox="${inset} ${inset} ${viewSize} ${viewSize}" width="${viewSize}" height="${viewSize}"><rect width="${cfg.viewBox}" height="${cfg.viewBox}" fill="${cfg.paper}"/><rect x="${cfg.offset - 1}" y="${cfg.offset - 1}" width="${8 * cfg.square + 2}" height="${8 * cfg.square + 2}" fill="none" stroke="${cfg.border}" stroke-width="2"/><metadata>${esc(PIECE_NOTICE)}</metadata>${squares}${marks}${pieces}${arrows}${circles}<g class="board-coordinates" fill="#2a3540" font-family="Arial,Helvetica,sans-serif" font-size="${cfg.coordinateFontSize}" font-weight="600">${labels}</g></svg>`;
  const caption = data.caption
    ? `<figcaption>${esc(data.caption)}</figcaption>`
    : "";
  return `<figure class="diagram" style="width:${limit}px" data-index="${index}" data-numbered="${numbered}"${variation}>${svg}${caption}<div class="diagram-toolbar"><button type="button" class="export-svg" aria-label="Save this chess diagram as SVG">Save SVG</button></div></figure>`;
}
function diagramFence(tokens, idx, warnings, defaults = {}) {
  try {
    return diagram(
      { ...defaults, ...params(tokens[idx].content, warnings) },
      idx,
    );
  } catch (err) {
    return `<div class="diagram-error">Chess diagram error: ${esc(err.message)}</div>`;
  }
}
// 03a. Contextual diagram editing: source positions come from Markdown-it's fence tokens.
function nagSymbol(code) {
  const meta = NAG_META[code];
  if (!meta || code === 0) return "";
  const label = esc(meta.label);
  if (!meta.symbol)
    return (
      '<span class="nag nag-description" title="' +
      label +
      '">(' +
      label +
      ")</span>"
    );
  const path = NAG_PATHS[meta.symbol];
  const glyph = path
    ? '<svg class="nag-glyph' +
      (path[0].includes("42")
        ? " nag-extra-wide"
        : path[0].includes("33")
          ? " nag-wide"
          : "") +
      '" xmlns="http://www.w3.org/2000/svg" viewBox="' +
      path[0] +
      '" aria-hidden="true"><path d="' +
      path[1] +
      '" fill="none" stroke="currentColor" stroke-width="' +
      CONFIG.notation.nagStroke +
      '" stroke-linecap="round" stroke-linejoin="round"/></svg>'
    : esc(meta.symbol);
  return (
    '<span class="nag nag-symbol' +
    (code >= 7 ? " nag-evaluation" : "") +
    '" title="' +
    label +
    '" aria-label="' +
    label +
    '">' +
    glyph +
    (meta.side
      ? '<span class="nag-side" aria-hidden="true">' + meta.side + "</span>"
      : "") +
    "</span>"
  );
}
// Menu uses readable symbol labels; all insertions are real numeric PGN codes.
// The same token scanner is used in move blocks, comments, and Markdown prose.
function annotationTokens(text) {
  const protectedSpans = Array.from(text.matchAll(FAN_PROTECTED), (m) => [
    m.index,
    m.index + m[0].length,
  ]);
  return Array.from(text.matchAll(/(?<![$\\])(\\)?\$(\d+)(?![\w]|[.,]\d)/g))
    .filter(
      (m) =>
        !protectedSpans.some(
          ([a, b]) => m.index < b && m.index + m[0].length > a,
        ),
    )
    .map((m) => ({
      start: m.index,
      end: m.index + m[0].length,
      raw: m[0],
      code: Number(m[2]),
      escaped: Boolean(m[1]),
    }));
}
function annotationSpacing(text, start, end, code) {
  return {
    trim: code <= 6,
    before: code >= 7 && start > 0 && !/[\s(\[]/.test(text[start - 1]),
    after: code >= 7 && end < text.length && !/[\s)\]}$,.;!?]/.test(text[end]),
  };
}
function formatMoveText(text) {
  return esc(text).replace(
    /(^|[\s(\[])(\d+\.(?:\.\.)?)(?=\s|[^.\d]|$)/g,
    '$1<span class="chess-move-number">$2</span>',
  );
}
// 05. Move notation and comment parser
function movesFence(content, warnings = [], env = null) {
  content = visibleComment(content).replace(/\{\s*\}/g, "");
  const lines = content.replace(/\r\n?/g, "\n").replace(/\n$/, "").split("\n");
  const variations = [];
  let inComment = false;
  // State persists across lines. Emit independent runs so pagination may still
  // split the move block between any pair of lines without broken markup.
  const weight = () =>
    inComment ? "comment" : variations.length ? "variation" : "mainline";
  const rows = [];
  for (const line of lines) {
    const start = rows.length;
    const tokens = new Map(
      annotationTokens(line).map((token) => [token.start, token]),
    );
    let run = "",
      plain = "",
      mode = weight(),
      i = 0;
    const flushText = (trim = false) => {
      const text = trim ? plain.replace(/[ \t]+$/, "") : plain;
      run += mode === "comment" ? esc(text) : formatMoveText(text);
      plain = "";
    };
    const flushRun = () => {
      flushText();
      const body = run.trim();
      if (body) {
        const depth = variations.length;
        // Accept earlier exports as well as the bracketed Markdown form.
        const eco =
          mode === "comment" &&
          body.match(/^(?:\[([A-E]\d{2})\]|([A-E]\d{2}))\s*[—–-]\s*(.+)$/);
        const type = eco ? "opening" : mode;
        const text = eco ? "[" + (eco[1] || eco[2]) + "] — " + eco[3] : body;
        rows.push({ depth, type, text });
      }
      run = "";
    };
    const useMode = (next) => {
      if (mode !== next) {
        flushRun();
        mode = next;
      }
    };
    const consumeNag = () => {
      const token = tokens.get(i);
      if (!token) return false;
      if (token.escaped) {
        plain += token.raw.slice(1);
      } else if (Object.hasOwn(NAG_META, token.code)) {
        const spacing = annotationSpacing(
          line,
          token.start,
          token.end,
          token.code,
        );
        flushText(spacing.trim);
        if (spacing.before) run += " ";
        run += nagSymbol(token.code);
        if (spacing.after) run += " ";
      } else plain += token.raw;
      i = token.end;
      return true;
    };
    let lineComment = false;
    while (i < line.length) {
      const char = line[i];
      if (env?.notes && char === "\\" && line.slice(i + 1, i + 3) === "^[") {
        const literal = readEndnote(line, i + 1);
        if (literal) {
          plain += line.slice(i + 1, literal.end);
          i = literal.end;
          continue;
        }
      }
      const note = env?.notes && readEndnote(line, i);
      if (note) {
        flushText();
        run += noteReference(note.content, env);
        i = note.end;
        continue;
      }
      if (inComment || lineComment) {
        useMode("comment");
        if (inComment && char === "}") {
          i++;
          inComment = false;
          useMode(weight());
          continue;
        }
        // A backslash before a dollar sign preserves literal note text.
        if (char === "\\" && line[i + 1] === "$") {
          plain += "$";
          i += 2;
          continue;
        }
        if ((char === "$" || char === "\\") && consumeNag()) continue;
        plain += char;
        i++;
        continue;
      }
      if (char === "{") {
        inComment = true;
        useMode("comment");
        i++;
        continue;
      }
      if (char === ";") {
        lineComment = true;
        useMode("comment");
        i++;
        continue;
      }
      if (char === "(" || char === "[") {
        flushRun();
        variations.push(char === "(" ? ")" : "]");
        mode = "variation";
        i++;
        continue;
      }
      if (char === ")" || char === "]") {
        if (variations.at(-1) === char) {
          flushRun();
          variations.pop();
          mode = weight();
        } else {
          plain += char;
          warnings.push("Unmatched variation delimiter: " + char);
        }
        i++;
        continue;
      }
      useMode(weight());
      if ((char === "$" || char === "\\") && consumeNag()) continue;
      plain += char;
      i++;
    }
    flushRun();
    if (!line.trim() && rows.length === start)
      rows.push({ depth: variations.length, type: "blank", text: "" });
  }
  if (inComment) warnings.push("Unclosed brace comment in moves block.");
  if (variations.length) warnings.push("Unclosed variation in moves block.");
  return rows
    .map(({ depth, type, text }, i) => {
      const next = rows[i + 1];
      const classes = ["chess-move-line"];
      if (type === "blank") classes.push("chess-move-blank");
      if (depth) classes.push("move-quote");
      if (
        next &&
        next.depth === depth &&
        ["opening", "comment"].includes(next.type) &&
        ["mainline", "variation", "opening"].includes(type)
      )
        classes.push("move-keep");
      const indent = depth ? ' style="--depth:' + Math.min(depth, 6) + '"' : "";
      return (
        '<div class="' +
        classes.join(" ") +
        '"' +
        indent +
        '><span class="move-' +
        type +
        '">' +
        text +
        "</span></div>\n"
      );
    })
    .join("");
}
// 06. Game header formatting
// PGN tag-pair reader; unrelated platform-specific tags are not rendered.
function parseGameTags(content) {
  const tags = Object.create(null);
  const tagPattern =
    /\[\s*([A-Za-z][A-Za-z0-9_]*)\s+"((?:\\.|[^"\\\r\n])*)"\s*\]/g;
  for (const match of content.matchAll(tagPattern)) {
    const value = match[2].replace(/\\(["\\])/g, "$1").trim();
    tags[match[1].toLowerCase()] = value;
  }
  return tags;
}
function gameValue(value) {
  const v = String(value || "").trim();
  return /^(?:[?]+|-|\*|\?{4}\.\?{2}\.\?{2})$/.test(v) ? "" : v;
}
function formatGameDate(value) {
  const m = value.match(/^(\d{4})[.-](\d{2}|\?{2})[.-](\d{2}|\?{2})$/);
  if (!m) return value;
  const year = Number(m[1]),
    month = Number(m[2]),
    day = Number(m[3]);
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  if (m[2] === "??" && m[3] === "??") return m[1];
  if (month < 1 || month > 12 || !Number.isFinite(month)) return value;
  if (m[3] === "??") return months[month - 1] + " " + m[1];
  const days = new Date(Date.UTC(year, month, 0)).getUTCDate();
  if (day < 1 || day > days) return value;
  return months[month - 1] + " " + day + ", " + m[1];
}
function formatGameTime(value) {
  const m = value.match(/^(\d+)(?:\+(\d+))?$/);
  if (!m) return value;
  const seconds = Number(m[1]),
    increment = Number(m[2] || 0);
  if (!Number.isSafeInteger(seconds) || !Number.isSafeInteger(increment))
    return value;
  return seconds % 60 === 0
    ? seconds / 60 + "+" + increment
    : seconds + " sec + " + increment + " sec";
}
function formatGameResult(value) {
  return value === "1-0"
    ? "1–0"
    : value === "0-1"
      ? "0–1"
      : value === "1/2-1/2"
        ? "½–½"
        : value;
}
function compactGameFence(content, showResult = false) {
  const tags = parseGameTags(content),
    get = (key) => gameValue(tags[key.toLowerCase()]);
  const shortName = (name) =>
    name.includes(",") ? name.split(",")[0].trim() || name : name;
  const w = shortName(get("White")),
    b = shortName(get("Black"));
  const players = w && b ? w + " – " + b : w || b;
  const date = get("Date"),
    year = date.match(/^\d{4}(?=[.-]|$)/)?.[0] || "";
  const place = get("Site") || get("Event");
  const result = showResult ? formatGameResult(get("Result")) : "";
  const meta = [place, year, result].filter(Boolean).join(" · ");
  if (!players && !meta)
    return '<div class="diagram-error">Compact game header: no supported tag values found.</div>';
  return (
    '<header class="game-header game-compact" aria-label="Compact game header">' +
    (players ? '<div class="game-players">' + esc(players) + "</div>" : "") +
    (meta ? '<div class="game-meta">' + esc(meta) + "</div>" : "") +
    "</header>\n"
  );
}
function gameFence(content) {
  const tags = parseGameTags(content),
    get = (key) => gameValue(tags[key.toLowerCase()]);
  const player = (side) => {
    const name = get(side),
      title = get(side + "Title"),
      rating = get(side + "Elo");
    if (!name && !title && !rating) return "";
    const label = [title, name].filter(Boolean).join(" ") || side;
    return label + (rating ? " (" + rating + ")" : "");
  };
  const w = player("White"),
    b = player("Black");
  const playerLine = w && b ? w + " – " + b : w || b;
  const opening = [get("Opening"), get("Variation")]
    .filter((v, i, a) => v && a.indexOf(v) === i)
    .join(": ");
  const eco = get("ECO");
  const openingLine = opening ? opening + (eco ? " (" + eco + ")" : "") : eco;
  const event = get("Event"),
    site = get("Site"),
    date = get("Date"),
    round = get("Round");
  const location = [
    event,
    site,
    date ? formatGameDate(date) : "",
    round ? "Round " + round : "",
  ]
    .filter((v, i, a) => v && a.indexOf(v) === i)
    .join(" · ");
  const control = get("TimeControl"),
    annotator = get("Annotator"),
    termination = get("Termination"),
    result = get("Result");
  const rows = [];
  const line = (cls, value) => {
    if (value) rows.push('<div class="' + cls + '">' + esc(value) + "</div>");
  };
  line("game-players", playerLine);
  line("game-opening", openingLine);
  line("game-meta", location);
  line(
    "game-meta",
    [
      control ? "Time control: " + formatGameTime(control) : "",
      annotator ? "Annotated by " + annotator : "",
    ]
      .filter(Boolean)
      .join(" · "),
  );
  line("game-result", result ? formatGameResult(result) : "");
  line("game-meta", termination);
  if (!rows.length)
    return '<div class="diagram-error">Game header: no supported tag values found. Use PGN tag pairs such as [White "Player One"].</div>';
  return (
    '<header class="game-header" aria-label="Game header">' +
    rows.join("") +
    "</header>\n"
  );
}
// 07. Markdown parser and extensions
const FAN_NAMES = {
  K: "King",
  Q: "Queen",
  R: "Rook",
  B: "Bishop",
  N: "Knight",
};
const FAN_PATTERN =
  /(?<![\p{L}\p{N}_/@\\])(?:[KQRBN][a-h]?[1-8]?x?[a-h][1-8]|[a-h](?:x[a-h])?[18]=[QRBN])(?![\p{L}\p{N}_/@\\])/gu;
// Protect URL-like text and complete FEN strings, even in plain-text captions.
const FAN_PROTECTED =
  /(?:\b(?:[a-z][a-z\d+.-]*:\/\/|www\.)[^\s<>"']+|\b(?:[a-z\d-]+\.)+[a-z]{2,}(?![a-z\d-])(?:\/[^\s<>"']*)?|(?<![\w/])(?:[prnbqkPRNBQK1-8]+\/){7}[prnbqkPRNBQK1-8]+(?:\s+[wb]\s+[-KQkq]+\s+(?:-|[a-h][36])\s+\d+\s+\d+)?)/gi;
function figurineParts(text) {
  const protectedSpans = Array.from(text.matchAll(FAN_PROTECTED), (m) => [
    m.index,
    m.index + m[0].length,
  ]);
  const parts = [];
  let last = 0;
  for (const m of text.matchAll(FAN_PATTERN)) {
    const start = m.index,
      end = start + m[0].length;
    if (protectedSpans.some(([a, b]) => start < b && end > a)) continue;
    const i = m[0].includes("=") ? m[0].indexOf("=") + 1 : 0;
    const at = start + i;
    if (at > last) parts.push(text.slice(last, at));
    parts.push({ piece: text[at] });
    last = at + 1;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}
// Match inline figurine weight to the surrounding notation, without altering board artwork.
function figurineIsBold(parent) {
  if (!parent || parent.closest(".move-variation,.move-comment,.move-opening"))
    return false;
  return Boolean(
    parent.closest(".move-mainline,strong,b,h1,h2,h3,h4,h5,h6,th"),
  );
}
function figurineIsItalic(parent) {
  if (!parent) return false;
  const context = parent.closest(
    ".move-comment,.move-opening,.move-variation,.move-mainline,em,i",
  );
  return Boolean(
    context && context.matches(".move-comment,.move-opening,em,i"),
  );
}
const boldArtworkCache = new Map();
function boldFigurineArtwork(markup) {
  if (boldArtworkCache.has(markup)) return boldArtworkCache.get(markup);
  const bold = markup.replace(
    /(stroke-width(?::\s*|="))(\d*\.?\d+)/g,
    (_, prefix, width) =>
      prefix +
      Number((Number(width) * CONFIG.notation.boldStrokeScale).toFixed(6)),
  );
  boldArtworkCache.set(markup, bold);
  return bold;
}
const figurineCache = new Map();
function makeFigurine(piece, bold = false, italic = false) {
  const key = piece + ":" + bold + ":" + italic;
  if (figurineCache.has(key)) return figurineCache.get(key).cloneNode(true);
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute(
    "class",
    "fan-piece" + (bold ? " fan-bold" : "") + (italic ? " fan-italic" : ""),
  );
  svg.setAttribute(
    "viewBox",
    "0 0 " + CONFIG.diagram.pieceViewBox + " " + CONFIG.diagram.pieceViewBox,
  );
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", FAN_NAMES[piece]);
  svg.setAttribute("data-piece", piece);
  svg.setAttribute("focusable", "false");
  const artwork = bold ? boldFigurineArtwork(SHAPES[piece]) : SHAPES[piece];
  // Shear around the center of the figurine: the top leans right, the inline size stays fixed.
  svg.innerHTML = italic
    ? '<g transform="translate(22.5 22.5) skewX(' +
      -CONFIG.notation.italicAngle +
      ') translate(-22.5 -22.5)">' +
      artwork +
      "</g>"
    : artwork;
  figurineCache.set(key, svg);
  return svg.cloneNode(true);
}
function visibleTextNodes(root, extraSelectors = "") {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  let node;
  const excluded =
    "code,pre,svg,script,style,textarea,.diagram-error,.diagram-toolbar" +
    extraSelectors;
  while ((node = walker.nextNode())) {
    const parent = node.parentElement;
    if (parent && parent.closest(excluded)) continue;
    const link = parent?.closest("a");
    if (link && link.textContent.trim() === link.getAttribute("href")) continue;
    if (node.nodeValue.trim()) nodes.push(node);
  }
  return nodes;
}
function applyFigurineNotation(root) {
  const nodes = visibleTextNodes(
    root,
    ",.game-players,.game-meta,.game-result,.nag,.literal-nag",
  );
  for (const n of nodes) {
    const parts = figurineParts(n.nodeValue);
    if (!parts.some((p) => typeof p !== "string")) continue;
    const frag = document.createDocumentFragment();
    const bold = figurineIsBold(n.parentElement);
    const italic = figurineIsItalic(n.parentElement);
    for (const part of parts)
      frag.append(
        typeof part === "string"
          ? document.createTextNode(part)
          : makeFigurine(part.piece, bold, italic),
      );
    n.replaceWith(frag);
  }
}
// Render annotations in ordinary visible Markdown, independently of figurines.

export {
  SHAPES,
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
};
export { alpha };
