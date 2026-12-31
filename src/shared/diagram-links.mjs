export function assignDiagramNumbers(root, enabled) {
  let number = 0;
  Array.from(root.querySelectorAll("figure.diagram")).forEach(
    (figure, index) => {
      figure.dataset.index = String(index);
      const variation = figure.dataset.variation;
      if (!variation && (!enabled || figure.dataset.numbered === "false"))
        return;
      const existing = figure.querySelector("figcaption");
      const caption = existing || document.createElement("figcaption");
      const label = document.createElement("span");
      label.className = "diagram-number";
      label.textContent = "Diagram " + (variation || ++number);
      if (caption.textContent.trim()) label.textContent += " — ";
      caption.prepend(label);
      if (!existing) figure.querySelector(".diagram-toolbar").before(caption);
    },
  );

  // A document can contain several games, each starting at V1. Resolve each
  // reference to the next matching board, before pagination moves the nodes.
  const targets = new Map();
  const elements = root.querySelectorAll(
    "figure[data-variation], .move-quote > .move-comment",
  );
  for (const el of Array.from(elements).reverse()) {
    if (el.dataset.variation) {
      targets.set(el.dataset.variation, el);
      continue;
    }
    const match = /^See Diagram (V[1-9]\d*)\.$/.exec(el.textContent);
    const target = match && targets.get(match[1]);
    if (!target) continue;
    const link = document.createElement("a");
    target.id = "variation-board-" + target.dataset.index;
    target.tabIndex = -1;
    link.href = "#" + target.id;
    link.className = "variation-reference";
    link.textContent = el.textContent;
    link.addEventListener("click", (event) => {
      event.preventDefault();
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: "center" });
    });
    el.replaceChildren(link);
    const previous = el.parentElement.previousElementSibling;
    if (previous?.matches(".move-quote")) previous.classList.add("move-keep");
  }
}
