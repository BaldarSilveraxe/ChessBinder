(function () {
  "use strict";
  // 01. Embedded artwork and sample document
  const SHAPES = parent.binder.SHAPES;
  const sample = [
    "---",
    "title: ChessMarkdown",
    "author: ChessMarkdown User Guide",
    "diagram:",
    "  coordinates: true",
    '  arrow-color: "#159a82"',
    '  highlight-color: "#e7c74a"',
    '  circle-color: "#c0392b"',
    "---",
    "# ChessMarkdown",
    "",
    "*Version 1.1.0 — User Guide and Feature Demonstration*",
    "",
    "## 1. Introduction",
    "",
    "ChessMarkdown is a Markdown-based publishing application designed for chess authors. It combines a plain-text editor with a live, paginated document preview, allowing you to create opening repertoires, annotated games, study guides, and instructional books.",
    "",
    "The defining feature is the ability to convert Forsyth–Edwards Notation (FEN) into scalable vector graphics (SVG). Chess diagrams remain sharp when enlarged or printed, and all twelve chess piece designs are embedded in the application.",
    "",
    "## 2. Getting Started",
    "",
    "Type Markdown in the left-hand editor. The right-hand preview automatically updates as you write. The document is arranged into US Letter pages with repeating backgrounds, margins, and automatic page numbers.",
    "",
    "### Basic workflow",
    "",
    "1. Write and organize your material.",
    "2. Insert chess diagrams where appropriate. Click a rendered board to open Diagram Options, then Apply Changes to update its Markdown.",
    "3. Review the formatted pages.",
    "4. Save the Markdown source.",
    "5. Print or export the finished document as a PDF.",
    "",
    "> The purpose of a diagram is to reinforce the explanation, not replace it.",
    "",
    "---",
    "",
    "ChessMarkdown includes Markdown-it and chess piece artwork for offline use.",
    "",
    "\\pagebreak",
    "\\header {title} | | {chapter}",
    "\\footer | {page} of {pages} |",
    "\\toc 1",
    "\\pagebreak",
    "",
    "# 3. Markdown Formatting",
    "",
    "## Headings and paragraphs",
    "",
    "Use one to six number signs followed by a space to create headings. This document uses first-level headings for major sections and smaller headings for subsections.",
    "",
    "```markdown",
    "# Chapter title",
    "## Section title",
    "### Subsection title",
    "#### Fourth-level heading",
    "##### Fifth-level heading",
    "###### Sixth-level heading",
    "```",
    "",
    "Separate paragraphs with a blank line. Text automatically wraps to fit the page width. This is an ordinary paragraph demonstrating the appearance of body text.",
    "",
    "### Text emphasis",
    "",
    "| Source syntax | Rendered result |",
    "|---|---|",
    "| `**Bold**` | **Bold** |",
    "| `*Italic*` | *Italic* |",
    "| `***Bold italic***` | ***Bold italic*** |",
    "| `~~Strikethrough~~` | ~~Strikethrough~~ |",
    "| `` `1. d4 Nf6` `` | `1. d4 Nf6` |",
    "",
    "### Fourth-level heading",
    "",
    "#### Development",
    "",
    "##### Piece activity",
    "",
    "###### Practical observation",
    "",
    "Use smaller headings to organize detailed explanations. Use bold text to emphasize key concepts rather than creating unnecessary headings.",
    "",
    "\\pagebreak",
    "",
    "# 4. Lists, Quotations and Dividers",
    "",
    "## Unordered lists",
    "",
    "Begin each item with a hyphen and a space. Indent nested items.",
    "",
    "- Control the center.",
    "- Develop your pieces.",
    "  - Develop knights toward useful squares.",
    "  - Develop bishops onto active diagonals.",
    "- Secure your king.",
    "- Connect your rooks.",
    "",
    "## Ordered lists",
    "",
    "Begin each item with a number, a period, and a space.",
    "",
    "1. Evaluate the position.",
    "2. Identify immediate threats.",
    "3. Identify candidate moves.",
    "4. Calculate variations.",
    "",
    "## Blockquotes",
    "",
    "Begin a line with `>` to create a quotation.",
    "",
    "> The purpose of game analysis is not to discover how an engine would have played the game. It is to discover how you could have played the game better.",
    "",
    "## Horizontal dividers",
    "",
    "Place three hyphens (`---`) on their own line to separate sections. The following is a rendered divider.",
    "",
    "---",
    "",
    "## Line breaks",
    "",
    "End a line with two spaces to force a line break without starting a new paragraph.",
    "",
    "White to move.  ",
    "Find the best continuation.",
    "",
    "\\pagebreak",
    "",
    "# 5. Tables, Links and Images",
    "",
    "## Tables",
    "",
    "Use vertical bars to separate columns and hyphens to separate the headings from the body. Colons in the separator row control alignment.",
    "",
    "| Move | Evaluation | Purpose |",
    "|:---|:---:|---:|",
    "| Nf3 | Good | Development |",
    "| e3 | Good | Pawn support |",
    "| h3 | Situational | Prophylaxis |",
    "",
    "The first column is left-aligned, the second is centered, and the third is right-aligned.",
    "",
    "## Hyperlinks",
    "",
    "Use `[Link text](URL)` to create a hyperlink.",
    "",
    "- [Chess.com](https://www.chess.com/)",
    "- [Lichess](https://lichess.org/)",
    "",
    "Plain web addresses are also automatically recognized, such as https://lichess.org/. External HTTP(S) links open in a new tab; internal contents and endnote links remain in the preview.",
    "",
    "## External images",
    "",
    "Use `![Alternative text](URL)` to insert an image from the internet. For example, `![White knight](https://upload.wikimedia.org/wikipedia/commons/7/70/Chess_nlt45.svg)` requests an external image. External images depend on network access and the availability of the image host. The sample below embeds a small image directly in the Markdown so it works offline.",
    "",
    "![White knight — Cburnett, Wikimedia Commons](data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC0AAAAtCAYAAAA6GuKaAAAACXBIWXMAAA7DAAAOwwHHb6hkAAAAGXRFWHRTb2Z0d2FyZQB3d3cuaW5rc2NhcGUub3Jnm+48GgAABSxJREFUWIXtmV9oU2cYxp/3+5L+sX9WSleNThSaVpg4XBthyJruorlp1uLMqLDhOpCKoKuCpRV2UyrY4diM3RjOMQrmbhcrzIy6P97IoNCLUVCKtkyYo1SMiXOWOptzzrObRFRy0p4cbTfmA+fme7/3eX95z3fyJd8RkvivSa02QCF6Dr1Seg69UioIWkTeEJFgjnGPiAyKyMci4nGPZyOSji4ATQCYuY4/Mu7RWo89EnvHqfeyGQqAbgXAYDCYhXsvM34cAM+ePcuamhoDwFf/JuhXAfDcuXNsaWkxlVLzAH5SSj3o6uoiSTY1NVkAbgL4BMD7ABpWG1pprW9GIhHeuHGD4XCYra2tDIfDnJ2dJUkODw+zoaHBKC0tNbPLRWv9G4BBAL7VgK4TEfPEiRNcQr9blsWpqSmeOXOGoVDI0lpbSqkHAD4FUL4i0AC0iPxcXl5uzM3NLQn95MD169fZ3d1NEbG01n8ACKwE9EcAODIywtHRUcZisXzQd+0C4+Pj3LRpk6GUug8g/MygAbwsIsb+/fsZj8cpIhQRJpPJfOC2unXrFgOBgKmU+hvA688EWkR+qKysNBKJBLds2UIArK6uLgg4q9u3b7O+vt7QWicAvPhUoQG8CYDRaJTJZPJhl0+dOuUKmiSvXLnCoqIiU0S+fWrQALxa6xm/328sLi6SJGOxGM+fP78k0MmTJzk8PLzkvKGhoexGFXxa0IcBMB6PL1n8SW3fvp2RSGTJeQsLC/T5fIbW+hfX0AAqtNapUChkOQW+du0alVIcHBxc1vxoNJrt9ituoT8UEU5MTDgCNgyDwWDQ0lozkUgsKyeVSrGkpMQE8HnB0ABe0Frf7ejocNzlQ4cOEQCVUo5yOzs7qbW+CUAKhR4QEWtycnLZRS3L4tGjR7O3edzr9TqCjsVi2dy8O6UdcKnW+s/du3cvu+jCwgIjkYiVKRoFMOLz+dJOoBOJBEWEAPoLge4CwEuXLrG3t5e9vb15i83OzjIQCJgiYgI4QhJa6/Hm5mbHS6uurs4AkPc72w46tmHDhvTMzAwrKytZUVHB6enpnEXi8Tirq6sNpdQCgI5MfpmILB47dswpM/fu3Uut9Vw+aLv/cdU+n0/5/X4cOHAAAFBfX//YhHQ6jf7+fkSjUWitpyzL6iR5NRN+m6S3ra3Nxt5e27Ztg2ma60SkkuRfOSfZdHqktrb24XpMp9M8ePAge3p6SJLz8/NsaWkxAVgATgMofiTX6/F4rm7dutVw3GaSo6OjSz6Medf0xYsXSZJTU1NZI87NzXHXrl2WiBgA3s2ROwhgWdt8Ll2+fDlba49T6DUej2e6pKTEaG9v586dOwmAO3bsMAcGBrKmh3Pk7QFgdXd3FwRMkslkMut/xBF0BmAdgC88Hs+vWusJEVmsra3NGn6ZY36bUupBc3Ozmf1hVYgsy6LX67UADDmGzgHVA+BHAH14YscCEFZKLTY2NpqpVKpg4KzWrl2bBvC1a+g8H+Y1pdT9QCBg3rlzxzUwSTY0NKQBfGNX09XRlYi8pLX+fvPmzd6xsTFVVVXlxu6hysrKFIBSu7hb6NNFRUVVFy5cUDU1NW6sHlNZWZkAWGMXL/jUVETqALzV19en/H5/oTY5VVxcLCJSbBd3c9TbTlL27dvnwiK3Ms+K7csgN9CN69evNzZu3OjCIrcyD5xlF3ezpmvu3bvnCYVCLixya3JyEsjTacncCscSkQ8AdBSGtSx9R/KznLULhV5N/X/euay2nkOvlP4B3Q4gD5mB3dwAAAAASUVORK5CYII=)",
    "",
    "Chess piece artwork: Cburnett, [Wikimedia Commons chess pieces](https://commons.wikimedia.org/wiki/Category:SVG_chess_pieces).",
    "",
    "## Code blocks",
    "",
    "Use three backticks before and after text to display literal code or notation.",
    "",
    "```text",
    "1. d4 Nf6 2. Bf4",
    "```",
    "",
    "\\pagebreak",
    "",
    "# Game Headers",
    "",
    "The `game` block formats PGN-style tag pairs as a full, centered publishing header. Paste only the header portion of a PGN, or use **Insert → Game Header** to insert a template.",
    "",
    "## Example syntax",
    "",
    "````markdown",
    "```game",
    '[White "Player One"]',
    '[Black "Player Two"]',
    '[Result "1-0"]',
    '[ECO "A46"]',
    '[Opening "Indian Game"]',
    "```",
    "````",
    "",
    "## Rendered example",
    "",
    "```game",
    '[Event "Live Chess"]',
    '[Site "Chess.com"]',
    '[Date "2026.12.09"]',
    '[Round "-"]',
    '[White "Max_Imus2"]',
    '[WhiteElo "1678"]',
    '[Black "CuteMeowl"]',
    '[BlackElo "1765"]',
    '[Result "1-0"]',
    '[ECO "A46"]',
    '[Opening "Indian Game"]',
    '[Variation "London System"]',
    '[TimeControl "600"]',
    "```",
    "",
    "Supported tags: Event, Site, Date, Round, White, Black, Result, WhiteElo, BlackElo, WhiteTitle, BlackTitle, ECO, Opening, Variation, TimeControl, Annotator and Termination.",
    "",
    "Unknown tags and missing values are omitted from the preview. Known dates and simple time controls are formatted for reading. Player names, ratings and titles come from the supplied tags. Complex time controls are shown as supplied. The header is kept together on one page or column.",
    "",
    "Use separate `moves` and `chess` blocks for the notation and diagrams.",
    "",
    "\\pagebreak",
    "",
    "## Compact game headers for diagrams",
    "",
    "Use a fenced block named `game compact` with the same PGN tags. It displays the players, then the site (or event if no site is provided) and year. For PGN names in Last, First format, only the surname is shown. Other names and usernames are preserved.",
    "",
    "Place the compact header immediately before a chess diagram. ChessMarkdown aligns the header to the diagram width and paginates them as a single block. Ratings, opening information, time control and the result are omitted by default to save space and avoid revealing the outcome of a puzzle. Use `game compact result` to include the result if desired.",
    "",
    "````markdown",
    "```game compact",
    '[White "Max_Imus2"]',
    '[Black "CuteMeowl"]',
    '[Site "Chess.com"]',
    '[Date "2026.12.09"]',
    '[Result "1-0"]',
    "```",
    "```chess",
    "fen: rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
    "size: 280",
    "caption: Starting position.",
    "```",
    "````",
    "",
    "### Rendered example",
    "",
    "```game compact",
    '[White "Max_Imus2"]',
    '[Black "CuteMeowl"]',
    '[Site "Chess.com"]',
    '[Date "2026.12.09"]',
    '[Result "1-0"]',
    "```",
    "",
    "```chess",
    "fen: rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
    "size: 280",
    "caption: Starting position.",
    "```",
    "",
    "The existing `game` block still displays the full game header. The **Insert → Compact Game Header** command inserts the compact syntax, or wraps selected PGN header text.",
    "",
    "\\pagebreak",
    "",
    "# Chess Move Notation",
    "",
    "Normal Markdown treats numbers followed by a period and a space as ordered list markers. Use a fenced block named `moves` to preserve chess notation exactly as entered.",
    "",
    "## Example syntax",
    "",
    "````markdown",
    "```moves",
    "1. d4 Nf6",
    "2. Bf4 d5",
    "3. e3 e6",
    "4. Nf3 c5",
    "```",
    "````",
    "",
    "## Rendered move sequence",
    "",
    "```moves",
    "1. d4 Nf6",
    "2. Bf4 d5",
    "3. e3 e6",
    "4. Nf3 c5",
    "```",
    "",
    "Mainline moves and move numbers appear in bold. Line breaks, captures, check and checkmate symbols, and annotations are preserved. You can also use Black's move notation, such as `3... e6`, or place several moves on one line.",
    "",
    "```moves",
    "5. c3 Nc6 6. Nbd2 Bd6",
    "```",
    "",
    "## Mainlines, variations and comments",
    "",
    "Everything in a `moves` block is bold by default. Enclose alternative moves in parentheses or square brackets to render them in regular weight. Variations may be nested; the entire variation remains regular until its matching outer delimiter closes, even across lines.",
    "",
    "Text in braces is regular-weight italic commentary. The enclosing curly braces are hidden in the preview and print output but retained in the Markdown source. Semicolon comments also use italics until the end of their line. Comments do not change the variation depth. Annotation codes in comments render in italic style. Blank lines provide paragraph spacing without closing the block.",
    "",
    "````markdown",
    "```moves",
    "1. d4 d5 (1... Nf6 [2. c4 e6] 2. Bf4) 2. c4",
    "{White challenges Black's center.}",
    "",
    "2... e6 (2... c6",
    "3. Nc3 (3. Nf3) 3... Nf6) 3. Nc3 $1",
    "```",
    "````",
    "",
    "```moves",
    "1. d4 d5 (1... Nf6 [2. c4 e6] 2. Bf4) 2. c4",
    "{White challenges Black's center.}",
    "",
    "2... e6 (2... c6",
    "3. Nc3 (3. Nf3) 3... Nf6) 3. Nc3 $1",
    "```",
    "",
    "These styles also apply with Figurine Notation enabled. The original Markdown remains unchanged.",
    "",
    "\\pagebreak",
    "",
    "## Numeric Annotation Glyphs (NAGs)",
    "",
    "Use standard PGN annotation codes in ordinary Markdown text or inside a `moves` block. For example, Nf3 $1 in a paragraph is rendered as an annotated move. ChessMarkdown automatically translates codes `$0`–`$139` and selected extended codes into conventional symbols or short descriptions. The source remains unmodified. Move assessments `$1`–`$6` attach directly to their moves, while position evaluations are spaced separately.",
    "",
    "````markdown",
    "```moves",
    "1. d4 Nf6",
    "2. Bf4 $1 d5",
    "3. Nc3 $5 e6 $14",
    "4. e3 $10",
    "```",
    "````",
    "",
    "```moves",
    "1. d4 Nf6",
    "2. Bf4 $1 d5",
    "3. Nc3 $5 e6 $14",
    "4. e3 $10",
    "```",
    "",
    "| Code | Meaning |",
    "|---|---|",
    "| `$1` / `$2` | Good / poor move |",
    "| `$3` / `$4` | Excellent / blunder |",
    "| `$5` / `$6` | Interesting / dubious |",
    "| `$10` / `$13` | Drawish / unclear |",
    "| `$14` / `$15` | Small edge for White / Black |",
    "| `$16` / `$17` | Moderate edge for White / Black |",
    "| `$18` / `$19` | Decisive edge for White / Black |",
    "",
    "Hover over an annotation to see its meaning. Specialized symbols use inline vector artwork, and shared symbols carry W or B markers where needed to distinguish the side. Less common standard codes without a clear, unique conventional symbol display a short description. The null code `$0` is hidden. Unknown codes and directly typed symbols remain literal. Brace and semicolon comments display in italics, including recognized NAG symbols. For example, `{Note Nc6 $1}` renders the annotated move in an italic comment. Use a backslash before a dollar sign (such as `\\$1`) to show a literal dollar code inside a comment or ordinary Markdown. Inline code also preserves literal notation. NAG rendering works independently of the Figurine Notation option.",
    "",
    "Place the Markdown cursor after a move and choose an item in the **Annotations** dropdown. The menu inserts its numeric NAG code, then returns focus to the editor. Common extended codes such as `$140` (idea), `$142` (better), and `$146` (novelty) are supported as well.",
    "",
    "A move block can contain more than one NAG after a move. Figurine Notation is independent of NAG formatting.",
    "",
    "\\pagebreak",
    "",
    "## Figurine Notation",
    "",
    "**Figurine Notation** is enabled by default in a fresh file. Use its checkbox in Options to display chess piece symbols or ordinary piece letters throughout the document. For example, Nf3, Bxf7+, R1e2, Qh5# and e8=Q use inline SVG figurines when the option is enabled. White piece artwork represents both sides. Figurines use more pronounced outlines (twice the standard stroke width) in bold text and mainline moves, while variations and italic comments retain their regular outlines. Italic Markdown and move comments use a 12° rightward slant. Bold italic Markdown combines both effects. Figurine size and board diagrams remain unchanged.",
    "",
    "Compare Nf3, **Nf3**, *Nf3*, and ***Nf3*** (regular, bold, italic, and bold italic).",
    "",
    "The option applies to ordinary paragraphs, headings, emphasized text, tables, lists, diagram captions and move blocks. Literal code, FEN strings and URLs are excluded. Inline code such as `Nf3` stays literal. Your Markdown source remains unchanged, and the setting is remembered in this browser.",
    "",
    "Recognition is based on move syntax rather than board legality; text that resembles a chess move may also be converted. Put literal text in backticks to prevent conversion.",
    "",
    "This is a static notation block, not a PGN parser or legal-move validator. Long move sequences can continue across columns and pages between lines. Ordinary Markdown numbered lists still behave normally.",
    "",
    "\\pagebreak",
    "",
    "# 6. Creating Chess Diagrams",
    "",
    "A chess diagram is created with a fenced block whose opening line is exactly three backticks followed by `chess`. Enter a complete FEN string on the next line, preceded by `fen:`. Close the block with three backticks.",
    "",
    "The FEN describes the position, side to move, castling rights, en passant target, halfmove clock, and fullmove number.",
    "",
    "## Basic diagram",
    "",
    "The following diagram uses only the required FEN property. All other settings use their defaults.",
    "",
    "```chess",
    "fen: rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
    "```",
    "",
    "## Diagram properties",
    "",
    "| Property | Purpose | Default |",
    "|---|---|---|",
    "| `fen` | Six-field FEN | Required |",
    "| `orientation` | White or Black at bottom | white |",
    "| `size` | Width in pixels (180–700) | 350 |",
    "| `arrows` | Directional arrows | None |",
    "| `highlight` | Highlighted squares | None |",
    "| `coordinates` | Show board coordinates | true |",
    "| `circles` | Circle squares or pieces | None |",
    "| `arrow-color` | Default arrow color | green |",
    "| `highlight-color` | Default highlight color | yellow |",
    "| `circle-color` | Default circle color | red |",
    "| `number` | Include in automatic numbering | true |",
    "| `caption` | Text below diagram | None |",
    "",
    "\\pagebreak",
    "",
    "# 7. Diagram Orientation and Size",
    "",
    "Set `orientation: white` to place White at the bottom, or `orientation: black` to place Black at the bottom. Coordinates adjust automatically. Use `coordinates: false` to hide the rank and file labels.",
    "",
    "The `size` property specifies the desired diagram width in pixels, from 180 to 700. The page width may limit the displayed size.",
    "",
    "## White's perspective — 240 pixels",
    "",
    "```chess",
    "fen: rnbqkb1r/pppppppp/5n2/8/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq - 2 2",
    "orientation: white",
    "size: 240",
    "caption: The Accelerated London System.",
    "```",
    "",
    "## Black's perspective — 280 pixels",
    "",
    "```chess",
    "fen: rnbqkb1r/pppppppp/5n2/8/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq - 2 2",
    "orientation: black",
    "size: 280",
    "coordinates: false",
    "caption: The same position from Black's perspective.",
    "```",
    "",
    "\\pagebreak",
    "",
    "# 8. Arrows, Highlights and Captions",
    "",
    "Arrows illustrate proposed moves, attacks, or lines of influence. Enter the origin and destination squares together, such as `f6e4`. Separate multiple arrows with commas. Arrows are green by default. Specify a color after a colon, as in `f6e4:red` or `f6d5:#2563eb`.",
    "",
    "Highlighted squares emphasize important areas of the board. Enter algebraic square names separated by commas. Highlights are yellow by default. Use `e4:gold`, for example. Add circles around pieces or squares using `circles: f6:purple`. Colors can be named or hexadecimal.",
    "",
    "The **Number diagrams** checkbox in Options (on by default) adds sequential labels before the caption text, or a number alone when no caption is provided. Use `number: false` to exclude an individual diagram. The `caption` property adds descriptive text beneath the diagram.",
    "",
    "## Example: The Indian Defense",
    "",
    "**1. d4 Nf6**",
    "",
    "Black develops the kingside knight while establishing control of the e4 and d5 squares. The following diagram combines arrows, highlighted squares, orientation, size, and a caption.",
    "",
    "```chess",
    "fen: rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 1 2",
    "orientation: white",
    "size: 350",
    "arrows: f6e4:red, f6d5:#2563eb",
    "highlight: e4:gold, d5:skyblue",
    "circles: f6:purple",
    "caption: The knight controls two central squares.",
    "```",
    "",
    "Arrows are visual annotations. They are not restricted to legal chess moves. Highlights and arrows do not change the underlying FEN position.",
    "",
    "\\pagebreak",
    "",
    "# 9. Complete Diagram Syntax",
    "",
    "The literal Markdown example below shows every supported chess diagram property. The enclosing four-backtick fence allows the three-backtick chess block to be displayed as source rather than rendered.",
    "",
    "````markdown",
    "```chess",
    "fen: rnbqkb1r/pppppppp/5n2/8/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq - 2 2",
    "orientation: white",
    "size: 300",
    "coordinates: true",
    "arrow-color: #2563eb",
    "highlight-color: gold",
    "circle-color: red",
    "arrows: g1f3, e2e3:green",
    "highlight: e5, d4:skyblue",
    "circles: f4, g1:purple",
    "number: true",
    "caption: Development and the e5 outpost.",
    "```",
    "````",
    "",
    "The same block, entered normally, produces the following diagram.",
    "",
    "```chess",
    "fen: rnbqkb1r/pppppppp/5n2/8/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq - 2 2",
    "orientation: white",
    "size: 300",
    "coordinates: true",
    "arrow-color: #2563eb",
    "highlight-color: gold",
    "circle-color: red",
    "arrows: g1f3, e2e3:green",
    "highlight: e5, d4:skyblue",
    "circles: f4, g1:purple",
    "number: true",
    "caption: Development and the e5 outpost.",
    "```",
    "",
    "FEN validation checks the six state fields, eight ranks, eight squares per rank, combined runs of empty squares, and one king of each color. It does not verify the full legality of the chess position. Incorrect diagram syntax produces an error message in the preview.",
    "",
    "\\pagebreak",
    "",
    "# 10. Pagination and Page Layout",
    "",
    "ChessMarkdown automatically creates new US Letter pages as content fills the available space. Each page has a separate background and an automatic page number.",
    "",
    "## Manual page breaks",
    "",
    "Enter `\\pagebreak` on a separate line to force a new page. The **Layout → Page Break** command inserts this command at the current cursor position.",
    "",
    "A fenced block named `pagebreak` is also supported, as demonstrated at the end of this page.",
    "",
    "## Automatic page breaks",
    "",
    "The application moves complete content blocks to the next page when they cannot fit. Diagrams, tables, and lists are treated as blocks rather than divided automatically across pages.",
    "",
    "An oversized block produces a warning. Split long paragraphs, lists, or tables into smaller blocks, or reduce the diagram size before printing.",
    "",
    "## Printing",
    "",
    "Use **File → Print / PDF** to open the browser's printing dialog. Select the desired printer or choose the browser's Save as PDF option. Review the print preview before saving.",
    "",
    "The diagrams are vector graphics, so they remain sharp when printed at different sizes. The book preview and PDF use the same type hierarchy, margins and page geometry. Browser print settings may affect the final layout and backgrounds.",
    "",
    "```pagebreak",
    "```",
    "",
    "# 11. Application Controls",
    "",
    "All commands are organized in six menus: File, Insert, Annotations, Layout, Options and Help. Use File → Print / PDF for publishing. Diagram and Layout commands insert after selected text without deleting it; Game Header and Moves wrap the selection. Standard Undo/Redo shortcuts apply to editor insertions on supported browsers.",
    "",
    "| Control | Function |",
    "|---|---|",
    "| Insert → Chess Diagram | Inserts a starting-position diagram template that inherits document-level settings. |",
    "| Insert → Game Header | Inserts a full PGN-style game header template. |",
    "| Insert → Compact Game Header | Inserts a concise header for a chess diagram. |",
    "| Insert → Moves Block | Inserts a chess move notation block. |",
    "| Layout → Page Break | Inserts a manual page break. |",
    "| File → Open Markdown | Loads a Markdown or text file. |",
    "| File → Save Markdown | Prompts for a filename and downloads the editable source document. |",
    "| File → Print / PDF | Opens the browser print dialog. |",
    "| Help → Syntax Reference | Opens the built-in syntax reference, including publishing directives. |",
    "| Insert → Global Settings | Inserts front matter at the start, or moves to existing settings. |",
    "| Insert → Table of Contents / Endnote | Inserts the existing publication syntax. |",
    "| Layout | Inserts page and column breaks, layout switches, running text and page numbering directives. |",
    "| Annotations | Inserts a numeric NAG at the editor cursor. |",
    "| Options | Toggles figurines, diagram numbers and SVG download buttons. |",
    "| Save SVG | Exports an individual diagram as vector artwork. |",
    "",
    "Enable **Show Save SVG** in the Options menu to display the **Save SVG** button beneath each diagram. Buttons are hidden by default, and the preference is saved locally. They never appear in printed documents; printing recalculates the pages without these controls. The exported SVG includes the board, pieces, optional coordinates, arrows, highlights and circles. The separate HTML caption is not included in the SVG export.",
    "",
    "When you select **Save Markdown**, enter your preferred filename, such as London System.md. The .md extension is added automatically if omitted. The suggested name is the name of the opened document, the most recently saved filename, or the first document heading. Canceling the dialog leaves the document unchanged.",
    "",
    "## Keyboard shortcuts",
    "",
    "| Shortcut | Action |",
    "|---|---|",
    "| Ctrl+S / Cmd+S | Choose a filename and download Markdown source. |",
    "| Tab | Insert two spaces in the editor. |",
    "| Ctrl+Z / Cmd+Z | Undo an editor edit. |",
    "| Escape | Close an open menu or help. |",
    "| Arrow keys / Tab | Navigate open menus. |",
    "| Ctrl+P / Cmd+P | Open the browser print dialog. |",
    "",
    "## Local draft storage",
    "",
    "ChessMarkdown automatically attempts to save your current draft in the browser's local storage. This is not cloud storage. Opening another document replaces the editor contents. ChessMarkdown asks before replacing an unsaved draft; save your work before switching documents.",
    "",
    "The status line reports page and diagram counts and warns about oversized content blocks. If another tab changes the shared draft, autosave pauses to protect both copies. Save your current Markdown file before reloading; your editor text is never replaced automatically.",
    "",
    "\\pagebreak",
    "",
    "# 12. Current Limitations",
    "",
    "ChessMarkdown Version 1.1.0 is a single-file publishing application with an embedded Markdown-it parser. External images require their source to be available. It creates static chess diagrams rather than playable boards. It does not analyze positions, calculate moves, or import PGN games automatically.",
    "",
    "The current version supports single-column and two-column pages, with a fixed chess piece set, fixed board square colors, configurable annotation colors, and optional board coordinates. Diagram alignment, custom themes, and page-level footnotes are not implemented. Automatic endnotes and tables of contents are supported.",
    "",
    "Raw HTML is disabled. Standard Markdown formatting is supported, but extensions such as interactive task lists are not included.",
    "",
    "## Conclusion",
    "",
    "ChessMarkdown combines the simplicity of Markdown with the precision of SVG chess diagrams. Keep the Markdown file as the editable master copy of your document, and use PDF or SVG exports when distributing finished material.",
    "",
    "---",
    "",
    "*Created with ChessMarkdown — Version 1.1.0.*",
    "",
    "",
    "\\twocolumn",
    "",
    "# Two-Column Layout",
    "",
    "Use `\\twocolumn` on its own line to begin a two-column page. Text and diagrams flow down the left column, then down the right column, and continue on additional pages as needed.",
    "",
    "## Left Column",
    "",
    "Diagrams automatically shrink to fit the available column width.",
    "",
    "```chess",
    "fen: rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq - 0 1",
    "size: 300",
    "caption: White opens with 1. d4.",
    "```",
    "",
    "\\columnbreak",
    "",
    "## Right Column",
    "",
    "Use `\\columnbreak` on its own line to advance to the next column. From the right column, it advances to the next page. In single-column mode, it behaves like a page break.",
    "",
    "```chess",
    "fen: rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 1 2",
    "size: 300",
    "caption: Black responds with 1...Nf6.",
    "```",
    "",
    "\\onecolumn",
    "",
    "# Return to Single-Column Layout",
    "",
    "Use `\\onecolumn` to start a new full-width page. Both layout commands remain in effect until you change the layout again. A page break preserves the current layout.",
    "",
    "\\pagebreak",
    "",
    "# Publishing Settings",
    "",
    "Use **Insert → Global Settings** to add a starter block at the beginning of the document. If front matter already exists, the command moves the cursor to the start without replacing it. Optional YAML-style front matter goes at the very beginning of a document. It is not printed. This is a limited settings format, not a general YAML parser.",
    "",
    "```yaml",
    "---",
    "title: Principles of Chess",
    "author: Stephen Shomo",
    "figurine: true",
    "columns: 1",
    "page-number: 1",
    "diagram:",
    "  orientation: white",
    "  size: 300",
    "  coordinates: true",
    "  number: true",
    "  arrow-color: blue",
    "  highlight-color: gold",
    "  circle-color: red",
    "header:",
    '  left: "{title}"',
    '  right: "{chapter}"',
    "footer:",
    '  center: "{page} of {pages}"',
    "---",
    "```",
    "",
    "Diagram settings apply throughout the document. A chess block can override these defaults; an individually colored annotation overrides both. The Number diagrams checkbox in Options still controls whether numbers display. An explicit `figurine` setting overrides the Options preference for that document. Omitted settings retain normal defaults. Use quoted values if needed; only supported keys and single-line values are accepted.",
    "",
    "\\pagebreak",
    "",
    "# Running Headers and Footers",
    "",
    "Use the directives below on their own lines, preferably before any content on a new page. They apply from that page onward; after content has started on a page, changes apply to the next page. Use `\\pagebreak` to start a new page first if desired.",
    "",
    "```markdown",
    "\\header Principles of Chess | | {chapter}",
    "\\footer Stephen Shomo | {page} of {pages} |",
    "\\pagenumber 1",
    "```",
    "",
    "Pipes separate left, center and right text. One field means left aligned. Leave a field empty to omit it. Use `\\header off` or `\\footer off` to hide a band. Use `\\pagenumber off` to suppress fields containing the current page number, or a positive integer to restart numbering. Page counts include all physical pages, including title and endnote pages.",
    "",
    "| Placeholder | Meaning |",
    "|---|---|",
    "| `{page}` | Displayed page number |",
    "| `{pages}` | Total physical pages |",
    "| `{chapter}` | Current H1 heading |",
    "| `{section}` | Current H2 heading |",
    "| `{title}` | Front matter title |",
    "| `{author}` | Front matter author |",
    "",
    "Running text is plain text, not Markdown. Keep each field short enough to fit its third of the page width. Headers and footers in the margins do not consume body space.",
    "",
    "\\pagebreak",
    "",
    "# Automatic Table of Contents",
    "",
    "Put `\\toc` on its own line where you want the contents to appear. The first directive creates one table from top-level headings that follow it; headings above it are excluded.",
    "",
    "```markdown",
    "\\pagebreak",
    "\\toc 2",
    "\\pagebreak",
    "",
    "# Opening Principles",
    "## Control the Center",
    "```",
    "",
    "`\\toc 1` includes H1 only, `\\toc 2` includes H1 and H2 (the default), and `\\toc 3` includes H1 through H3. Entries link to headings in the preview. Page labels are filled after pagination and update when the document changes. An unnumbered target is shown as a dash. Long contents lists can span pages. Use the page break and column commands to control placement.",
    "",
    "The contents near the beginning of this guide is a live example.",
    "",
    "\\pagebreak",
    "",
    "# Automatic Endnotes",
    "",
    "Enter a note directly after the relevant text using `^[Note text]`. ChessMarkdown inserts a superscript reference and collects notes at the back of the document. Numbers follow source order across paragraphs and moves blocks.",
    "",
    "```markdown",
    "The London System is flexible.^[White often develops Bf4.]",
    "```",
    "",
    "The London System is flexible.^[White often develops Bf4; this note also demonstrates automatic figurine notation.]",
    "",
    "```moves",
    "1. d4 Nf6 2. Bf4 $1 ^[A flexible development scheme. Compare 2. Nf3.]",
    "```",
    "",
    "Notes support inline Markdown, links and NAGs. Keep a note on one source line; nested endnotes are not supported. Use inline code or escape the caret to show the syntax literally. Endnotes automatically begin on a new single-column page and can continue on additional pages. There is no endnotes section if the document contains no notes.",
    "",
    "",
  ].join("\n");
  // 02. Application configuration and state
  const CONFIG = Object.freeze({
    version: "1.1.0",
    diagram: Object.freeze({
      min: 180,
      max: 700,
      defaultSize: 350,
      square: 80,
      offset: 36,
      viewBox: 712,
      coordinateFontSize: 30,
      pieceViewBox: 33.75,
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
  const el = (id) => document.getElementById(id);
  const source = el("source"),
    preview = el("preview"),
    status = el("status");
  let renderTimer;
  let markdown;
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
    "circles",
    "circle",
    ...DIAGRAM_DEFAULT_KEYS,
  ]);
  const RUNNING_FIELDS = ["left", "center", "right"];
  const LAYOUT_COMMANDS = [
    "pagebreak",
    "twocolumn",
    "onecolumn",
    "columnbreak",
  ];
  const PUBLICATION_COMMANDS = ["header", "footer", "pagenumber"];
  const DEFAULT_FOOTER = Object.freeze({
    left: "",
    center: "{page}",
    right: "",
  });
  const readStored = (key, fallback = null) => {
    try {
      return localStorage.getItem(key) ?? fallback;
    } catch {
      return fallback;
    }
  };
  const writeStored = (key, value) => {
    try {
      localStorage.setItem(key, value);
      return true;
    } catch {
      return false;
    }
  };
  let lastStoredDraft = readStored(CONFIG.storage.draft);
  let draftConflict = false;
  function saveDraft() {
    const raw = source.value;
    try {
      const stored = localStorage.getItem(CONFIG.storage.draft);
      if (stored === raw) {
        lastStoredDraft = raw;
        draftConflict = false;
        return true;
      }
      // A draft written by another tab must not be silently overwritten.
      if (stored !== lastStoredDraft || draftConflict) {
        draftConflict = true;
        return false;
      }
      localStorage.setItem(CONFIG.storage.draft, raw);
      lastStoredDraft = raw;
      return true;
    } catch {
      return false;
    }
  }
  function draftStatus(saved, normal = "Saved locally") {
    return draftConflict
      ? "Autosave paused — draft changed in another tab. Save Markdown before reloading."
      : saved
        ? normal
        : "Autosave unavailable — use Save Markdown";
  }
  // Optional, intentionally restricted YAML-style front matter.
  function publicationSettings(raw, warnings) {
    const settings = {
      diagram: Object.create(null),
      header: null,
      footer: null,
      columns: 1,
    };
    const match = raw.match(
      /^\uFEFF?---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/,
    );
    if (
      !match ||
      !/^(?:title|author|diagram|header|footer|columns|figurine|page-number):/m.test(
        match[1],
      )
    )
      return { body: raw, settings };
    let group = "";
    const unquote = (v) => (/^(['"]).*\1$/.test(v) ? v.slice(1, -1) : v);
    for (const line of match[1].split(/\r?\n/)) {
      if (!line.trim() || /^\s*#/.test(line)) continue;
      const m = line.match(/^( *)([a-z][a-z-]*):[ \t]*(.*)$/);
      if (!m) {
        warnings.push("Invalid front matter line: " + line.slice(0, 80));
        continue;
      }
      const [, indent, key, rawValue] = m,
        value = unquote(rawValue.trim());
      try {
        if (!indent) {
          group = "";
          if (["diagram", "header", "footer"].includes(key) && !value) {
            group = key;
            if (key !== "diagram")
              settings[key] = { left: "", center: "", right: "" };
          } else if (key === "title" || key === "author") settings[key] = value;
          else if (key === "columns") {
            if (!/^[12]$/.test(value)) throw Error("columns must be 1 or 2.");
            settings.columns = Number(value);
          } else if (key === "figurine")
            settings.figurine = diagramToggle(value, true, key);
          else if (key === "page-number")
            settings.pageNumber = pageNumberValue(value);
          else if (key === "header" || key === "footer")
            settings[key] = runningParts(value);
          else warnings.push("Unknown front matter setting: " + key);
        } else if (group === "diagram" && DIAGRAM_DEFAULT_KEYS.includes(key)) {
          if (key.endsWith("-color")) diagramColor(value, "", key);
          else if (key === "coordinates" || key === "number")
            diagramToggle(value, true, key);
          else if (
            key === "size" &&
            (!Number.isFinite(Number(value)) ||
              Number(value) < CONFIG.diagram.min ||
              Number(value) > CONFIG.diagram.max)
          )
            throw Error("Diagram size must be 180–700.");
          else if (key === "orientation" && !/^(white|black)$/i.test(value))
            throw Error("orientation must be white or black.");
          settings.diagram[key] = value;
        } else if (
          ["header", "footer"].includes(group) &&
          RUNNING_FIELDS.includes(key)
        )
          settings[group][key] = value;
        else warnings.push("Unknown nested front matter setting: " + key);
      } catch (error) {
        warnings.push(error.message);
      }
    }
    return { body: raw.slice(match[0].length), settings };
  }
  function runningParts(value) {
    if (value.trim().toLowerCase() === "off")
      return { left: "", center: "", right: "" };
    const parts = value.split("|").map((v) => v.trim());
    if (parts.length > 3)
      throw Error("Header/footer accepts at most three pipe-separated fields.");
    return {
      left: parts[0] || "",
      center: parts[1] || "",
      right: parts[2] || "",
    };
  }
  function pageNumberValue(value) {
    if (value.trim().toLowerCase() === "off") return null;
    if (!/^\d{1,6}$/.test(value) || Number(value) < 1)
      throw Error("Page number must be a positive integer or off.");
    return Number(value);
  }
  // Balanced brackets allow ordinary Markdown links inside single-line notes.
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
    return `<g opacity="0.82" fill="${color}" stroke="#fff" stroke-linejoin="round"><path d="M ${x1} ${y1} L ${baseX} ${baseY}" stroke="${color}" stroke-width="11" stroke-linecap="round" fill="none"/><path d="M ${x2} ${y2} L ${baseX + perpX} ${baseY + perpY} L ${baseX - perpX} ${baseY - perpY} Z" stroke="#fff" stroke-width="2.5"/></g>`;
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
    const numbered = diagramToggle(data.number, cfg.numbered, "number");
    const arrowColor = diagramColor(data["arrow-color"], cfg.arrow, "arrow");
    const highlightColor = diagramColor(
      data["highlight-color"],
      cfg.highlight,
      "highlight",
    );
    const circleColor = diagramColor(
      data["circle-color"],
      cfg.circle,
      "circle",
    );
    let squares = "",
      pieces = "",
      labels = "",
      marks = "",
      circles = "",
      arrows = "";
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
    // Remove only the coordinate gutter when labels are disabled.
    const inset = coordinates ? 0 : cfg.offset - 2;
    const viewSize = cfg.viewBox - 2 * inset;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Chess position, ${esc(orientation)} at bottom" viewBox="${inset} ${inset} ${viewSize} ${viewSize}" width="${viewSize}" height="${viewSize}"><rect width="${cfg.viewBox}" height="${cfg.viewBox}" fill="${cfg.paper}"/><rect x="${cfg.offset - 1}" y="${cfg.offset - 1}" width="${8 * cfg.square + 2}" height="${8 * cfg.square + 2}" fill="none" stroke="${cfg.border}" stroke-width="2"/><metadata>Chess piece artwork: Cburnett (Wikimedia Commons), via Lichess / TeX Live mpchess MetaPost conversion; vector conversion under GPL-2.0-or-later. https://commons.wikimedia.org/wiki/Category:SVG_chess_pieces/Standard ; source: https://ctan.org/tex-archive/graphics/metapost/contrib/macros/mpchess ; https://www.gnu.org/licenses/old-licenses/gpl-2.0.html</metadata>${squares}${marks}${pieces}${arrows}${circles}<g class="board-coordinates" fill="#2a3540" font-family="Arial,Helvetica,sans-serif" font-size="${cfg.coordinateFontSize}" font-weight="600">${labels}</g></svg>`;
    const caption = data.caption
      ? `<figcaption>${esc(data.caption)}</figcaption>`
      : "";
    return `<figure class="diagram" style="width:${limit}px" data-index="${index}" data-numbered="${numbered}">${svg}${caption}<div class="diagram-toolbar"><button type="button" class="export-svg" aria-label="Save this chess diagram as SVG">Save SVG</button></div></figure>`;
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
  let renderedDiagrams = null;
  let activeDiagram = null;
  function editableDiagramRef(token, env) {
    if (!env?.diagramRefs || !token.map || token.level !== 0) return null;
    const first = env.lineMap[token.map[0]],
      last = env.lineMap[token.map[1] - 1];
    if (first === undefined || last <= first) return null;
    const opening = env.bodyLines[first].match(
      /^( {0,3})(`{3,}|~{3,})[ \t]*chess[ \t]*$/i,
    );
    const closing = env.bodyLines[last]?.match(/^ {0,3}(`{3,}|~{3,})[ \t]*$/);
    if (
      !opening ||
      !closing ||
      closing[1][0] !== opening[2][0] ||
      closing[1].length < opening[2].length
    )
      return null;
    const start = env.lineOffsets[first],
      end = Math.min(
        env.raw.length,
        env.lineOffsets[last] + env.bodyLines[last].length + 1,
      );
    return {
      start,
      end,
      indent: opening[1],
      block: env.raw.slice(start, end),
      data: params(token.content),
    };
  }
  const DIAGRAM_EDITOR_FIELDS = [
    "fen",
    "orientation",
    "size",
    "coordinates",
    "arrows",
    "highlight",
    "circles",
    "arrow-color",
    "highlight-color",
    "circle-color",
    "number",
    "caption",
  ];
  // Preserve untouched directives, unknown properties, whitespace, and the original fence.
  function patchDiagramBlock(ref, changes) {
    const trailing = ref.block.endsWith("\n") ? "\n" : "";
    const lines = ref.block
      .slice(0, ref.block.length - trailing.length)
      .split("\n");
    const opening = lines.shift(),
      closing = lines.pop();
    for (const [key, value] of Object.entries(changes)) {
      const aliases = key === "circles" ? ["circle", "circles"] : [key];
      const matches = [];
      lines.forEach((line, index) => {
        const m = line.match(/^\s*([a-zA-Z][a-zA-Z-]*)\s*:/);
        if (m && aliases.includes(m[1].toLowerCase())) matches.push(index);
      });
      const at = matches.length ? matches[0] : lines.length;
      const indent = matches.length ? lines[at].match(/^\s*/)[0] : ref.indent;
      for (const index of matches.reverse()) lines.splice(index, 1);
      if (value) lines.splice(at, 0, indent + key + ": " + value);
    }
    return [opening, ...lines, closing].join("\n") + trailing;
  }
  function diagramEditorValue(data, key) {
    if (key === "circles")
      return [data.circles, data.circle].filter(Boolean).join(", ");
    if (key === "coordinates" || key === "number")
      return data[key] === undefined
        ? ""
        : String(diagramToggle(data[key], true, key));
    if (key === "orientation") return (data[key] || "").toLowerCase();
    return data[key] || "";
  }
  function openDiagramEditor(figure) {
    if (renderedDiagrams?.raw !== source.value) {
      flushPendingRender();
      return; // A stale preview must never edit another source block.
    }
    const ref = renderedDiagrams.refs[Number(figure.dataset.diagramEdit)];
    if (!ref) return;
    const dialog = el("diagramEditor"),
      form = el("diagramEditorForm");
    const initial = Object.create(null);
    for (const key of DIAGRAM_EDITOR_FIELDS) {
      const control = form.elements.namedItem(key);
      initial[key] = diagramEditorValue(ref.data, key);
      control.value = initial[key];
      if (key === "size" || key.endsWith("-color")) {
        const fallback = {
          size: CONFIG.diagram.defaultSize,
          "arrow-color": CONFIG.diagram.arrow,
          "highlight-color": CONFIG.diagram.highlight,
          "circle-color": CONFIG.diagram.circle,
        }[key];
        control.placeholder = String(
          renderedDiagrams.defaults[key] ?? fallback,
        );
      }
    }
    activeDiagram = {
      ref,
      raw: source.value,
      defaults: renderedDiagrams.defaults,
      initial,
      figure,
    };
    el("diagramEditorError").hidden = true;
    dialog.showModal();
  }
  function diagramEditorError(error) {
    const node = el("diagramEditorError");
    node.textContent = error.message;
    node.hidden = false;
  }
  function currentDiagramEdit() {
    if (!activeDiagram || activeDiagram.raw !== source.value)
      throw Error(
        "The Markdown has changed. Close these options and reopen the diagram.",
      );
    const form = el("diagramEditorForm");
    const changes = Object.create(null);
    for (const key of DIAGRAM_EDITOR_FIELDS) {
      const value = form.elements.namedItem(key).value.trim();
      if (value !== activeDiagram.initial[key]) changes[key] = value;
    }
    const block = patchDiagramBlock(activeDiagram.ref, changes);
    const data = params(block.trimEnd().split("\n").slice(1, -1).join("\n"));
    const html = diagram({ ...activeDiagram.defaults, ...data }, 0); // Same validation as preview.
    return { block, html };
  }
  function exportableDiagramSvg(svg) {
    const copy = svg.cloneNode(true);
    copy.removeAttribute("tabindex");
    copy.removeAttribute("aria-haspopup");
    copy.setAttribute(
      "aria-label",
      copy
        .getAttribute("aria-label")
        .replace(/^Edit chess diagram: /, "Chess position, "),
    );
    copy.setAttribute("role", "img");
    return copy;
  }
  function bindDiagramEditor() {
    const dialog = el("diagramEditor"),
      form = el("diagramEditorForm");
    const close = () => dialog.close();
    el("diagramEditorClose").onclick = close;
    el("diagramEditorCancel").onclick = close;
    dialog.addEventListener("close", () => {
      activeDiagram = null;
    });
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      try {
        const { block } = currentDiagramEdit();
        const { ref } = activeDiagram;
        close();
        if (block !== ref.block) insertEditorText(block, ref.start, ref.end);
      } catch (error) {
        diagramEditorError(error);
      }
    });
    el("diagramEditorSvg").onclick = () => {
      if (!form.reportValidity()) return;
      try {
        const { html } = currentDiagramEdit();
        const t = document.createElement("template");
        t.innerHTML = html;
        download(
          "chess-diagram-" +
            (Number(activeDiagram.figure.dataset.index) + 1) +
            ".svg",
          new XMLSerializer().serializeToString(t.content.querySelector("svg")),
          "image/svg+xml;charset=utf-8",
        );
        el("diagramEditorError").hidden = true;
      } catch (error) {
        diagramEditorError(error);
      }
    };
    el("diagramEditorRemove").onclick = () => {
      if (!activeDiagram || activeDiagram.raw !== source.value)
        return diagramEditorError(
          Error("The Markdown has changed. Reopen the diagram."),
        );
      if (!window.confirm("Remove this chess diagram from the Markdown?"))
        return;
      const { ref } = activeDiagram;
      close();
      insertEditorText("", ref.start, ref.end);
    };
    preview.addEventListener("keydown", (event) => {
      const figure = event.target.closest("figure[data-diagram-edit]");
      if (
        figure &&
        event.target === figure.querySelector(":scope > svg") &&
        ["Enter", " "].includes(event.key)
      ) {
        event.preventDefault();
        openDiagramEditor(figure);
      }
    });
  }
  // 04. Annotation engine
  // Standard PGN NAG assignments (0–139), section 10 of the PGN specification.
  // Labels are written for compact publication. Selected codes 140–146 are common nonstandard extensions.
  const { NAG_META, NAG_MENU_GROUPS, NAG_MENU_SYMBOLS, annotationLabel } =
    parent.binder;
  const NAG_PATHS = parent.binder.NAG_PATHS;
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
      after:
        code >= 7 && end < text.length && !/[\s)\]}$,.;!?]/.test(text[end]),
    };
  }
  function annotationInsertion(value, position, code) {
    const before = value[position - 1],
      after = value[position];
    const prefix =
      before && !/\s/.test(before) && before !== "(" && before !== "["
        ? " "
        : "";
    const suffix =
      after && !/\s/.test(after) && !/[)\]},.;!?]/.test(after) ? " " : "";
    const token = prefix + "$" + code;
    return { text: token + suffix, cursor: position + token.length };
  }
  function insertAnnotation(code) {
    if (!Number.isInteger(code) || code <= 0 || !Object.hasOwn(NAG_META, code))
      return;
    // The textarea retains its selection after a menu receives focus.
    // Insert at the end of a selection rather than deleting selected text.
    const position = source.selectionEnd;
    const insertion = annotationInsertion(source.value, position, code);
    insertEditorText(insertion.text, position, position);
    source.setSelectionRange(insertion.cursor, insertion.cursor);
    queueRender();
  }
  function initAnnotations() {
    parent.binder.fill(el("annotations"), insertAnnotation);
    window.appendStudyText = (text, kind) => {
      const replace = !source.value.trim() || source.value === sample;
      const start = replace ? 0 : source.value.length;
      if (!replace) {
        // A second settings block would become visible document content.
        text = text.replace(
          /^---\r?\nfigurine: (?:true|false)\r?\ncolumns: [12]\r?\n---(?:\r?\n)+/,
          "",
        );
      }
      const prefix = replace ? "" : "\n\n";
      insertEditorText(prefix + text.trim() + "\n", start, source.value.length);
      if (replace) rememberMarkdownFilename("");
      source.scrollTop = source.scrollHeight;
      render({
        start: start + prefix.length,
        label: kind === "diagram" ? "Diagram" : "Game",
      });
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
    const lines = content
      .replace(/\r\n?/g, "\n")
      .replace(/\n$/, "")
      .split("\n");
    const variations = [];
    let inComment = false;
    // State persists across lines. Emit independent runs so pagination may still
    // split the move block between any pair of lines without broken markup.
    const weight = () =>
      inComment ? "comment" : variations.length ? "variation" : "mainline";
    const rendered = lines
      .map((line) => {
        const tokens = new Map(
          annotationTokens(line).map((token) => [token.start, token]),
        );
        let html = "",
          run = "",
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
          if (run) html += '<span class="move-' + mode + '">' + run + "</span>";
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
          if (
            env?.notes &&
            char === "\\" &&
            line.slice(i + 1, i + 3) === "^["
          ) {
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
            plain += char;
            i++;
            continue;
          }
          if (char === "(" || char === "[") {
            variations.push(char === "(" ? ")" : "]");
            useMode("variation");
            plain += char;
            i++;
            continue;
          }
          if (char === ")" || char === "]") {
            useMode("variation");
            plain += char;
            i++;
            if (variations[variations.length - 1] === char) variations.pop();
            else warnings.push("Unmatched variation delimiter: " + char);
            useMode(weight());
            continue;
          }
          useMode(weight());
          if ((char === "$" || char === "\\") && consumeNag()) continue;
          plain += char;
          i++;
        }
        flushRun();
        return (
          '<div class="chess-move-line' +
          (!line.trim() ? " chess-move-blank" : "") +
          '">' +
          html +
          "</div>\n"
        );
      })
      .join("");
    if (inComment) warnings.push("Unclosed brace comment in moves block.");
    if (variations.length) warnings.push("Unclosed variation in moves block.");
    return rendered;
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
  function initMarkdown() {
    if (typeof window.markdownit !== "function") {
      render();
      preview.textContent =
        "The embedded Markdown-it parser failed to initialize. Reload ChessMarkdown or open a fresh copy.";
      return;
    }
    markdown = window.markdownit({
      html: false,
      linkify: true,
      typographer: true,
    });
    // Preserve escaped dollar codes before Markdown's normal escape processing.
    markdown.inline.ruler.before("escape", "literal_nag", (state, silent) => {
      const match = state.src
        .slice(state.pos, state.posMax)
        .match(/^\\(\$\d+)(?![\w]|[.,]\d)/);
      if (!match) return false;
      if (!silent) {
        const token = state.push("literal_nag", "", 0);
        token.content = match[1];
      }
      state.pos += match[0].length;
      return true;
    });
    markdown.renderer.rules.literal_nag = (tokens, idx) =>
      '<span class="literal-nag">' + esc(tokens[idx].content) + "</span>";
    markdown.inline.ruler.before("escape", "endnote", (state, silent) => {
      if (!state.env?.notes || state.env.inEndnote || state.linkLevel > 0)
        return false;
      const note = readEndnote(state.src.slice(0, state.posMax), state.pos);
      if (!note) return false;
      if (!silent) state.push("endnote", "", 0).content = note.content;
      state.pos = note.end;
      return true;
    });
    markdown.renderer.rules.endnote = (tokens, idx, options, env) =>
      noteReference(tokens[idx].content, env);
    const defaultFence = markdown.renderer.rules.fence;
    const renderFence = (tokens, idx, options, env, self) => {
      const lang = (tokens[idx].info || "").trim().toLowerCase();
      if (lang === "chess") {
        const html = diagramFence(
          tokens,
          idx,
          env?.warnings || [],
          env?.settings?.diagram,
        );
        if (!html.startsWith("<figure")) return html;
        const ref = editableDiagramRef(tokens[idx], env);
        if (!ref) return html;
        const id = env.diagramRefs.push(ref) - 1;
        return html
          .replace("<figure ", '<figure data-diagram-edit="' + id + '" ')
          .replace("<svg ", '<svg tabindex="0" aria-haspopup="dialog" ')
          .replace(
            'role="img" aria-label="Chess position, ',
            'role="button" aria-label="Edit chess diagram: ',
          );
      }
      if (lang === "moves")
        return movesFence(tokens[idx].content, env?.warnings || [], env);
      if (lang === "game") return gameFence(tokens[idx].content);
      if (/^game\s+compact(?:\s+result)?$/.test(lang))
        return compactGameFence(tokens[idx].content, /\bresult$/.test(lang));
      if (lang === "publication-command") {
        const match = tokens[idx].content
          .trimEnd()
          .match(/^(toc|header|footer|pagenumber)(?:[ \t]+(.*))?$/);
        if (match)
          return (
            '<div data-layout-command="' +
            match[1] +
            '" data-value="' +
            esc(match[2] || "") +
            '"></div>'
          );
      }
      if (LAYOUT_COMMANDS.includes(lang))
        return `<div data-layout-command="${lang}"></div>`;
      return defaultFence(tokens, idx, options, env, self);
    };
    // Anchor the actual first imported block, even when pagination moves it
    // to the next column or groups its heading and diagram together.
    markdown.renderer.rules.fence = (tokens, idx, options, env, self) => {
      const html = renderFence(tokens, idx, options, env, self);
      const transfer = env?.transfer;
      if (!transfer || transfer.marked || !tokens[idx].map) return html;
      const offset = env.lineOffsets[env.lineMap[tokens[idx].map[0]]];
      if (!(offset >= transfer.start) || !html.trim()) return html;
      transfer.marked = true;
      return html.replace(/<(figure|div|header)\b/, "<$1 data-transfer-start");
    };
    render();
  }
  function normalize(m, lineMap) {
    let fence = null;
    return m
      .replace(/^\uFEFF/, "")
      .split(/\r\n?|\n/)
      .map((line, lineNumber) => {
        // Map expanded publication commands back to their original source line.
        const track = (value) => {
          if (lineMap) lineMap.push(...value.split("\n").map(() => lineNumber));
          return value;
        };
        const f = line.match(/^ {0,3}(`{3,}|~{3,})(.*)$/);
        if (f) {
          if (!fence) fence = f[1];
          else if (
            f[1][0] === fence[0] &&
            f[1].length >= fence.length &&
            !f[2].trim()
          )
            fence = null;
          return track(line);
        }
        const publication =
          !fence &&
          line.match(
            /^ {0,3}\\(toc|header|footer|pagenumber)(?:[ \t]+(.*))?[ \t]*$/,
          );
        if (publication)
          return track(
            "\n```publication-command\n" +
              publication[1] +
              " " +
              (publication[2] || "") +
              "\n```\n",
          );
        const cmd =
          !fence &&
          line.match(
            /^ {0,3}\\(pagebreak|twocolumn|onecolumn|columnbreak)[ \t]*$/,
          );
        return track(cmd ? "\n```" + cmd[1] + "\n```\n" : line);
      })
      .join("\n");
  }
  function fitPages() {
    const available =
      preview.parentElement.clientWidth - CONFIG.page.outerMargin;
    preview.style.setProperty(
      "--page-scale",
      Math.max(0.1, Math.min(1, available / CONFIG.page.width)),
    );
  }
  // 08. Figurine and inline annotation rendering
  // Recognize complete SAN piece moves and pawn promotions in visible text.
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
    if (!parent || parent.closest(".move-variation,.move-comment"))
      return false;
    return Boolean(
      parent.closest(".move-mainline,strong,b,h1,h2,h3,h4,h5,h6,th"),
    );
  }
  function figurineIsItalic(parent) {
    if (!parent) return false;
    const context = parent.closest(
      ".move-comment,.move-variation,.move-mainline,em,i",
    );
    return Boolean(context && context.matches(".move-comment,em,i"));
  }
  const boldArtworkCache = new Map();
  function boldFigurineArtwork(markup) {
    if (boldArtworkCache.has(markup)) return boldArtworkCache.get(markup);
    const bold = markup.replace(
      /stroke-width:\s*(\d*\.?\d+)(?=\s*;)/g,
      (_, width) =>
        "stroke-width: " +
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
      ? '<g transform="translate(16.875 16.875) skewX(' +
        -CONFIG.notation.italicAngle +
        ') translate(-16.875 -16.875)">' +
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
      if (link && link.textContent.trim() === link.getAttribute("href"))
        continue;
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
  function inlineNagParts(text) {
    const parts = [];
    let last = 0,
      changed = false;
    for (const token of annotationTokens(text)) {
      const { start, end, code, escaped, raw } = token;
      if (!escaped && !Object.hasOwn(NAG_META, code)) continue;
      let before = text.slice(last, start);
      if (escaped) {
        parts.push(before, raw.slice(1));
      } else {
        const spacing = annotationSpacing(text, start, end, code);
        if (spacing.trim) before = before.replace(/[ \t]+$/, "");
        if (spacing.before) before += " ";
        parts.push(before, { code });
        if (spacing.after) parts.push(" ");
      }
      last = end;
      changed = true;
    }
    if (!changed) return null;
    parts.push(text.slice(last));
    return parts;
  }
  function applyInlineAnnotations(root) {
    const nodes = visibleTextNodes(
      root,
      ",.chess-move-line,.nag,.literal-nag,.game-header",
    ).filter((n) => n.nodeValue.includes("$"));
    for (const n of nodes) {
      const parts = inlineNagParts(n.nodeValue);
      if (!parts) continue;
      const frag = document.createDocumentFragment();
      const bold = figurineIsBold(n.parentElement),
        italic = figurineIsItalic(n.parentElement);
      for (const part of parts) {
        if (typeof part === "string") {
          frag.append(document.createTextNode(part));
          continue;
        }
        if (part.code === 0) continue;
        const template = document.createElement("template");
        template.innerHTML = nagSymbol(part.code);
        const glyph = template.content.firstElementChild;
        glyph.dataset.nagCode = String(part.code);
        if (bold) glyph.classList.add("nag-bold");
        if (italic) glyph.classList.add("nag-italic");
        frag.append(glyph);
      }
      n.replaceWith(frag);
    }
  }
  // 09. Publication layout
  // Adjacent compact headers and diagrams are measured and paginated together.
  function assignDiagramNumbers(root, enabled) {
    let number = 0;
    Array.from(root.querySelectorAll("figure.diagram")).forEach(
      (figure, index) => {
        figure.dataset.index = String(index);
        if (!enabled || figure.dataset.numbered === "false") return;
        const existing = figure.querySelector("figcaption");
        const caption = existing || document.createElement("figcaption");
        const label = document.createElement("span");
        label.className = "diagram-number";
        label.textContent = "Diagram " + ++number;
        if (caption.textContent.trim()) label.textContent += " — ";
        caption.prepend(label);
        if (!existing) figure.querySelector(".diagram-toolbar").before(caption);
      },
    );
  }
  function groupCompactGameDiagrams(root) {
    for (const header of Array.from(root.children)) {
      if (!header.classList.contains("game-compact")) continue;
      const diagram = header.nextElementSibling;
      if (!diagram || !diagram.classList.contains("diagram")) continue;
      const group = document.createElement("div");
      group.className = "game-diagram-group";
      group.style.width =
        diagram.style.width || CONFIG.diagram.defaultSize + "px";
      header.before(group);
      group.append(header, diagram);
    }
  }
  const imageSizes = new Map();
  function imageKey(img) {
    try {
      return new URL(img.getAttribute("src"), document.baseURI).href;
    } catch {
      return img.getAttribute("src");
    }
  }
  function prepareImages(root) {
    for (const img of root.querySelectorAll("img")) {
      const dimensions = imageSizes.get(imageKey(img));
      if (
        dimensions &&
        !img.hasAttribute("width") &&
        !img.hasAttribute("height")
      ) {
        img.setAttribute("width", dimensions.width);
        img.setAttribute("height", dimensions.height);
      }
    }
  }
  function appendEndnotes(template, notes) {
    if (!notes.length) return;
    const root = template.content;
    const command = document.createElement("div");
    command.dataset.layoutCommand = "endnotes";
    root.append(command);
    const heading = document.createElement("h1");
    heading.textContent = "Endnotes";
    heading.dataset.generated = "true";
    root.append(heading);
    notes.forEach((note, i) => {
      const n = i + 1,
        item = document.createElement("div");
      item.className = "endnote-item";
      item.id = "endnote-" + n;
      const number = document.createElement("span");
      number.textContent = n + ".";
      const body = document.createElement("div");
      body.innerHTML = markdown.renderInline(note, { inEndnote: true });
      const back = document.createElement("a");
      back.className = "endnote-back";
      back.href = "#note-ref-" + n;
      back.textContent = "↩︎";
      back.setAttribute("aria-label", "Return to endnote " + n + " reference");
      body.append(back);
      item.append(number, body);
      root.append(item);
    });
  }
  function insertContents(root, warnings) {
    const commands = Array.from(root.children).filter(
      (n) => n.dataset.layoutCommand === "toc",
    );
    if (!commands.length) return;
    const command = commands[0],
      raw = command.dataset.value.trim();
    const depth = /^[123]$/.test(raw) ? Number(raw) : 2;
    if (raw && !/^[123]$/.test(raw))
      warnings.push("TOC depth must be 1, 2 or 3; using 2.");
    if (commands.length > 1)
      warnings.push("Only the first TOC directive is used.");
    commands.slice(1).forEach((n) => n.remove());
    const entries = [];
    for (
      let node = command.nextElementSibling;
      node;
      node = node.nextElementSibling
    ) {
      if (!/^H[1-3]$/.test(node.tagName) || Number(node.tagName[1]) > depth)
        continue;
      const label = node.cloneNode(true);
      label.querySelectorAll(".endnote-ref").forEach((n) => n.remove());
      node.id = "chess-heading-" + (entries.length + 1);
      entries.push({
        id: node.id,
        level: Number(node.tagName[1]),
        label: label.textContent,
      });
    }
    const heading = document.createElement("h1");
    heading.textContent = "Contents";
    heading.dataset.generated = "true";
    command.before(heading);
    for (const entry of entries) {
      const row = document.createElement("div");
      row.className = "toc-entry toc-level-" + entry.level;
      const link = document.createElement("a");
      link.href = "#" + entry.id;
      link.textContent = entry.label;
      const page = document.createElement("span");
      page.className = "toc-page";
      page.dataset.target = entry.id;
      page.textContent = "—";
      row.append(link, page);
      command.before(row);
    }
    command.remove();
  }
  function headingText(node) {
    if (node.dataset.runningTitle !== undefined)
      return node.dataset.runningTitle;
    const copy = node.cloneNode(true);
    copy.querySelectorAll(".endnote-ref").forEach((n) => n.remove());
    copy
      .querySelectorAll("svg.fan-piece")
      .forEach((n) =>
        n.replaceWith(
          document.createTextNode(
            n.dataset.piece || n.getAttribute("aria-label") || "",
          ),
        ),
      );
    // Convert rendered annotations into their plain-text equivalents for running matter.
    for (const nag of copy.querySelectorAll(".nag[data-nag-code]")) {
      const meta = NAG_META[Number(nag.dataset.nagCode)];
      if (!meta) continue;
      const symbol = NAG_MENU_SYMBOLS[meta.symbol] || meta.symbol;
      nag.replaceWith(
        document.createTextNode(
          symbol
            ? symbol + (meta.side ? " " + meta.side : "")
            : "(" + meta.label + ")",
        ),
      );
    }
    return copy.textContent.trim();
  }
  // Apply running matter and fill TOC labels after body placement.
  function finalizePages(pageInfo, settings) {
    let chapter = "",
      section = "";
    const resolve = (text, info) =>
      info.number === null && text.includes("{page}")
        ? ""
        : text.replace(
            /\{(page|pages|chapter|section|title|author)\}/g,
            (_, key) =>
              ({
                page: info.number ?? "",
                pages: pageInfo.size,
                chapter,
                section,
                title: settings.title || "",
                author: settings.author || "",
              })[key],
          );
    for (const [page, info] of pageInfo) {
      const headings = Array.from(
        page.querySelectorAll(".page-column > h1,.page-column > h2"),
      ).filter((h) => !h.dataset.generated);
      const firstH1 = headings.find((h) => h.tagName === "H1");
      if (firstH1) {
        chapter = headingText(firstH1);
        section = "";
      }
      const firstH2 = headings.find(
        (h) =>
          h.tagName === "H2" &&
          (!firstH1 ||
            h.compareDocumentPosition(firstH1) &
              Node.DOCUMENT_POSITION_PRECEDING),
      );
      if (firstH2) section = headingText(firstH2);
      for (const type of ["header", "footer"]) {
        const values = info[type];
        if (!values) continue;
        const band = document.createElement("div");
        band.className = "running-" + type;
        for (const key of RUNNING_FIELDS) {
          const cell = document.createElement("span");
          cell.textContent = resolve(values[key] || "", info);
          band.append(cell);
        }
        if (band.textContent.trim()) page.append(band);
      }
      for (const h of headings) {
        if (h.tagName === "H1") {
          chapter = headingText(h);
          section = "";
        } else section = headingText(h);
      }
      page.dataset.pageNumber = info.number ?? "";
    }
    // TOC number cells reserve fixed width so filling page numbers cannot reflow entries.
    for (const cell of preview.querySelectorAll(".toc-page")) {
      const target = preview.querySelector("#" + cell.dataset.target);
      cell.textContent = target?.closest(".sheet")?.dataset.pageNumber || "—";
    }
  }
  function paginate(
    html,
    settings = { diagram: {}, columns: 1 },
    notes = [],
    warnings = [],
  ) {
    const template = document.createElement("template");
    template.innerHTML = html;
    appendEndnotes(template, notes);
    insertContents(template.content, warnings);
    prepareImages(template.content);
    for (const link of template.content.querySelectorAll("a[href]")) {
      if (/^https?:\/\//i.test(link.getAttribute("href"))) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
    }
    assignDiagramNumbers(template.content, el("numberDiagrams").checked);
    groupCompactGameDiagrams(template.content);
    // Apply figurines first, keeping the original complete move text available.
    if (settings.figurine ?? el("figurineNotation").checked)
      applyFigurineNotation(template.content);
    applyInlineAnnotations(template.content);
    for (const h of template.content.querySelectorAll("h1,h2"))
      h.dataset.runningTitle = headingText(h);
    const previousScroll = preview.parentElement.scrollTop;
    preview.replaceChildren();
    preview.style.setProperty("--page-scale", "1");
    let sheet,
      content,
      columns = [],
      active = 0,
      oversized = 0,
      mode = settings.columns || 1;
    let header = settings.header,
      footer = settings.footer ?? DEFAULT_FOOTER;
    let nextNumber =
      settings.pageNumber === undefined ? 1 : settings.pageNumber;
    const pageInfo = new Map();
    function newPage() {
      sheet = document.createElement("article");
      sheet.className = "sheet";
      content = document.createElement("div");
      content.className = "page-content" + (mode === 2 ? " two-column" : "");
      columns = Array.from({ length: mode }, () => {
        const c = document.createElement("div");
        c.className = "page-column";
        content.append(c);
        return c;
      });
      active = 0;
      pageInfo.set(sheet, { header, footer, number: nextNumber });
      if (nextNumber !== null) nextNumber++;
      sheet.append(content);
      preview.append(sheet);
    }
    function empty() {
      return columns.every((c) => !c.childElementCount);
    }
    function discardEmptyPage() {
      if (!empty()) return;
      nextNumber = pageInfo.get(sheet).number;
      pageInfo.delete(sheet);
      sheet.remove();
    }
    function advance() {
      if (active + 1 < mode) active++;
      else newPage();
    }
    function exceeds(c) {
      return c.scrollHeight > c.clientHeight + CONFIG.page.overflowTolerance;
    }
    newPage();
    for (const node of Array.from(template.content.children)) {
      const cmd = node.dataset.layoutCommand;
      if (PUBLICATION_COMMANDS.includes(cmd)) {
        try {
          const info = pageInfo.get(sheet);
          if (cmd === "pagenumber") {
            nextNumber = pageNumberValue(node.dataset.value);
            if (empty()) {
              info.number = nextNumber;
              if (nextNumber !== null) nextNumber++;
            }
          } else {
            const value = runningParts(node.dataset.value);
            if (cmd === "header") header = value;
            else footer = value;
            if (empty()) info[cmd] = value;
          }
        } catch (error) {
          warnings.push(error.message);
        }
        continue;
      }
      if (cmd === "endnotes") {
        mode = 1;
        discardEmptyPage();
        newPage();
        continue;
      }
      if (cmd === "pagebreak") {
        newPage();
        continue;
      }
      if (cmd === "columnbreak") {
        advance();
        continue;
      }
      if (cmd === "twocolumn" || cmd === "onecolumn") {
        mode = cmd === "twocolumn" ? 2 : 1;
        discardEmptyPage();
        newPage();
        continue;
      }
      let c = columns[active],
        hadContent = c.childElementCount > 0;
      c.append(node);
      if (exceeds(c) && hadContent) {
        node.remove();
        // Keep trailing headings with the next block when both fit.
        // Never empty an existing column or override an explicit layout break.
        const previousColumn = c;
        const headings = [];
        for (
          let tail = c.lastElementChild;
          tail && /^H[1-6]$/.test(tail.tagName);
          tail = tail.previousElementSibling
        ) {
          headings.unshift(tail);
        }
        if (headings.length === c.childElementCount) headings.length = 0;
        advance();
        c = columns[active];
        c.append(...headings, node);
        if (headings.length && exceeds(c)) previousColumn.append(...headings);
      }
      if (exceeds(c)) {
        sheet.classList.add("overflowing");
        oversized++;
        newPage();
      }
    }
    if (pageInfo.size > 1) discardEmptyPage();
    finalizePages(pageInfo, settings);
    fitPages();
    preview.parentElement.scrollTop = previousScroll;
    return {
      count: pageInfo.size,
      oversized,
      diagrams: preview.querySelectorAll(".diagram").length,
    };
  }
  function render(transfer = null) {
    clearTimeout(renderTimer);
    renderTimer = undefined;
    const raw = source.value;
    const saved = saveDraft();
    if (!markdown) {
      status.textContent =
        draftStatus(saved, "Draft saved") +
        " · Markdown parser could not load. Reload when connected.";
      return;
    }
    const warnings = [];
    try {
      const { body, settings } = publicationSettings(raw, warnings);
      const notes = [],
        lineMap = [],
        diagramRefs = [];
      const bodyLines = body.split("\n");
      let offset = raw.length - body.length;
      const lineOffsets = bodyLines.map((line) => {
        const start = offset;
        offset += line.length + 1;
        return start;
      });
      const normalized = normalize(body, lineMap);
      const pages = paginate(
        markdown.render(normalized, {
          warnings,
          settings,
          notes,
          diagramRefs,
          lineMap,
          lineOffsets,
          transfer,
          bodyLines,
          raw,
        }),
        settings,
        notes,
        warnings,
      );
      renderedDiagrams = { raw, refs: diagramRefs, defaults: settings.diagram };
      const messages = [
        draftStatus(saved),
        pages.count + " page(s)",
        pages.diagrams + " chess diagram(s)",
      ];
      if (pages.oversized)
        warnings.push(
          pages.oversized + " oversized block(s); split them before printing.",
        );
      const diagramErrors = preview.querySelectorAll(".diagram-error").length;
      if (diagramErrors)
        warnings.push(diagramErrors + " invalid diagram or game header(s).");
      messages.push(
        warnings.length
          ? "Warning: " +
              warnings[0] +
              (warnings.length > 1
                ? " (+" + (warnings.length - 1) + " more)"
                : "")
          : "Print-ready SVG",
      );
      if (transfer) {
        const target = preview.querySelector("[data-transfer-start]");
        if (target) {
          target.removeAttribute("data-transfer-start");
          const sheet = target.closest(".sheet");
          const area = preview.parentElement;
          const inset = area.querySelector(".panel-heading").offsetHeight + 12;
          area.scrollTop +=
            target.getBoundingClientRect().top -
            area.getBoundingClientRect().top -
            inset;
          messages.unshift(
            transfer.label +
              " inserted on page " +
              (sheet.dataset.pageNumber ||
                Array.from(preview.querySelectorAll(".sheet")).indexOf(sheet) +
                  1),
          );
        } else {
          messages.unshift(
            transfer.label +
              " added to source. Check the Markdown near the insertion.",
          );
        }
      }
      status.textContent = messages.join(" · ");
      status.title = warnings.join("\n");
    } catch (error) {
      status.textContent =
        draftStatus(saved, "Draft saved") +
        " · Rendering error: " +
        error.message;
      status.title = error.message;
    }
  }
  function queueRender() {
    clearTimeout(renderTimer);
    renderTimer = setTimeout(render, CONFIG.timing.renderDelay);
  }
  function flushPendingRender() {
    if (renderTimer !== undefined) render();
  }
  let printSvgHidden = false;
  function preparePrint() {
    if (preview.classList.contains("show-svg-buttons")) {
      printSvgHidden = true;
      preview.classList.remove("show-svg-buttons");
      render();
    } else flushPendingRender();
  }
  function restorePrint() {
    if (!printSvgHidden) return;
    printSvgHidden = false;
    preview.classList.toggle("show-svg-buttons", el("showSvg").checked);
    render();
  }
  function onImageLoad(event) {
    const img = event.target;
    if (img.tagName !== "IMG" || !img.naturalWidth || !img.naturalHeight)
      return;
    const key = imageKey(img);
    const previous = imageSizes.get(key);
    if (
      previous &&
      previous.width === img.naturalWidth &&
      previous.height === img.naturalHeight
    )
      return;
    imageSizes.set(key, { width: img.naturalWidth, height: img.naturalHeight });

    queueRender();
  }
  // 10. Storage, file handling and editor controls
  function download(filename, content, type) {
    const blob = new Blob([content], { type }),
      url = URL.createObjectURL(blob),
      a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), CONFIG.timing.downloadCleanup);
  }
  // Saving asks for a filename independently of the browser's download settings.
  let markdownFilename = readStored(CONFIG.storage.filename, "");
  let lastFileSource = null;
  let loadRequest = 0;
  function confirmReplace() {
    return (
      source.value === lastFileSource ||
      source.value === sample ||
      window.confirm(
        "Replace the current document? Save your Markdown first if you want to keep your changes.",
      )
    );
  }
  function replaceDocument(text, filename) {
    source.value = text;
    fallbackUndo.length = fallbackRedo.length = 0;
    lastFileSource = source.value;
    rememberMarkdownFilename(filename);
    imageSizes.clear();
    render();
  }
  function normalizeMarkdownFilename(value) {
    let name = String(value || "")
      .trim()
      .replace(/[<>:"/\\|?*\u0000-\u001f\u007f]/g, "-")
      .replace(/[. ]+$/g, "");
    if (!name) return "";
    if (!/\.md$/i.test(name)) name += ".md";
    if (/^(?:CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])(?:\.|$)/i.test(name))
      name = "_" + name;
    return name;
  }
  function rememberMarkdownFilename(name) {
    markdownFilename = name;
    writeStored(CONFIG.storage.filename, name);
  }
  function suggestedMarkdownFilename() {
    if (markdownFilename) return markdownFilename;
    const heading = source.value.match(/^#\s+(.+?)\s*#*\s*$/m);
    const title = heading ? heading[1].replace(/[*_`]/g, "") : "chessmarkdown";
    return normalizeMarkdownFilename(title) || "chessmarkdown.md";
  }
  function saveMarkdown() {
    const requested = window.prompt(
      "Save Markdown as:",
      suggestedMarkdownFilename(),
    );
    if (requested === null || !requested.trim()) return;
    const filename = normalizeMarkdownFilename(requested);
    if (!filename) {
      window.alert("Please enter a valid filename.");
      return;
    }
    download(filename, source.value, "text/markdown;charset=utf-8");
    rememberMarkdownFilename(filename);
    lastFileSource = source.value;
  }
  function diagramTemplate() {
    return "\n\n```chess\nfen: " + START_FEN + "\ncaption: New diagram\n```\n";
  }
  // Native textarea edits preserve undo on browsers that support insertText.
  // A bounded, exact-state fallback protects programmatic edits if they do not.
  const fallbackUndo = [],
    fallbackRedo = [];
  function insertEditorText(
    text,
    start = source.selectionStart,
    end = source.selectionEnd,
  ) {
    const before = source.value;
    const expected = before.slice(0, start) + text + before.slice(end);
    const originalSelection = [source.selectionStart, source.selectionEnd];
    source.focus({ preventScroll: true });
    source.setSelectionRange(start, end);
    let native = false;
    try {
      document.execCommand("insertText", false, text);
      native = source.value === expected;
    } catch {
      native = source.value === expected;
    }
    if (!native) {
      if (source.value !== before) source.value = before;
      source.setRangeText(text, start, end, "end");
      fallbackUndo.push({
        before,
        after: expected,
        originalSelection,
        cursor: start + text.length,
      });
      if (fallbackUndo.length > 20) fallbackUndo.shift();
    }
    fallbackRedo.length = 0;
    queueRender();
  }
  function insertAtCursor(text) {
    const at = source.selectionEnd;
    insertEditorText(text, at, at);
  }
  function handleFallbackHistory(event) {
    if (!(event.ctrlKey || event.metaKey) || event.altKey) return;
    const key = event.key.toLowerCase();
    const redo = key === "y" || (key === "z" && event.shiftKey);
    if (key !== "z" && !redo) return;
    const from = redo ? fallbackRedo : fallbackUndo;
    const to = redo ? fallbackUndo : fallbackRedo;
    const edit = from[from.length - 1];
    if (!edit || source.value !== (redo ? edit.before : edit.after)) return;
    event.preventDefault();
    from.pop();
    to.push(edit);
    source.value = redo ? edit.after : edit.before;
    source.setSelectionRange(
      ...(redo ? [edit.cursor, edit.cursor] : edit.originalSelection),
    );
    queueRender();
  }
  function bindMenus() {
    const menus = [...document.querySelectorAll(".ui-menu")];
    const closeMenus = (except) =>
      menus.forEach((menu) => {
        if (menu !== except) menu.open = false;
      });
    function position(menu) {
      const panel = menu.querySelector(".menu-panel");
      panel.style.setProperty("--menu-offset", "0px");
      const rect = panel.getBoundingClientRect();
      panel.style.setProperty(
        "--menu-offset",
        Math.min(0, window.innerWidth - 12 - rect.right) + "px",
      );
      panel.style.setProperty(
        "--menu-height",
        Math.max(100, window.innerHeight - rect.top - 12) + "px",
      );
    }
    for (const menu of menus) {
      const trigger = menu.querySelector("summary");
      const controls = () => [
        ...menu.querySelectorAll(".menu-panel button, .menu-option input"),
      ];
      trigger.addEventListener("click", (event) => {
        event.preventDefault();
        const open = !menu.open;
        closeMenus();
        menu.open = open;
        if (open) position(menu);
      });
      menu.addEventListener("keydown", (event) => {
        if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key))
          return;
        event.preventDefault();
        if (!menu.open) {
          closeMenus();
          menu.open = true;
          position(menu);
        }
        const items = controls(),
          index = items.indexOf(document.activeElement);
        const next =
          event.key === "Home"
            ? 0
            : event.key === "End"
              ? items.length - 1
              : event.key === "ArrowDown"
                ? (index + 1) % items.length
                : index < 0
                  ? items.length - 1
                  : (index - 1 + items.length) % items.length;
        items[next]?.focus();
      });
      menu.addEventListener("click", (event) => {
        const button = event.target.closest(".menu-panel button");
        if (!button) return;
        menu.open = false;
        if (
          document.activeElement === button ||
          document.activeElement === document.body
        )
          trigger.focus();
      });
    }
    document.addEventListener("click", (event) => {
      if (!event.target.closest(".ui-menu")) closeMenus();
    });
    document.addEventListener("focusin", (event) => {
      closeMenus(event.target.closest(".ui-menu"));
    });
    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape" || el("help").classList.contains("open"))
        return;
      const open = menus.find((menu) => menu.open);
      if (open) {
        event.preventDefault();
        closeMenus();
        open.querySelector("summary").focus();
      }
    });
    window.addEventListener("resize", () =>
      menus.filter((menu) => menu.open).forEach(position),
    );
  }
  function endnoteInsertion(value, start, end) {
    const selected = value.slice(start, end);
    const wrapped = "^[" + selected + "]";
    const parsed = /[\r\n]/.test(selected) ? null : readEndnote(wrapped, 0);
    if (parsed?.end === wrapped.length)
      return { text: wrapped, start, end, selectPlaceholder: false };
    return { text: "^[Note text]", start: end, end, selectPlaceholder: true };
  }
  function insertGlobalSettings() {
    // Front matter is unique and must begin the source. Never overwrite an existing block.
    if (
      /^\uFEFF?---[ \t]*\r?\n(?:[ \t]*#.*\r?\n|[ \t]*\r?\n)*(?:[a-z][a-z-]*:|---[ \t]*(?:\r?\n|$))/.test(
        source.value,
      )
    ) {
      source.focus();
      source.setSelectionRange(0, 0);
      source.scrollTop = 0;
      return;
    }
    const settings =
      '---\ntitle: My Chess Document\ndiagram:\n  arrow-color: "#159a82"\n  highlight-color: "#e7c74a"\n  circle-color: "#c0392b"\n---\n\n';
    insertEditorText(settings, 0, 0);
    source.setSelectionRange(
      settings.indexOf("My Chess Document"),
      settings.indexOf("My Chess Document") + "My Chess Document".length,
    );
    source.scrollTop = 0;
  }
  function openHelp(section) {
    el("help").classList.add("open");
    document.querySelector(".topbar").inert = true;
    document.querySelector(".workspace").inert = true;
    el("closeHelp").focus({ preventScroll: true });
    el(section).scrollIntoView({ block: "start" });
  }
  function closeHelp() {
    el("help").classList.remove("open");
    document.querySelector(".topbar").inert = false;
    document.querySelector(".workspace").inert = false;
    el("helpButton").closest(".ui-menu").querySelector("summary").focus();
  }
  function bindControls() {
    bindMenus();
    bindDiagramEditor();
    source.addEventListener("input", queueRender);
    window.addEventListener("pagehide", saveDraft);
    window.addEventListener("beforeunload", (event) => {
      if (
        !saveDraft() &&
        source.value !== lastFileSource &&
        source.value !== sample
      ) {
        event.preventDefault();
        event.returnValue = "";
      }
    });
    window.addEventListener("storage", (event) => {
      if (event.key === CONFIG.storage.draft || event.key === null)
        queueRender();
    });
    preview.addEventListener("load", onImageLoad, true);
    source.addEventListener("keydown", (e) => {
      handleFallbackHistory(e);
      if (e.defaultPrevented) return;
      if (
        e.key === "Tab" &&
        !e.shiftKey &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey
      ) {
        e.preventDefault();
        const start = source.selectionStart,
          end = source.selectionEnd;
        insertEditorText("  ", start, end);
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && el("help").classList.contains("open")) {
        closeHelp();
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        if (!e.repeat) saveMarkdown();
      }
    });
    el("insert").onclick = () => {
      insertAtCursor(diagramTemplate());
    };
    el("insertGame").onclick = () => {
      const selected = source.value.slice(
        source.selectionStart,
        source.selectionEnd,
      );
      const header =
        selected.trim() ||
        '[Event ""]\n[Site ""]\n[Date "????.??.??"]\n[Round "?"]\n[White ""]\n[Black ""]\n[Result "*"]\n[WhiteElo ""]\n[BlackElo ""]\n[ECO ""]\n[Opening ""]\n[Variation ""]\n[TimeControl ""]';
      const block = "\n\n```game\n" + header + "\n```\n\n";
      insertEditorText(block);
    };
    el("insertCompactGame").onclick = () => {
      const selected = source.value.slice(
        source.selectionStart,
        source.selectionEnd,
      );
      const header =
        selected.trim() ||
        '[White ""]\n[Black ""]\n[Site ""]\n[Date "????.??.??"]';
      const block = "\n\n```game compact\n" + header + "\n```\n\n";
      insertEditorText(block);
    };
    el("insertMoves").onclick = () => {
      const selected = source.value.slice(
        source.selectionStart,
        source.selectionEnd,
      );
      const moves = selected || "1. d4 Nf6\n2. Bf4 d5\n3. e3 e6";
      const block =
        "\n\n```moves\n" + moves.replace(/\r?\n$/, "") + "\n```\n\n";
      insertEditorText(block);
    };
    el("insertPage").onclick = () => {
      insertAtCursor("\n\n\\pagebreak\n\n");
    };
    for (const [id, cmd] of [
      ["twoColumn", "twocolumn"],
      ["columnBreak", "columnbreak"],
      ["oneColumn", "onecolumn"],
      ["insertToc", "toc 2"],
      ["insertHeader", "header {title} | | {chapter}"],
      ["insertFooter", "footer | {page} of {pages} |"],
      ["insertPageNumber", "pagenumber 1"],
    ]) {
      el(id).onclick = () => {
        insertAtCursor("\n\n\\" + cmd + "\n\n");
      };
    }
    if (typeof ResizeObserver !== "undefined")
      new ResizeObserver(() => requestAnimationFrame(fitPages)).observe(
        preview.parentElement,
      );
    el("insertSettings").onclick = insertGlobalSettings;
    el("insertEndnote").onclick = () => {
      const edit = endnoteInsertion(
        source.value,
        source.selectionStart,
        source.selectionEnd,
      );
      insertEditorText(edit.text, edit.start, edit.end);
      if (edit.selectPlaceholder)
        source.setSelectionRange(
          edit.start + 2,
          edit.start + edit.text.length - 1,
        );
    };
    el("openFile").onclick = () => el("load").click();
    el("save").onclick = saveMarkdown;
    el("print").onclick = () => {
      flushPendingRender();
      window.print();
    };
    window.addEventListener("beforeprint", preparePrint);
    window.addEventListener("afterprint", restorePrint);
    el("load").onchange = async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      // Clear immediately so selecting the same file again works after cancellation.
      e.target.value = "";
      const request = ++loadRequest;
      try {
        const text = await file.text();
        if (request !== loadRequest || !confirmReplace()) return;
        replaceDocument(
          text,
          normalizeMarkdownFilename(file.name.replace(/\.txt$/i, "")),
        );
      } catch (error) {
        if (request === loadRequest)
          status.textContent = "Could not open file: " + error.message;
      }
    };
    preview.addEventListener("click", (e) => {
      const btn = e.target.closest("button.export-svg");
      if (!btn) {
        const figure = e.target.closest("figure[data-diagram-edit]");
        if (
          figure &&
          e.target.closest("svg") === figure.querySelector(":scope > svg")
        )
          openDiagramEditor(figure);
        return;
      }
      const fig = btn.closest(".diagram"),
        svg = fig?.querySelector("svg");
      if (!svg) return;
      download(
        "chess-diagram-" + (Number(fig.dataset.index) + 1) + ".svg",
        new XMLSerializer().serializeToString(exportableDiagramSvg(svg)),
        "image/svg+xml;charset=utf-8",
      );
    });
    el("loadGuide").onclick = () => {
      if (!confirmReplace()) return;
      ++loadRequest;
      replaceDocument(sample, "");
    };
    el("helpButton").onclick = () => openHelp("help-title");
    el("shortcutHelp").onclick = () => openHelp("help-shortcuts");
    el("aboutHelp").onclick = () => openHelp("help-about");
    el("closeHelp").onclick = closeHelp;
    el("help").addEventListener("click", (e) => {
      if (e.target === el("help")) closeHelp();
    });
  }
  function initialize() {
    source.value = readStored(CONFIG.storage.draft, sample);
    const showSvg = el("showSvg");
    showSvg.checked = readStored(CONFIG.storage.showSvg) === "true";
    const applySvgPreference = () =>
      preview.classList.toggle("show-svg-buttons", showSvg.checked);
    applySvgPreference();
    showSvg.addEventListener("change", () => {
      applySvgPreference();
      writeStored(CONFIG.storage.showSvg, String(showSvg.checked));
      render();
    });
    const figurineNotation = el("figurineNotation");
    figurineNotation.checked = readStored(CONFIG.storage.figurine) !== "false";
    figurineNotation.addEventListener("change", () => {
      writeStored(CONFIG.storage.figurine, String(figurineNotation.checked));
      render();
    });
    const numberDiagrams = el("numberDiagrams");
    numberDiagrams.checked =
      readStored(CONFIG.storage.numberDiagrams) !== "false";
    numberDiagrams.addEventListener("change", () => {
      writeStored(
        CONFIG.storage.numberDiagrams,
        String(numberDiagrams.checked),
      );
      render();
    });
    bindControls();
    initAnnotations();
    initMarkdown();
  }
  // Self-tests are available via the browser console: ChessMarkdown.runTests().
  function runTests() {
    const results = [];
    const test = (name, fn) => {
      try {
        if (!fn()) throw new Error("Assertion failed");
        results.push({ name, passed: true });
      } catch (error) {
        results.push({ name, passed: false, error: error.message });
      }
    };
    const fen = START_FEN;
    test("FEN starting position", () =>
      parseFen(fen).flat().filter(Boolean).length === 32);
    test("Reject malformed FEN", () => {
      try {
        parseFen("8/8/8/8/8/8/8/8 w - - 0 1");
        return false;
      } catch {
        return true;
      }
    });
    test("Square coordinates", () =>
      JSON.stringify(parseSquare("a1")) === "[0,7]");
    test("SVG diagram with annotations", () => {
      const html = diagram(
        { fen, orientation: "black", arrows: "e2e4", highlight: "d4" },
        0,
      );
      return (
        html.includes("<svg") &&
        html.includes(CONFIG.diagram.arrow) &&
        html.includes(CONFIG.diagram.highlight)
      );
    });
    test("Optional coordinate labels", () => {
      const t = document.createElement("template");
      t.innerHTML = diagram({ fen, coordinates: "false" }, 0);
      return (
        t.content.querySelectorAll(".board-coordinates text").length === 0 &&
        t.content.querySelector("svg").getAttribute("viewBox") ===
          "34 34 644 644"
      );
    });
    test("Colored arrows, highlights and circles", () => {
      const t = document.createElement("template");
      t.innerHTML = diagram(
        {
          fen,
          orientation: "black",
          arrows: "e2e4:#cc1100,g1f3",
          "arrow-color": "#225588",
          highlight: "d4:#ffaa00",
          circles: "g1:#3344cc,e2:red",
        },
        0,
      );
      const circle = t.content.querySelector(".board-circle");
      return (
        t.content.querySelectorAll(".board-circle").length === 2 &&
        circle.getAttribute("cx") === "156" &&
        circle.getAttribute("cy") === "76" &&
        circle.getAttribute("stroke") === "#3344cc" &&
        t.content.querySelector(".board-highlight").getAttribute("fill") ===
          "#ffaa00" &&
        !!t.content.querySelector('path[stroke="#cc1100"]') &&
        !!t.content.querySelector('path[stroke="#225588"]')
      );
    });
    test("Reject unsafe color", () => {
      try {
        diagram({ fen, arrows: "e2e4:url(javascript:bad)" }, 0);
        return false;
      } catch {
        return true;
      }
    });
    test("Optional automatic diagram numbering", () => {
      const t = document.createElement("template");
      t.innerHTML =
        diagram({ fen, caption: "First" }, 0) +
        diagram({ fen, number: "false" }, 1) +
        diagram({ fen }, 2);
      assignDiagramNumbers(t.content, true);
      return (
        Array.from(t.content.querySelectorAll("figcaption"))
          .map((x) => x.textContent)
          .join("|") === "Diagram 1 — First|Diagram 2"
      );
    });
    test("PGN tag extraction", () =>
      parseGameTags('[White "Player A"]\n[Black "Player B"]').white ===
      "Player A");
    test("NAG menu completeness", () =>
      NAG_MENU_GROUPS.flatMap((g) => g[1]).every((code) =>
        Object.hasOwn(NAG_META, code),
      ));
    test("Annotation token protection", () =>
      annotationTokens("https://example.com/$1 costs $1.50 and Nf3 $1")
        .length === 1);
    test("NAG in mainline and notes", () => {
      const html = movesFence("1. Nf3 $1 (1. d4 $16) {Nc6 $1}");
      return (
        html.includes("move-mainline") &&
        html.includes("move-variation") &&
        html.includes("move-comment") &&
        !html.includes("$1")
      );
    });
    test("Unclosed variation warning", () => {
      const warnings = [];
      movesFence("1. Nf3 (1. d4", warnings);
      return warnings.length === 1;
    });
    test("Figurine and NAG interaction", () => {
      const t = document.createElement("template");
      t.innerHTML =
        "<p>Nf3 $1 <strong>Bf4 $16</strong> <em>Nc6 $1</em> <code>Nf3 $1</code></p>";
      applyFigurineNotation(t.content);
      applyInlineAnnotations(t.content);
      return (
        t.content.querySelectorAll(".fan-piece").length === 3 &&
        t.content.querySelectorAll(".nag").length === 3 &&
        t.content.querySelector("code").textContent === "Nf3 $1"
      );
    });
    test("Markdown parser loaded", () =>
      typeof window.markdownit === "function" &&
      markdown.render("**test**").includes("<strong>test</strong>"));
    test("Page directive normalization", () =>
      normalize("\\pagebreak").includes("pagebreak"));
    test("Document-level settings and diagram overrides", () => {
      const warnings = [];
      const { body, settings } = publicationSettings(
        "---\ntitle: Sample\ncolumns: 2\ndiagram:\n  arrow-color: blue\n  coordinates: false\n---\nBody",
        warnings,
      );
      const html = diagram(
        { ...settings.diagram, fen, arrows: "e2e4:red,g1f3" },
        0,
      );
      return (
        body === "Body" &&
        settings.columns === 2 &&
        !warnings.length &&
        html.includes('stroke="red"') &&
        html.includes('stroke="blue"') &&
        !html.includes("<text x=")
      );
    });
    test("Invalid document settings fall back safely", () => {
      const warnings = [];
      const { settings } = publicationSettings(
        "---\ncolumns: 9\ndiagram:\n  arrow-color: url(bad)\n  size: 2\n---\nText",
        warnings,
      );
      return (
        warnings.length === 3 &&
        settings.columns === 1 &&
        !Object.keys(settings.diagram).length
      );
    });
    test("Running matter and numbering syntax", () => {
      const fields = runningParts("Title | {page} | {chapter}");
      return (
        fields.left === "Title" &&
        fields.center === "{page}" &&
        fields.right === "{chapter}" &&
        pageNumberValue("off") === null &&
        pageNumberValue("7") === 7
      );
    });
    test("Publishing directives preserve code examples", () => {
      const literal = "```markdown\n\\toc 2\n```";
      return (
        normalize(literal) === literal &&
        normalize("\\header Title").includes("publication-command")
      );
    });
    test("Endnotes follow source order and protect code", () => {
      const notes = [];
      const html = markdown.render(
        "Prose^[One [link](https://example.com).]\n\n```moves\n1. Nf3 ^[Two.]\n```\n\nFurther^[Three.] and `^[literal]`.",
        { notes },
      );
      return (
        notes.length === 3 &&
        notes[0].startsWith("One") &&
        notes[1] === "Two." &&
        notes[2] === "Three." &&
        html.includes('id="note-ref-3"')
      );
    });
    test("TOC depth and placement", () => {
      const t = document.createElement("template");
      t.innerHTML =
        '<h1>Excluded</h1><div data-layout-command="toc" data-value="1"></div><h1>Included</h1><h2>Excluded subsection</h2>';
      insertContents(t.content, []);
      return (
        t.content.querySelectorAll(".toc-entry").length === 1 &&
        t.content.querySelector(".toc-entry a").textContent === "Included" &&
        !!t.content.querySelector("#chess-heading-1")
      );
    });
    test("Diagram edits preserve unrelated directives and fence style", () => {
      const ref = {
        block:
          "~~~chess\nfen: " +
          fen +
          "\ncaption: Old\ncircle: e4\ncircles: d4\nfuture: keep\n~~~\n",
        indent: "",
      };
      return (
        patchDiagramBlock(ref, { caption: "New", circles: "a1:blue" }) ===
        "~~~chess\nfen: " +
          fen +
          "\ncaption: New\ncircles: a1:blue\nfuture: keep\n~~~\n"
      );
    });
    test("Diagram edits can restore inherited defaults", () => {
      const ref = {
        block: "```chess\nfen: " + fen + "\nsize: 300\n```",
        indent: "",
      };
      return (
        patchDiagramBlock(ref, { size: "" }) ===
        "```chess\nfen: " + fen + "\n```"
      );
    });
    test("Starting diagram inherits document settings", () => {
      const template = diagramTemplate();
      return (
        template.includes(START_FEN) &&
        !/\n(?:size|orientation|coordinates):/.test(template)
      );
    });
    test("FEN validation reports missing input", () => {
      try {
        parseFen();
        return false;
      } catch (error) {
        return error.message.includes("Missing fen");
      }
    });
    test("Reject noncanonical consecutive FEN digits", () => {
      try {
        parseFen("4k12/8/8/8/8/8/8/4K3 w - - 0 1");
        return false;
      } catch (error) {
        return error.message.includes("consecutive empty squares");
      }
    });
    test("Endnote brackets inside inline code", () => {
      const note = readEndnote("^[Use `]` literally.] more", 0);
      return note?.content === "Use `]` literally.";
    });
    test("Endnote syntax in code and links is not interpreted as nested anchor", () => {
      const notes = [];
      const html = markdown.render(
        "[label ^[literal]](https://example.com) and `^[code]` and text^[note]",
        {
          notes,
        },
      );
      return (
        notes.length === 1 && notes[0] === "note" && html.includes("note-ref-1")
      );
    });
    test("Image keys use the document base, not the detached template", () => {
      const t = document.createElement("template");
      t.innerHTML = '<img src="test.png">';
      return (
        imageKey(t.content.querySelector("img")) ===
        new URL("test.png", document.baseURI).href
      );
    });
    test("Text-only NAG menu labels have no empty symbol separator", () => {
      const code = Object.keys(NAG_META).find(
        (c) => !NAG_META[c].symbol && Number(c) > 0,
      );
      return !annotationLabel(code).startsWith(" | ");
    });
    test("Markdown rejects raw HTML and unsafe links", () => {
      const t = document.createElement("template");
      t.innerHTML = markdown.render(
        "<img src=x onerror=alert(1)> [unsafe](javascript:alert(1))",
      );
      return !t.content.querySelector("img,a");
    });
    test("Cached figurines are independent clones", () => {
      const first = makeFigurine("N", true, true);
      const second = makeFigurine("N", true, true);
      first.setAttribute("class", "changed");
      return (
        second.classList.contains("fan-bold") &&
        second.classList.contains("fan-italic")
      );
    });
    test("Filename validation", () =>
      normalizeMarkdownFilename("test:book") === "test-book.md");
    test("Release version matches the interface", () =>
      el("source") &&
      document.querySelector(".brand-version").textContent.trim() ===
        "v" + CONFIG.version);
    test("All annotation menu entries are unique and wired", () => {
      const codes = NAG_MENU_GROUPS.flatMap((g) => g[1]);
      const buttons = [
        ...el("annotations").querySelectorAll("button[data-nag]"),
      ];
      return (
        new Set(codes).size === codes.length &&
        buttons.map((b) => Number(b.dataset.nag)).join(",") === codes.join(",")
      );
    });
    test("One application menu row, no duplicates", () =>
      [...document.querySelectorAll(".ui-menu summary")]
        .map((n) => n.textContent)
        .join("|") === "File|Insert|Annotations|Layout|Options|Help" &&
      ["print", "insert", "insertMoves", "insertGame"].every(
        (id) => document.querySelectorAll("#" + id).length === 1,
      ));
    test("Line-ending and BOM normalization", () =>
      normalize("\uFEFF\\pagenumber 9\r# Test\r\\pagebreak") ===
      normalize("\\pagenumber 9\n# Test\n\\pagebreak"));
    test("Endnote shortcut wraps valid selection", () => {
      const edit = endnoteInsertion("Good note", 0, 9);
      return (
        edit.text === "^[Good note]" &&
        edit.start === 0 &&
        edit.end === 9 &&
        !edit.selectPlaceholder
      );
    });
    test("Endnote shortcut preserves invalid selections", () => {
      const text = "Line one\nLine two";
      const edit = endnoteInsertion(text, 0, text.length);
      const unbalanced = endnoteInsertion("x]y", 0, 3);
      return (
        edit.text === "^[Note text]" &&
        edit.start === text.length &&
        edit.end === text.length &&
        edit.selectPlaceholder &&
        unbalanced.start === 3 &&
        unbalanced.selectPlaceholder
      );
    });
    test("Endnotes cannot cross a line even after an escape", () =>
      readEndnote("^[First" + "\\" + "\nSecond]", 0) === null);
    test("PGN escaped names and partial date", () =>
      parseGameTags('[White "Player \\"A\\""]').white === 'Player "A"' &&
      formatGameDate("2026.12.??") === "December 2026" &&
      formatGameDate("2025.02.29") === "2025.02.29");
    test("NAG insertion preserves following text", () => {
      const result = annotationInsertion("Nf3Nc6", 3, 1);
      return result.text === " $1 " && result.cursor === 6;
    });
    test("Running heading converts NAGs and preserves literal code", () => {
      const t = document.createElement("template");
      t.innerHTML = "<h1>Trap $1 <code>$2</code> Nf3 $16</h1>";
      applyFigurineNotation(t.content);
      applyInlineAnnotations(t.content);
      return headingText(t.content.firstElementChild) === "Trap! $2 Nf3 ±";
    });
    return {
      passed: results.filter((t) => t.passed).length,
      failed: results.filter((t) => !t.passed).length,
      results,
    };
  }
  initialize();
  window.ChessMarkdown = Object.freeze({ version: CONFIG.version, runTests });
  // Keep the former diagnostics name for compatibility.
  window.ChessBinder = window.ChessMarkdown;
})();
