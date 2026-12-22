# Toolchain on the current Node LTS, checked against every host

The repository runs on the current Node LTS (pinned in `.node-version`, `engines` and `devEngines`), not the oldest version our hosts accept. Before any runtime upgrade, check support on every host we deploy to or build on (Vercel, Railway, Cloudflare, Render, Luxor) and record the result. Keep pnpm's minimum-release-age guard: when a brand-new release is blocked, pin the previous version instead of adding an exception.

## Consequences

- Railway needs the version pinned explicitly (`engines.node` or `RAILPACK_NODE_VERSION`). Cloudflare Workers do not run Node, so Node only matters there at build time.
- Some upgrades wait on the ecosystem (for example TypeScript 7 waits on `@astrojs/check`). Such holds are noted next to the pin that causes them.
