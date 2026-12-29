# Licensing status and third-party materials

No project-wide license is granted by this notice. Existing third-party licenses and any rights they confer remain in effect. This file does not change the licenses of bundled components or establish distribution clearance for the combined work.

## Piece artwork

The SVG paths in assets/pieces.js credit Cburnett via Lichess and the MPchess MetaPost conversion. The conversion identifies its license as GPL version 2 or later. The [upstream MetaPost file](assets/source/mpchess-cburnett.mp) is included unchanged from the [CTAN MPchess archive](https://mirrors.ctan.org/graphics/metapost/contrib/macros/mpchess.zip). Its original archive path is mpchess/metapost/mpchess-cburnett.mp. The editable SVG paths are also included in assets/pieces.js. The exact historical conversion script was not present in the project archive.

See [GPL version 2](THIRD_PARTY_LICENSES.txt) and [the Wikimedia artwork collection](https://commons.wikimedia.org/wiki/Category:SVG_chess_pieces/Standard). No alternative license is assumed for the converted paths.

## Bundled software

- chess.js and the @mliebelt PGN packages have their notices in [THIRD_PARTY_LICENSES.txt](THIRD_PARTY_LICENSES.txt).
- Markdown-it includes its MIT notice in [vendor/markdown-it.min.js](vendor/markdown-it.min.js).
- Dependency versions are pinned in package-lock.json for the annotator build. Markdown-it is vendored separately.

Before redistributing, review the license scope for the combined work. Retain applicable notices and provide the required corresponding source and build instructions for covered material with any release. A separate project licensing decision is still needed.
