// Keep the raw comment on the game node for PGN and project exports.
// Only recognized machine tags are hidden. Ordinary bracketed prose stays.
const tag = /\[%(eval|clk|emt|cal|csl)\b([^\]\r\n]*)\]/gi;
const colors = { G: "#159a65", R: "#c0392b", Y: "#e3b01f", B: "#2675c7" };
export function visibleComment(raw = "") {
  if (!raw.includes("[%")) return raw;
  return raw
    .replace(tag, "")
    .replace(/[ \t]+(?=\n)/g, "")
    .replace(/[ \t]{2,}/g, " ")
    .trim();
}
export function editComment(raw, value) {
  const preserved = raw.match(tag) || [];
  return [value, ...preserved].filter(Boolean).join(" ");
}
export function drawingData(node, marker = node.marker || {}) {
  const arrows = [],
    circles = [];
  for (const raw of [node.before, node.after]) {
    for (const [, key, body] of (raw || "").matchAll(tag)) {
      const arrow = key.toLowerCase() === "cal";
      if (!arrow && key.toLowerCase() !== "csl") continue;
      for (const entry of body.split(",")) {
        const m = entry
          .trim()
          .match(
            arrow
              ? /^([GRYB])([a-h][1-8][a-h][1-8])$/i
              : /^([GRYB])([a-h][1-8])$/i,
          );
        if (m)
          (arrow ? arrows : circles).push(
            m[2].toLowerCase() + ":" + colors[m[1].toUpperCase()],
          );
      }
    }
  }
  const merged = { ...marker };
  for (const [key, list] of Object.entries({ arrows, circles }))
    if (list.length)
      merged[key] = [...new Set([...list, marker[key]].filter(Boolean))].join(
        ",",
      );
  return merged;
}
