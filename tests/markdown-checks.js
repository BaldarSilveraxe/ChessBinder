// Inserted into the editor closure only by the browser test harness.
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
      t.content.querySelector("svg").getAttribute("viewBox") === "34 34 644 644"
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
  test("Variation references stay within each game and leave mainline numbering intact", () => {
    const t = document.createElement("template");
    const game =
      movesFence("(1. d4 {See Diagram V1.})") +
      diagram({ fen, variation: "V1" }, 1);
    t.innerHTML = diagram({ fen }, 0) + game + game + diagram({ fen }, 3);
    assignDiagramNumbers(t.content, true);
    const boards = [...t.content.querySelectorAll("[data-variation]")];
    const links = [...t.content.querySelectorAll(".variation-reference")];
    return (
      links.length === 2 &&
      boards[0].id !== boards[1].id &&
      links.every(
        (link, i) => link.getAttribute("href") === "#" + boards[i].id,
      ) &&
      [...t.content.querySelectorAll(".diagram-number")]
        .map((x) => x.textContent)
        .join("|") === "Diagram 1|Diagram V1|Diagram V1|Diagram 2"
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
    annotationTokens("https://example.com/$1 costs $1.50 and Nf3 $1").length ===
    1);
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
      patchDiagramBlock(ref, { size: "" }) === "```chess\nfen: " + fen + "\n```"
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
    normalizeMarkdownFilename("test:book") === "test-book.cbmd");
  test("Release version matches the interface", () =>
    el("source") &&
    document.querySelector(".brand-version").textContent.trim() ===
      "v" + CONFIG.version);
  test("All annotation menu entries are unique and wired", () => {
    const codes = NAG_MENU_GROUPS.flatMap((g) => g[1]);
    const buttons = [...el("annotations").querySelectorAll("button[data-nag]")];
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

window.runMarkdownChecks = runTests;
