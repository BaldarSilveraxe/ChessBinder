import { Chess } from "chess.js";
import { parseGames } from "@mliebelt/pgn-parser";
import {
  MAX_COLLECTION_GAMES,
  START,
  RESULTS,
  DEFAULT_TAGS,
  PUNCT,
  UNICODE,
} from "./constants.mjs";
import { node } from "./game-tree.mjs";
function combine(a, b) {
  return a ? a + "\n" + b : b;
}
const TAG_PAIR = /^\[\s*([A-Za-z][A-Za-z0-9_]*)\s+"((?:\\.|[^"\\\r\n])*)"\s*\]/;
function headerWhitespace(s) {
  let remaining = s.trimStart();
  // PGN escape lines may precede or separate tag pairs.
  while (remaining.startsWith("%")) {
    const end = remaining.indexOf("\n");
    remaining = end < 0 ? "" : remaining.slice(end + 1).trimStart();
  }
  return remaining;
}
function headerRead(input) {
  let remaining = headerWhitespace(input.replace(/^\uFEFF/, "")),
    out = Object.create(null);
  while (remaining.startsWith("[")) {
    const m = remaining.match(TAG_PAIR);
    if (!m) throw Error("Invalid PGN tag near " + remaining.slice(0, 80));
    if (Object.hasOwn(out, m[1])) throw Error("Duplicate tag: " + m[1]);
    out[m[1]] = m[2].replace(/\\(["\\])/g, "$1");
    remaining = headerWhitespace(remaining.slice(m[0].length));
  }
  return { tags: out, movetext: remaining };
}
function lex(s) {
  let i = 0,
    arr = [];
  while (i < s.length) {
    let c = s[i];
    if (/\s/.test(c)) {
      i++;
      continue;
    }
    if (c === "%" && (i === 0 || s[i - 1] === "\n")) {
      let e = s.indexOf("\n", i);
      i = e < 0 ? s.length : e + 1;
      continue;
    }
    if (c === "{") {
      let e = s.indexOf("}", i + 1);
      if (e < 0) throw Error("Unclosed PGN comment");
      arr.push({ type: "comment", v: s.slice(i + 1, e) });
      i = e + 1;
      continue;
    }
    if (c === ";") {
      let e = s.indexOf("\n", i + 1);
      if (e < 0) e = s.length;
      arr.push({ type: "comment", v: s.slice(i + 1, e).replace(/\r$/, "") });
      i = e;
      continue;
    }
    if (c === "(" || c === ")") {
      arr.push({ type: c, v: c });
      i++;
      continue;
    }
    if (c === "[" || c === "}" || c === "]")
      throw Error("Unexpected PGN character " + c + ".");
    let tail = s.slice(i),
      m = tail.match(/^(1\/2-1\/2|1-0|0-1|\*)/);
    if (m) {
      arr.push({ type: "result", v: m[0] });
      i += m[0].length;
      continue;
    }
    // Accept separated black-move indicators, including "1. ... e5".
    m = tail.match(/^(?:\d+(?:\.+|…)|\.+|…)/);
    if (m) {
      arr.push({ type: "number", v: m[0] });
      i += m[0].length;
      continue;
    }
    m = tail.match(/^\$\d+/);
    if (m) {
      arr.push({ type: "nag", v: Number(m[0].slice(1)) });
      i += m[0].length;
      continue;
    }
    m = tail.match(/^[^\s(){};\[\]$]+/);
    if (!m) throw Error("Invalid PGN near " + tail.slice(0, 40));
    let word = m[0];
    i += word.length;
    if (Object.hasOwn(PUNCT, word) || Object.hasOwn(UNICODE, word)) {
      arr.push({ type: "nag", v: PUNCT[word] || UNICODE[word] });
      continue;
    }
    let a = word.match(/^(.*?)(!!|\?\?|!\?|\?!|!|\?)$/);
    if (a && a[1]) {
      arr.push({ type: "move", v: a[1] });
      arr.push({ type: "nag", v: PUNCT[a[2]] });
      continue;
    }
    arr.push({ type: "move", v: word });
  }
  return arr;
}
function parsePGN(input) {
  if (typeof input !== "string" || input.length > 2000000)
    throw Error("Open a text PGN under 2 MB.");
  input = input.replace(/\r\n?/g, "\n");
  const { tags: inputTags, movetext } = headerRead(input);
  const givenResult = inputTags.Result;
  if (givenResult && !RESULTS.includes(givenResult))
    throw Error("Invalid Result tag.");
  validateVariant(inputTags);
  let initial = inputTags.FEN || START;
  if (inputTags.SetUp === "1" && !inputTags.FEN)
    throw Error("SetUp 1 requires a FEN tag.");
  const initialChess = new Chess(initial);
  let thisRoot = node(initialChess.fen()),
    result = null,
    ts = lex(movetext),
    at = 0;
  function readLine(start, nested = false, depth = 0) {
    if (depth > 80) throw Error("Variation nesting exceeds 80 levels.");
    let position = start,
      last = null,
      pending = "",
      numbered = false,
      count = 0;
    while (at < ts.length) {
      let t = ts[at++];
      if (t.type === ")") {
        if (!nested) throw Error("Unexpected closing variation.");
        if (!count) throw Error("Empty variation.");
        if (pending) last.after = combine(last.after, pending);
        return;
      }
      if (t.type === "(") {
        if (!last) throw Error("Variation has no preceding move.");
        readLine(last.parent, true, depth + 1);
        continue;
      }
      if (t.type === "result") {
        if (nested)
          throw Error("Game result inside a variation is not supported.");
        if (result) throw Error("Multiple game results.");
        result = t.v;
        if (at < ts.length) {
          for (; at < ts.length; at++) {
            if (ts[at].type !== "comment")
              throw Error("Text or another game after the result.");
            (last || start).after = combine((last || start).after, ts[at].v);
          }
        }
        break;
      }
      if (t.type === "comment") {
        if (!last && !nested && !numbered)
          start.after = combine(start.after, t.v);
        else if (!last || numbered) pending = combine(pending, t.v);
        else last.after = combine(last.after, t.v);
        continue;
      }
      if (t.type === "number") {
        numbered = true;
        continue;
      }
      if (t.type === "nag") {
        if (!last) throw Error("Annotation without a move.");
        if (!Number.isInteger(t.v) || t.v < 0 || t.v > 255)
          throw Error("NAG must be between $0 and $255.");
        last.nags.push(t.v);
        continue;
      }
      let chess = new Chess(position.fen),
        m;
      try {
        m = chess.move(t.v.replace(/^0-0-0/, "O-O-O").replace(/^0-0/, "O-O"), {
          strict: false,
        });
      } catch (e) {
        throw Error(
          "Illegal or unrecognized move " +
            t.v +
            " from " +
            position.fen +
            " (" +
            e.message +
            ").",
        );
      }
      if (!m) throw Error("Illegal move " + t.v);
      let n = node(chess.fen(), position, {
        san: m.san,
        from: m.from,
        to: m.to,
        promotion: m.promotion || null,
      });
      n.before = pending;
      pending = "";
      numbered = false;
      position.children.push(n);
      position = last = n;
      count++;
    }
    if (nested) throw Error("Unclosed variation.");
    if (pending)
      (last || start).after = combine((last || start).after, pending);
  }
  readLine(thisRoot);
  if (result && givenResult && result !== givenResult)
    throw Error("Result tag does not match the movetext result.");
  let newTags = Object.assign(Object.create(null), DEFAULT_TAGS, inputTags, {
    Result: result || givenResult || "*",
  });
  if (initial !== START || inputTags.FEN) {
    newTags.SetUp = "1";
    newTags.FEN = thisRoot.fen;
  }
  // Mliebelt provides an independent grammar / interoperability check. A loss-aware
  // scanner above retains verbatim tag text and embedded comment commands.
  let note = "";
  try {
    const parsed = parseGames(input);
    if (parsed.length !== 1)
      note = "Parser compatibility note: expected one game.";
  } catch (e) {
    note =
      "PGN normalized by ChessAnnotator (original syntax differs from parser grammar).";
  }
  return { root: thisRoot, tags: newTags, note };
}

// Split a database without treating tag-like strings, result-like text in
// comments, or variations as game boundaries. No Event tag is required.
function splitPGNCollection(input, maxLength = 5000000) {
  if (typeof input !== "string" || input.length > maxLength)
    throw Error("PGN collection exceeds the supported text size.");
  const s = input.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  const games = [];
  let start = 0,
    i = 0,
    depth = 0,
    body = false,
    ended = false,
    content = false;
  function finish(end) {
    if (content) {
      if (games.length >= MAX_COLLECTION_GAMES)
        throw Error(
          "Collections are limited to " + MAX_COLLECTION_GAMES + " games.",
        );
      games.push(s.slice(start, end).trimStart());
    }
    start = end;
    depth = 0;
    body = ended = content = false;
  }
  while (i < s.length) {
    const c = s[i];
    if (/\s/.test(c)) {
      i++;
      continue;
    }
    if (c === "%" && (i === 0 || s[i - 1] === "\n")) {
      const end = s.indexOf("\n", i);
      i = end < 0 ? s.length : end + 1;
      continue;
    }
    if (c === "{") {
      const end = s.indexOf("}", i + 1);
      if (end < 0)
        throw Error("Game " + (games.length + 1) + ": Unclosed PGN comment.");
      content = true;
      i = end + 1;
      continue;
    }
    if (c === ";") {
      const end = s.indexOf("\n", i);
      content = true;
      i = end < 0 ? s.length : end + 1;
      continue;
    }
    if (c === "[") {
      if (depth !== 0)
        throw Error(
          "Game " + (games.length + 1) + ": PGN tag inside a variation.",
        );
      if (body || ended) finish(i);
      const tag = s.slice(i).match(TAG_PAIR);
      if (!tag)
        throw Error(
          "Game " +
            (games.length + 1) +
            ": Invalid PGN tag near " +
            s.slice(i, i + 80),
        );
      content = true;
      i += tag[0].length;
      continue;
    }
    if (ended && depth === 0) finish(i);
    content = body = true;
    if (c === "(") {
      depth++;
      i++;
      continue;
    }
    if (c === ")") {
      if (depth === 0)
        throw Error(
          "Game " + (games.length + 1) + ": Unexpected closing variation.",
        );
      depth--;
      i++;
      continue;
    }
    if (c === "}" || c === "]")
      throw Error(
        "Game " + (games.length + 1) + ": Unexpected PGN character " + c,
      );
    // Results are whole tokens, never substrings inside SAN or tag values.
    let end = i + 1;
    while (end < s.length && !/[\s(){};\[\]]/.test(s[end])) end++;
    if (depth === 0 && RESULTS.includes(s.slice(i, end))) ended = true;
    i = end;
  }
  if (depth)
    throw Error("Game " + (games.length + 1) + ": Unclosed variation.");
  finish(s.length);
  if (!games.length) throw Error("No PGN games found.");
  return games;
}
function parsePGNCollection(input, maxLength) {
  const pieces = splitPGNCollection(input, maxLength);
  return pieces.map((text, index) => {
    try {
      return parsePGN(text);
    } catch (e) {
      throw Error("Game " + (index + 1) + ": " + e.message);
    }
  });
}

export { parsePGN, headerRead, splitPGNCollection, parsePGNCollection };

export function validateVariant(tags) {
  const variant = tags.Variant?.trim();
  if (!variant || /^(standard|chess|normal)$/i.test(variant)) return;
  if (/^from position$/i.test(variant)) {
    if (!tags.FEN?.trim()) throw Error("From Position requires a FEN tag.");
    // Reject invalid positions even when called directly by the header editor.
    new Chess(tags.FEN);
    return;
  }
  throw Error("Only standard chess is supported.");
}
