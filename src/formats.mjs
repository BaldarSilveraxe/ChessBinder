import { DEFAULT_OPTIONS } from "./constants.mjs";
import { parsePGNCollection } from "./pgn-parser.mjs";
import { parseProjectMarkdown, validateCollection } from "./project.mjs";
import { markdown } from "./chessmarkdown.mjs";
import { IMPORT_LIMIT } from "./limits.mjs";

export const studyFiles = ".cbpgn,.md,.json";
export const pgnFiles = ".pgn,.txt";

export async function readFile(file) {
  if (file.size > IMPORT_LIMIT) throw Error("File exceeds 20 MB.");
  return file.text();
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
