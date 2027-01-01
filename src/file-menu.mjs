// ChessMarkdown already positions its own menus.
for (const panel of document.querySelectorAll(".file-panel")) {
  const menu = panel.parentElement;
  function position() {
    if (!menu.open) return;
    panel.style.left = "0px";
    const { left, width, top } = panel.getBoundingClientRect();
    const x = Math.max(6, Math.min(left, innerWidth - width - 6));
    panel.style.left = x - left + "px";
    panel.style.setProperty("--menu-height", Math.max(80, innerHeight - top - 8) + "px");
  }
  menu.addEventListener("toggle", position);
  window.addEventListener("resize", position);
}
