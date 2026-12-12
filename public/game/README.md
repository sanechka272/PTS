# PTS game sprites

`sprite.png`: temporary original pixel-art sheet, 80 × 24 pixels, five 16 × 24 frames in a single horizontal row:
0–2 falling poses, 3 collision, 4 reaching for a star. Replace with final art using the same frame size and order (TODO).
`coin.svg`: four horizontal coin frames, 16 × 16 each.
Audio is procedural WebAudio, no external music asset required.

## DOOM 64

The third arcade tab embeds EmulatorJS 4.2.3 (Nintendo 64 core) on demand. No game ROM, BIOS, copyrighted artwork or audio is bundled. The player selects their own lawfully obtained raw Nintendo 64 DOOM 64 ROM (.z64/.n64/.v64), validated by the N64 header and internal title. The page creates a local blob URL; there is no PTS file upload endpoint. Emulator runtime is loaded from the official versioned CDN. Switching tabs unmounts the iframe and resets the session. The emulator provides its own controller configuration. Do not commit commercial ROM files to this public repository without authorization. See https://emulatorjs.org/docs/systems/nintendo-64/ and https://emulatorjs.org/docs/cdn/.
