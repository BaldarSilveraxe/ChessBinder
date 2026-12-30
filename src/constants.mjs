const MAX_COLLECTION_GAMES = 1000;
const START = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
const RESULTS = ["1-0", "0-1", "1/2-1/2", "*"];
const STR = ["Event", "Site", "Date", "Round", "White", "Black", "Result"];
const DEFAULT_TAGS = {
  Event: "?",
  Site: "?",
  Date: "????.??.??",
  Round: "?",
  White: "White",
  Black: "Black",
  Result: "*",
};
const EXAMPLE =
  '[Event "Chess Binder example"]\n[Site "?"]\n[Date "????.??.??"]\n[Round "?"]\n[White "Player One"]\n[Black "Player Two"]\n[Result "*"]\n[ECO "A45"]\n[Opening "London System"]\n\n1. d4 Nf6 2. Bf4 $1 {White develops the bishop outside the pawn chain.} (2. Nf3 d5 (2... g6) 3. Bf4) 2... d5 3. e3 e6 4. Nf3 c5 *';
const PUNCT = { "!": 1, "?": 2, "!!": 3, "??": 4, "!?": 5, "?!": 6 };
const UNICODE = {
  "□": 7,
  "=": 10,
  "∞": 13,
  "⩲": 14,
  "⩱": 15,
  "±": 16,
  "∓": 17,
  "+−": 18,
  "−+": 19,
  "+-": 18,
  "-+": 19,
  Δ: 140,
  "∇": 141,
  "⌓": 142,
};

const DEFAULT_OPTIONS = {
  figurine: true,
  coordinates: true,
  twoColumns: false,
  includeHeader: true,
  spellcheckComments: true,
  showOpenings: false,
  exportOpenings: false,
};
export {
  MAX_COLLECTION_GAMES,
  START,
  RESULTS,
  STR,
  DEFAULT_TAGS,
  EXAMPLE,
  PUNCT,
  UNICODE,
  DEFAULT_OPTIONS,
};
