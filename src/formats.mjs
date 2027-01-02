import { DEFAULT_OPTIONS } from "./constants.mjs";
import { parsePGNCollection } from "./pgn-parser.mjs";
import { parseProjectMarkdown, validateCollection } from "./project.mjs";
import { markdown } from "./chessmarkdown.mjs";
import { IMPORT_LIMIT } from "./limits.mjs";

export const studyFiles = ".cbpgn,.md,.json";
export const pgnFiles = ".pgn,.txt";

export async function readFile(file) {
  if (file.size > IMPORT_LIMIT) throw Error("File exceeds 20 MB.");
  const bytes = new Uint8Array(await file.arrayBuffer());
  if (bytes.includes(0)) throw Error("Choose a plain text file saved as UTF-8.");
  try {
    return { text: new TextDecoder("utf-8", { fatal: true }).decode(bytes) };
  } catch {
    if (!/\.(pgn|txt)$/i.test(file.name))
      throw Error("This file has invalid UTF-8 text. Save it as UTF-8 and try again.");
    return { text: new TextDecoder("windows-1252").decode(bytes), legacy: true };
  }
}

// Numbered lesson lists in legacy .txt documents can resemble move numbers.
function isTextGame(text) {
  if (!looksLikeGame(text)) return false;
  try {
    return parsePGNCollection(text).some(({ root }) => root.children.length);
  } catch {
    return false;
  }
}

function looksLikeGame(text) {
  return /^\s*(?:\[\w+\s+"|\d+\.+\s*\S|(?:[KQRBN]?[a-h][1-8])\s+\S)/.test(text);
}

// Validate the command independently of the browser's advisory file filter.
export function checkFile(text, name, kind) {
  if (!text.trim()) throw Error(kind === "document" ? "This document is empty." : "This file contains no games.");
  const study = isStudy(text) || /\.(cbpgn|json)$/i.test(name) ||
    /^\s*\{\s*"format"\s*:\s*"ChessBinderPGN"/.test(text);
  if (kind === "document") {
    if (study) throw Error("This is a study. Choose File → Import Study to add its games to your document.");
    if (/\.pgn$/i.test(name) || (/\.txt$/i.test(name) && isTextGame(text)))
      throw Error("This is a PGN game. Choose File → Import PGN to add it to your document.");
    if (!/\.(cbmd|md|txt)$/i.test(name)) throw Error("Choose a ChessBinder document (.cbmd), Markdown or text file.");
    return;
  }
  if (!study && /\.(md|cbmd)$/i.test(name))
    throw Error("Open this document in ChessMarkdown with File → Open Document.");
  if (kind === "study" && !study)
    throw Error("Choose a ChessBinder study (.cbpgn). For games, use File → Import PGN.");
  if (kind === "pgn" && study)
    throw Error("This is a study. Choose Open Study in ChessViewer or ChessAnnotator, or Import Study in ChessMarkdown.");
  if (kind === "pgn" && name && !/\.(pgn|txt)$/i.test(name))
    throw Error("Choose a PGN game (.pgn) or a plain text game (.txt).");
}

export function loadGames(text, name, kind) {
  checkFile(text, name, kind);
  try {
    const opened = openGames(text, name);
    if (kind === "pgn" && opened.data) throw Error("Expected PGN.");
    if (kind === "study" && !opened.data) throw Error("Expected a study.");
    return opened;
  } catch (error) {
    if (kind === "study" || isStudy(text))
      throw new Error("This study appears to be incomplete or damaged. Try another copy.", { cause: error });
    if (!/Illegal or unrecognized move/.test(error.message) &&
        /exceeds|limit|\bMB\b|too many|unsupported|variant/i.test(error.message)) throw error;
    const move = error.message.match(/Game (\d+): Illegal or unrecognized move (\S+) from \S+ ([wb]) \S+ \S+ \d+ (\d+)/);
    if (move && looksLikeGame(text)) {
      const [, game, san, side, number] = move;
      throw new Error(`Game ${game}: Unable to read move ${number}${side === "b" ? "..." : "."} ${san.slice(0, 40)}. Check the notation.`, { cause: error });
    }
    throw new Error(looksLikeGame(text)
      ? "This game could not be read. Check the PGN notation and variations."
      : "This doesn't look like a PGN file. Choose a game with moves in chess notation.", { cause: error });
  }
}

export function isStudy(text) {
  return (
    /^\s*# ChessPGNMarkdown[ \t]*(?:\r?\n|$)/.test(text) ||
    /^`{3,}chesspgn[ \t]*\r?$/m.test(text)
  );
}

// The fenced study format is unchanged. Older .cbpgn files contain JSON.
// A leading PGN comment can also begin with a brace.
export function openGames(text, name = "") {
  if (new Blob([text]).size > IMPORT_LIMIT) throw Error("File exceeds 20 MB.");
  let data = null;
  if (isStudy(text)) data = parseProjectMarkdown(text);
  else if (/^\s*\{\s*"/.test(text) && !/\.pgn$/i.test(name)) {
    try {
      const candidate = JSON.parse(text.trimStart());
      if (candidate?.format === "ChessBinderPGN") data = candidate;
    } catch {
      // Leave ordinary comments for the PGN parser.
    }
  }
  if (data) return { data, ...validateCollection(data) };
  if (/\.(cbmd|md)$/i.test(name) || /^\s*(?:# |---\s*\n|```)/.test(text))
    throw Error(
      "Open publishing documents in ChessMarkdown. Choose a .cbpgn study or .pgn game here.",
    );
  if (/\.(cbpgn|json)$/i.test(name))
    throw Error("Invalid ChessBinder study. Choose a .cbpgn or .pgn file.");
  return { data, games: parsePGNCollection(text), activeGame: 0 };
}

// A publishing document has one settings block, even for a collection.
export function publishCollection({ games, data }) {
  const options = { ...DEFAULT_OPTIONS };
  for (const key of Object.keys(options))
    if (typeof data?.options?.[key] === "boolean")
      options[key] = data.options[key];
  return games
    .map(({ root, tags }, i) => {
      const text = markdown(root, tags, options);
      return i ? text.replace(/^---\n[\s\S]*?\n---\n+/, "") : text;
    })
    .join("\n```pagebreak\n```\n\n");
}
