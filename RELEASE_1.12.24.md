# MegaClient Launcher v1.12.24

- Improved launcher responsiveness during Minecraft startup by keeping the Electron process at normal OS priority while still pausing background update and partner-server polling during gameplay.
- Added Modrinth Discover sorting (relevance, downloads, recently updated, follows) and mod category filtering, preserving instance version and loader compatibility filtering.
- Removed decorative backgrounds and heavy framing behind logo assets, including the WillowSMP server icon area.
- Added local hosted-server search, running/stopped filters, manual refresh and console log filtering.
- Updated launcher metadata and user-agent versions to 1.12.24.
- Preserved the protected MegaClient 0.15.2 payloads for Minecraft 26.2 and 26.3, existing local worlds and server files, backups, EULA gating, Java runtime setup, relay integration and WillowSMP address.

## Verification

- `node --test tests/*.test.mjs`: 27 tests passed.
- TypeScript source transpilation syntax checks passed for the modified renderer and main-process files.
- Full `tsc --noEmit`, Electron build and Windows installer were not run in this environment because project dependencies are not installed.
