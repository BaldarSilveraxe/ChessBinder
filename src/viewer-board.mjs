import {
  diagram,
  CONFIG,
  NAG_META,
  SHAPES,
  nagSymbol,
} from "./shared/renderer.mjs";
import { markerData, displayMarker } from "./markers.mjs";
import { moveName } from "./game-tree.mjs";

const ns = "http://www.w3.org/2000/svg";
const { offset, square } = CONFIG.diagram;
const colors = [
  "",
  "#28784f",
  "#bc530d",
  "#087b78",
  "#b42f39",
  "#3064a3",
  "#f1c84c",
];

// Use the same SVG layout and marker layers as the printed diagrams.
export function drawBoard(container, caption, node, previous, black, options) {
  const data = options.hide ? markerData(node, {}) : displayMarker(node);
  container.innerHTML = diagram(
    {
      ...data,
      caption: "",
      orientation: black ? "black" : "white",
      coordinates: String(options.coords),
    },
    0,
  );
  const svg = container.querySelector("svg");
  container.replaceChildren(svg);
  const xy = (s) =>
    [s.charCodeAt(0) - 97, 8 - Number(s[1])].map(
      (i) => offset + (black ? 7 - i : i) * square,
    );
  const pieces = [...svg.querySelectorAll(":scope > g[transform]")];
  const at = (s) =>
    pieces.find((p) =>
      p
        .getAttribute("transform")
        .startsWith("translate(" + xy(s).join(" ") + ")"),
    );
  const move = node.move;
  const duration = options.animate ? Number(options.speed) : 0;
  const reverse = previous?.parent === node;
  const step = reverse
    ? previous.move
    : previous && node.parent === previous
      ? move
      : null;
  if (move && options.highlight)
    for (const s of [move.from, move.to]) {
      const [x, y] = xy(s);
      const rect = document.createElementNS(ns, "rect");
      for (const [k, v] of Object.entries({
        x,
        y,
        width: square,
        height: square,
        fill: "#ffdb38",
        opacity: ".42",
      }))
        rect.setAttribute(k, v);
      svg.insertBefore(rect, pieces[0]);
    }
  if (duration && step) {
    const { from, to, san, promotion } = step;
    const forwardWhite = (reverse ? node : previous).fen.split(" ")[1] === "w";
    function slide(a, b, promote = false) {
      if (reverse) [a, b] = [b, a];
      const p = at(b);
      if (!p) return;
      const [dx, dy] = xy(a).map((v, i) => v - xy(b)[i]);
      const wrapper = document.createElementNS(ns, "g");
      svg.insertBefore(
        wrapper,
        svg.querySelector(".board-arrow,.board-circle,.board-coordinates"),
      );
      wrapper.append(p);
      const final = p.innerHTML;
      if (promote)
        p.innerHTML =
          SHAPES[
            forwardWhite
              ? reverse
                ? promotion.toUpperCase()
                : "P"
              : reverse
                ? promotion
                : "p"
          ];
      const anim = wrapper.animate(
        [
          { transform: "translate(" + dx + "px," + dy + "px)" },
          { transform: "none" },
        ],
        { duration, easing: "ease-in-out" },
      );
      if (promote) anim.onfinish = () => (p.innerHTML = final);
    }
    if (san.includes("x")) {
      const captured = to[0] + from[1];
      const original = (reverse ? node : previous).fen
        .split(" ")[0]
        .split("/")
        [8 - Number(to[1])].replace(/\d/g, (d) => ".".repeat(Number(d)))[
        to.charCodeAt(0) - 97
      ];
      const s = original === "." ? captured : to;
      let ghost = at(s);
      if (!reverse) {
        ghost = document.createElementNS(ns, "g");
        ghost.setAttribute(
          "transform",
          "translate(" + xy(s).join(" ") + ") scale(" + square / 45 + ")",
        );
        ghost.innerHTML =
          SHAPES[original === "." ? (forwardWhite ? "p" : "P") : original];
        svg.insertBefore(ghost, pieces[0]);
      }
      ghost?.animate(
        [
          { opacity: reverse ? 0 : 1 },
          { opacity: reverse ? 0 : 1, offset: 0.8 },
          { opacity: reverse ? 1 : 0 },
        ],
        { duration, fill: "forwards" },
      );
    }
    slide(from, to, promotion);
    if (san.startsWith("O-O")) {
      const long = san.startsWith("O-O-O");
      slide((long ? "a" : "h") + to[1], (long ? "d" : "f") + to[1]);
    }
  }
  caption.textContent = moveName(node);
  if (options.hide || !move) return;
  if (options.position)
    caption.insertAdjacentHTML(
      "beforeend",
      node.nags
        .filter((n) => n >= 10 && n <= 21)
        .map(nagSymbol)
        .join(""),
    );
  const code = node.nags.find((n) => n >= 1 && n <= 6);
  if (options.badges && code) {
    const [x, y] = xy(move.to);
    const badge = document.createElementNS(ns, "g");
    badge.setAttribute("class", "badge");
    badge.innerHTML =
      '<circle cx="' +
      (x + 64) +
      '" cy="' +
      (y + 16) +
      '" r="16" fill="' +
      colors[code] +
      '" stroke="white" stroke-width="2"/><text x="' +
      (x + 64) +
      '" y="' +
      (y + 23) +
      '" fill="' +
      (code == 6 ? "#132132" : "white") +
      '" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="21">' +
      NAG_META[code].symbol +
      "</text>";
    svg.append(badge);
    if (step && duration)
      badge.animate([{ opacity: 0 }, { opacity: 1 }], {
        delay: duration,
        duration: 90,
        fill: "backwards",
      });
  }
}
