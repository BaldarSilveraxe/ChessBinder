// Load the same shared definitions as index.html for headless model tests.
globalThis.parent = globalThis.window = globalThis;
await import("../js/chessbinder.js");
await import("../assets/pieces.js");
