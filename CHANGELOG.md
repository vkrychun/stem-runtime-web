# Changelog

All notable changes are listed here. The format follows Keep a Changelog, and versions follow Semantic Versioning.

## [1.2.1] - 2026-12-14

### Changed

- README rewritten, technical guide moved to GUIDE.md, no runtime change.

## [1.2.0] - 2026-12-12

### Added

- First release of StemRuntime for Web: the Rust/Wasm engine (`engine.wasm`) and a TypeScript shell that validates, audits and renders StemJSON modules as DOM.
- Targets StemJSON spec revision 1.2.
- Script-tag build (`stem-runtime-web.iife.min.js`, global `StemRuntimeWeb`) and ES module build (`esm/index.js`), with type declarations and `sri.json` (SHA-384 for every file).
- The `<stemjson-render>` element and the `StemRuntime` / `StemRender` API.
- `register` for services and repositories of the host, a MapLibre map provider, and the optional `extras/geolocation` service.
- Tested under a strict Content-Security-Policy (nonce, `'wasm-unsafe-eval'`) and with Trusted Types enforced; the README says what was not tested.
- Free tier with the "Powered by StemJSON" notice; a licence key removes it.

### Known differences

- An answer over about 2.5 MB of JSON is refused (iOS loads it); a module that loads such an answer, for example a map screen fed by a large list, does not show it.
- Pages, PDFs and videos inside a package do not load (iOS and Android load them).
- Notifications are not available.
- The host's own pictures (`asset://`, `rs://`) draw as a placeholder.
- Radial and angular gradients draw in full as backgrounds. As the fill of a drawn shape (elliptical ones too) only the first colour is drawn; gradient outlines and `inset` are not drawn.
- Full-screen cover and popover open as a normal sheet.
- Sheets on a wide screen stretch over the whole width.
- `#{orientation}` follows the browser window, not the module's box.
- Browser limits: no haptics in Safari; no changing or deleting the visitor's photos.
