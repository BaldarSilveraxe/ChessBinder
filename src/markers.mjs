import { drawingData } from "./shared/pgn-comments.mjs";
import { turnCaption, findKey } from "./game-tree.mjs";
import { diagram } from "./shared/renderer.mjs";
function markerData(n, marker = n.marker || {}) {
  let d = {
    fen: n.fen,
    caption: marker.caption ?? turnCaption(n.fen),
    orientation: marker.orientation || "white",
    size: String(marker.size || 350),
    coordinates: String(marker.coordinates !== false),
  };
  for (const p of ["arrows", "highlight", "circles"])
    if (marker[p]) d[p] = marker[p];
  return d;
}
export function displayMarker(n, marker = n.marker || {}) {
  return markerData(n, drawingData(n, marker));
}
function validatedMarker(n, m) {
  if (!m || typeof m !== "object") throw Error("Invalid diagram marker.");
  let data = markerData(n, m);
  for (const v of Object.values(data))
    if (typeof v !== "string" || /[\r\n]/.test(v))
      throw Error("Diagram fields must be single-line text.");
  diagram(data, 0);
  return {
    caption: data.caption,
    orientation: data.orientation,
    size: Number(data.size),
    coordinates: data.coordinates === "true",
    arrows: data.arrows || "",
    highlight: data.highlight || "",
    circles: data.circles || "",
  };
}
function attachMarkers(list, r) {
  let lost = 0;
  const seen = new Set();
  for (const item of list || []) {
    if (!item || typeof item.path !== "string" || seen.has(item.path))
      throw Error("Invalid or duplicate diagram marker.");
    seen.add(item.path);
    const n = findKey(item.path, r);
    if (!n || n.fen !== item.fen) {
      lost++;
      continue;
    }
    n.marker = validatedMarker(n, item.marker);
  }
  return lost;
}

export { markerData, validatedMarker, attachMarkers };
