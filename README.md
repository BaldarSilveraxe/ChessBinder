# ChessBinder

Study games in ChessAnnotator and turn them into illustrated lessons in ChessMarkdown. The editors share annotation symbols and chess artwork. You can append a game or a diagram from ChessAnnotator to the current Markdown draft.

## Open the site

Serve the repository root as a static website. No build is required for the checked-in version. To run locally with Python 3, use `python -m http.server 8000 --bind 127.0.0.1` from this folder and visit [ChessBinder](http://127.0.0.1:8000/). On Windows, use `py` if needed.

Bookmark `index.html#markdown` or `index.html#annotator`. The editor pages redirect through the main page when opened directly. Opening the multi-file edition with a file URL does not support the required access between frames.

Save important games and drafts to files. Autosave uses browser storage shared by the editors. Drafts may be unavailable when switching between the hosted and offline editions.

## Sending games and diagrams

In ChessAnnotator, choose **Append Game to ChessMarkdown** or **Append Diagram to ChessMarkdown**. Sending replaces an empty document or the unchanged built-in guide. If you edited the guide or opened your own draft, the material goes at the end and the existing layout stays in effect. The preview scrolls to the inserted block. Use Undo in the editor to reverse the transfer.

## Keyboard controls and PGN support

- Tab into the board, move with the arrow keys, and use Enter or Space to select a piece and its destination. Escape clears the selection. Tab leaves the board.
- In the move tree, use Left and Right to step through moves and Home or End to reach the start or end of the line.
- Choose promotion with the piece buttons or Q, R, B or N. Escape cancels.
- Standard chess games can start from a valid FEN with the From Position variant tag. Chess960 is unsupported.
- Both annotation menus include the four additional compensation assessments ($42, $43, $46 and $47) and the extended equivalent-alternative annotation ($144).

## Build the offline edition

Install Node.js 24 with npm. Run these commands from the repository root.

```sh
npm ci
npm run build
```

Open `dist/ChessBinder.html` directly in a browser. It embeds both editors, artwork, styles and Markdown-it. External images in your own documents may still require a network connection. The build also regenerates `js/chessannotator.js`. Commit that file together with changes to its source. Keep `dist/` and `node_modules/` out of Git.

## Where to make changes

| Path | Responsibility |
| --- | --- |
| index.html and js/navigation.js | Home page, frame lifetime, editor switching and transfers |
| js/chessbinder.js and css/annotations.css | Shared NAG definitions, drawing paths, dropdown and shortcuts |
| assets/pieces.js | Shared SVG piece paths |
| chessmarkdown.html, js/chessmarkdown.js and css/chessmarkdown.css | Markdown editing, diagrams and pagination |
| chessannotator.html and css/chessannotator.css | Annotator markup and styles |
| src/ui.mjs | Annotator entry point, controls and editor state |
| src/pgn-parser.mjs and src/pgn-serializer.mjs | PGN import and export |
| src/game-tree.mjs, src/markers.mjs and src/project.mjs | Move trees, diagrams and project files |
| src/chessmarkdown.mjs and src/notation.mjs | Publishing output and preview |
| src/storage.mjs, src/export.mjs and src/constants.mjs | Recovery, printing and defaults |
| build.mjs | Bundling and offline packaging |

Both same-origin editor frames read `parent.binder`, initialized by the shell before navigation. ChessAnnotator calls `parent.appendStudy`. The shell confirms the request, loads ChessMarkdown if necessary and calls its `appendStudyText` function. An unavailable editor produces a warning. The shell retains open frames so switching tools preserves active work.

## Tests

```sh
npm test
npx playwright install chromium
npm run test:browser
```

Run the build first. The model tests cover PGN round trips, collections, project markers, storage and printing. The Chromium checks run the Markdown self-tests and exercise navigation, transfers, PGN import and export, narrow displays and transfer failure in both editions. CI also checks that the tracked bundle is current.

Use descriptive commit subjects such as “Keep Markdown status visible on narrow screens” or “Test PGN variations through import and export”.

## Licensing

See [LICENSE.md](LICENSE.md) and [third-party notices](THIRD_PARTY_LICENSES.txt). No project-wide license has been selected.
