# MegaClient 1.12.25 build report

- Release integrity and source tests: **23/23 passed** using `node --test tests/*.test.mjs`.
- Both protected Minecraft client payloads (26.2 and 26.3) and their verifier resources remain unchanged and pass the existing integrity checks.
- Local server hosting code, renderer UI, IPC bridge, startup initialisation and shutdown lifecycle have been removed. Existing user data folders are not deleted.
- WillowSMP partner-server status and join functionality remain covered by the partner-server test.
- Full TypeScript typecheck and Electron/Windows installer build were not run because this environment does not have the project dependencies installed. Run `npm ci`, `npm run typecheck`, `npm run test:release` and `npm run build` on the Windows build machine before publishing.
