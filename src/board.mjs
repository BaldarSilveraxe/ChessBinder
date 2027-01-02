import { drawingData } from "./shared/pgn-comments.mjs";
import { alpha, SHAPES, drawingLayers, CONFIG } from "./shared/renderer.mjs";
export function boardMarkup(chess, picked, orientation, selected, options, analysis = new Map()) {
  const target = picked
    ? new Set(chess.moves({ square: picked, verbose: true }).map((m) => m.to))
    : new Set();
  const flip = orientation === "black";
  let buf = "";
  for (let r = 0; r < 8; r++)
    for (let c = 0; c < 8; c++) {
      let square = alpha[flip ? 7 - c : c] + (flip ? r + 1 : 8 - r),
        p = chess.get(square),
        piece = p ? (p.color === "w" ? p.type.toUpperCase() : p.type) : "";
      let cl = ["square", (r + c) % 2 ? "dark" : "light"];
      if (
        selected.move &&
        (selected.move.from === square || selected.move.to === square)
      )
        cl.push("last");
      const marker = analysis.get(square);
      if (marker) cl.push("analysis-" + marker);
      if (square === picked) cl.push("selected");
      if (target.has(square)) cl.push("target");
      buf +=
        '<button type="button" tabindex="-1" class="' +
        cl.join(" ") +
        '" data-square="' +
        square +
        '" aria-label="' +
        square +
        (p ? " " + (p.color === "w" ? "White" : "Black") + " " + p.type : "") +
        (marker ? ", " + { loose: "unprotected", under: "under-defended", over: "potentially overloaded defender" }[marker] : "") +
        '">' +
        (piece
          ? '<svg viewBox="0 0 45 45" aria-hidden="true">' +
            SHAPES[piece] +
            "</svg>"
          : "") +
        (options.coordinates && c === 0
          ? '<span class="coord rank">' + square[1] + "</span>"
          : "") +
        (options.coordinates && r === 7
          ? '<span class="coord file">' + square[0] + "</span>"
          : "") +
        "</button>";
    }
  const { marks, arrows, circles } = drawingLayers(drawingData(selected), flip);
  if (marks || arrows || circles) {
    const { offset, square } = CONFIG.diagram;
    buf +=
      '<svg class="board-marks" aria-hidden="true" viewBox="' +
      [offset, offset, square * 8, square * 8].join(" ") +
      '">' +
      marks +
      arrows +
      circles +
      "</svg>";
  }
  return buf;
}
