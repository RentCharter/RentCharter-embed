# Changelog

## 0.1.0

- Initial release.
- `embed.js` universal loader: script-tag auto-mount, programmatic
  `RentCharter.mount()`, and npm/ESM `import { mount }`.
- Auto-resizing iframe via `postMessage`; passes the host origin so a widget's
  domain allow-list can be enforced server-side.
- TypeScript types (`index.d.ts`).
- Examples: plain HTML, React, Vue, WordPress.
