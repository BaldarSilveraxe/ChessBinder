const NAG_META = (() => {
  const m = Object.create(null);
  const set = (n, label, symbol = "", side = "") =>
    (m[n] = { label, symbol, side });
  const pair = (n, description, symbol = "", markSide = false) => {
    ["White", "Black"].forEach((side, i) =>
      set(
        n + i,
        side + ": " + description,
        Array.isArray(symbol) ? symbol[i] : symbol,
        markSide ? side[0] : "",
      ),
    );
  };
  set(0, "No annotation");
  [
    "Good move",
    "Mistake",
    "Brilliant move",
    "Blunder",
    "Interesting move",
    "Dubious move",
  ].forEach((v, i) => set(i + 1, v, ["!", "?", "!!", "??", "!?", "?!"][i]));
  set(7, "Forced move", "square");
  set(8, "Only reasonable move", "square");
  set(9, "Worst move", "worst");
  set(10, "Drawish position", "=");
  set(11, "Quiet, balanced position", "=");
  set(12, "Active, balanced position", "=");
  set(13, "Unclear position", "infinity");
  pair(14, "small edge", ["white-small", "black-small"]);
  pair(16, "moderate edge", ["white-mid", "black-mid"]);
  pair(18, "decisive edge", ["white-win", "black-win"]);
  pair(20, "overwhelming advantage", ["white-crush", "black-crush"]);
  pair(22, "zugzwang", "zugzwang", true);
  const levels = ["small", "moderate", "decisive"];
  for (const [start, topic] of [
    [24, "space edge"],
    [30, "development edge"],
    [48, "central control edge"],
    [54, "kingside control edge"],
    [60, "queenside control edge"],
    [130, "counterplay"],
  ]) {
    const symbol =
      { 24: "space", 30: "development", 130: "counterplay" }[start] || "";
    levels.forEach((level, i) =>
      pair(start + i * 2, level + " " + topic, symbol, Boolean(symbol)),
    );
  }
  pair(36, "initiative", "initiative", true);
  pair(38, "sustained initiative", "initiative", true);
  pair(40, "attack", "attack", true);
  pair(42, "not enough compensation for lost material");
  pair(44, "adequate compensation for lost material", "compensation", true);
  pair(46, "more than enough compensation for lost material");
  [
    "exposed back rank",
    "secure back rank",
    "exposed king",
    "secure king",
    "bad king placement",
    "good king placement",
    "very weak pawn formation",
    "somewhat weak pawn formation",
    "somewhat strong pawn formation",
    "very strong pawn formation",
    "bad knight placement",
    "good knight placement",
    "bad bishop placement",
    "good bishop placement",
    "bad rook placement",
    "good rook placement",
    "bad queen placement",
    "good queen placement",
    "bad coordination",
    "good coordination",
  ].forEach((label, i) => pair(66 + i * 2, label));
  for (const [start, stage] of [
    [106, "opening"],
    [114, "middlegame"],
    [122, "endgame"],
  ]) {
    [
      "very badly played",
      "badly played",
      "well played",
      "very well played",
    ].forEach((level, i) => pair(start + i * 2, stage + " " + level));
  }
  pair(136, "moderate clock pressure", "clock", true);
  pair(138, "severe clock pressure", "clock", true);
  set(140, "With the idea of", "idea");
  set(141, "Aimed against", "against");
  set(142, "Better alternative", "better");
  set(143, "Worse alternative", "worse");
  set(144, "Equivalent alternative", "==");
  set(145, "Editorial comment", "RR");
  set(146, "Theoretical novelty", "N");
  return m;
})();
const NAG_MENU_GROUPS = [
  ["Move evaluation", [1, 2, 3, 4, 5, 6, 7, 8, 9]],
  ["Positional evaluation", [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21]],
  [
    "Strategic annotations",
    [
      22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39,
      40, 41, 42, 43, 44, 45, 46, 47, 130, 131, 132, 133, 134, 135, 136, 137,
      138, 139,
    ],
  ],
  [
    "Analytical annotations (extended NAGs)",
    [140, 141, 142, 143, 144, 145, 146],
  ],
];
const NAG_MENU_SYMBOLS = {
  square: "□",
  worst: "☒",
  infinity: "∞",
  "white-small": "⩲",
  "black-small": "⩱",
  "white-mid": "±",
  "black-mid": "∓",
  "white-win": "+−",
  "black-win": "−+",
  "white-crush": "+−−",
  "black-crush": "−−+",
  zugzwang: "⊙",
  space: "○",
  development: "↑↑",
  initiative: "↑",
  attack: "→",
  compensation: "⯹",
  counterplay: "⇄",
  clock: "⊕",
  idea: "Δ",
  against: "∇",
  better: "⌓",
  worse: "≤",
};
function annotationLabel(code) {
  const meta = NAG_META[code];
  const symbol = NAG_MENU_SYMBOLS[meta.symbol] || meta.symbol;
  return symbol ? symbol + " | " + meta.label : meta.label;
}

const quick = [
  [3, 1, 5, 6, 2, 4],
  [10, 13, 14, 15, 16, 17, 18, 19],
];
function fill(menu, insert) {
  const doc = menu.ownerDocument;
  for (const row of quick) {
    const strip = doc.createElement("div");
    strip.className = "binderQuick";
    menu.append(strip);
    for (const code of row) {
      const b = doc.createElement("button");
      b.type = "button";
      b.title = NAG_META[code].label;
      b.textContent = annotationLabel(code).split(" | ")[0];
      b.onclick = (e) => {
        e.stopPropagation();
        menu.querySelector('[data-nag="' + code + '"]').click();
      };
      strip.append(b);
    }
  }
  for (const [label, codes] of NAG_MENU_GROUPS) {
    const group = doc.createElement("div");
    group.className = "annotation-group";
    group.textContent = label;
    menu.append(group);
    for (const code of codes) {
      const b = doc.createElement("button");
      b.type = "button";
      b.dataset.nag = code;
      b.textContent = "$" + code + "   " + annotationLabel(code);
      b.title = NAG_META[code].label;
      if (insert) b.onclick = () => insert(code);
      else b.onclick = () => menu.hidePopover();
      menu.append(b);
    }
  }
}
window.binder = {
  NAG_META,
  NAG_MENU_GROUPS,
  NAG_MENU_SYMBOLS,
  annotationLabel,
  fill,
  quick,
};
const NAG_PATHS = {
  square: ["0 0 24 24", "M6 6H18V18H6Z"],
  infinity: [
    "0 0 24 24",
    "M12 12C8 4 2 7 2 12S8 20 12 12 22 4 22 12 16 20 12 12Z",
  ],
  "white-small": ["0 0 24 24", "M6 5H18M12 1V9M6 13H18M6 18H18"],
  "black-small": ["0 0 24 24", "M6 5H18M6 10H18M6 17H18M12 13V21"],
  "white-mid": ["0 0 24 24", "M5 7H19M12 1V13M5 19H19"],
  "black-mid": ["0 0 24 24", "M5 5H19M5 17H19M12 11V23"],
  "white-win": ["0 0 33 24", "M2 12H14M8 6V18M19 12H31"],
  "black-win": ["0 0 33 24", "M2 12H14M19 12H31M25 6V18"],
  zugzwang: ["0 0 24 24", "M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12M12 12h.01"],
  initiative: ["0 0 24 24", "M12 21V3M5 10L12 3 19 10"],
  attack: ["0 0 24 24", "M3 12H21M14 5L21 12 14 19"],
  worst: ["0 0 24 24", "M5 5H19V19H5ZM8 8L16 16M16 8L8 16"],
  "white-crush": ["0 0 42 24", "M2 12H14M8 6V18M17 12H27M30 12H40"],
  "black-crush": ["0 0 42 24", "M2 12H12M15 12H25M28 12H40M34 6V18"],
  space: ["0 0 24 24", "M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12"],
  development: ["0 0 24 24", "M7 21V3M3 7L7 3 11 7M17 21V3M13 7L17 3 21 7"],
  counterplay: ["0 0 24 24", "M3 7H21M16 2L21 7 16 12M21 17H3M8 12L3 17 8 22"],
  compensation: [
    "0 0 24 24",
    "M5 4H19M5 8H19M12 17C8 10 2 12 2 17S8 24 12 17 22 10 22 17 16 24 12 17Z",
  ],
  clock: ["0 0 24 24", "M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12M6 12H18M12 6V18"],
  idea: ["0 0 24 24", "M12 3L22 21H2Z"],
  against: ["0 0 24 24", "M2 3H22L12 21Z"],
  better: ["0 0 24 24", "M3 17A9 9 0 0 1 21 17"],
  worse: ["0 0 24 24", "M19 3L5 10 19 17M5 21H19"],
};

window.binder.NAG_PATHS = NAG_PATHS;
