# StemRuntime for Web: guide

Technical guide for [StemRuntime for Web](https://github.com/vkrychun/stem-runtime-web#readme).

StemRuntime for Web renders StemJSON modules natively in the browser. They are the same modules that run on iOS and Android. A module is one JSON file; the runtime validates it and draws it as real DOM, with no iframe and no framework on your page.

It implements StemJSON spec revision 1.2 (`runtime.supportedSpec`). The spec lives at github.com/vkrychun/StemJSON. This package is published at https://github.com/vkrychun/stem-runtime-web. The source is not published there.

## Install

From npm:

```sh
npm install @stemjson/runtime-web
```

With a bundler, import only types from the package (`import type ...`) and serve `dist/` as files, or use the CDN: `engine.wasm` and the chunks are found from the script's own URL, so a bundled copy of the runtime breaks at run time. Bundling the runtime itself is not supported yet.

The files you serve are in the `dist/` folder of this package. Copy that whole folder to your own server and keep its layout: `engine.wasm` and the `esm/` and `extras/` files are found next to the script that loads them. Types are in `dist/index.d.ts`.

With a script tag:

```html
<script src="/stem/stem-runtime-web.iife.min.js"
        integrity="sha384-..." crossorigin="anonymous"></script>
```

The script defines the `<stemjson-render>` element and the global `StemRuntimeWeb`. As an ES module, import `dist/esm/index.js`. It has the same API and no global, and it does not define `<stemjson-render>`: with the ES module, call `defineStemRenderElement()` first if you want the element.


```js
import { StemRuntime, StemRender } from '/stem/esm/index.js';
```

From a CDN, pin the exact version. The shell finds `engine.wasm` and its chunks next to its own script, so one tag is enough for the runtime (the extras need their own tag):

```html
<script src="https://cdn.jsdelivr.net/npm/@stemjson/runtime-web@1.2.1/dist/stem-runtime-web.iife.min.js"
        integrity="sha384-..." crossorigin="anonymous"></script>
```

Take the hash for this file from `dist/sri.json` or the release notes of the version. A page under a strict Content-Security-Policy needs `https://cdn.jsdelivr.net/npm/@stemjson/runtime-web@1.2.1/` in `script-src` (next to the nonce) and in `connect-src`; that covers `engine.wasm`, the chunks and the URL the `blob:` workers import. The version in that path must match the pinned one. See Security setup. With the CDN the trusted origin is jsDelivr, and `engine.wasm` and the chunks are fetched without an integrity check.

Subresource Integrity: `dist/sri.json` lists a `sha384-...` hash for every file in `dist/`. Copy the one for the file you load into `integrity`, and use `crossorigin="anonymous"` on the tag. The hash covers only the file that the tag loads: `engine.wasm` and the `esm/` chunks are fetched without an integrity check. Serve all of `dist/` from one origin you trust.

## Quick start

Put a module next to your page, for example `hello.json`. The runtime reads a module from `https`, or from plain `http` on localhost, 127.0.0.1, [::1] or a `.test` host, and sends no cookies with the request.


```json
{
  "id": "hello",
  "type": "module",
  "version": "1.2",
  "children": [
    { "id": "greeting", "type": "text", "context": { "_text": "Hello from StemJSON" } }
  ]
}
```

With the element:

```html
<script src="/stem/stem-runtime-web.iife.min.js"></script>
<stemjson-render src="/hello.json" frame="phone"></stemjson-render>
```

With the API:

```html
<div id="host"></div>
<script type="module">
  import { StemRuntime } from '/stem/esm/index.js';

  const runtime = new StemRuntime();
  const result = await runtime.validate(new URL('/hello.json', location.href));
  if (result.ok) result.value.mount(document.getElementById('host'), { frame: 'phone' });
  else console.error(result.error.toString());
</script>
```

## API

All of it is exported from the script (`StemRuntimeWeb.*`) and from `esm/index.js`.

`StemRuntime`:

- `StemRuntime.ready({ engine? })` loads the engine once per page. It is optional; `validate` does it. `engine` is a URL, bytes or a compiled module, for when `engine.wasm` is not next to the script.
- `StemRuntime.license(key)` sets a licence key. Call it on every page load. `StemRuntime.watermarkPosition(position)` moves the notice of the free tier (`bottomTrailing`, `bottomLeading`, `topTrailing`, `topLeading`).
- `new StemRuntime()` makes a runtime. It has `supportedSpec`, `compatibility('degrade' | 'strict')`, `navigationEmbedded()`, `register(...)` (below), `validate(data | URL, { namespace?, ignore?, signal? })`, `audit(data | URL, policy?)`, `trigger(event, data)`, `subscribe(key, render, handler)`, `stream(key, render)`, `kill(render)` and `dispose()`.
- `validate` and `audit` resolve to `{ ok: true, value }` or `{ ok: false, error }`. `validate` gives a `StemRender`; `audit` gives a security report (findings and what the module declares). The error is a `StemValidationReport` with `issues`. Use a stable `namespace` per module: its stores are opened under it.

`StemRender` (what `validate` returns): `mount(element, options?)`, `unmount()` and `diagnostics`. Mount options: `frame` (`auto`, `fill`, `phone`, `tablet`, `banner`, `widget` or `{ width, height }`), `colorScheme` (`auto`, `light`, `dark`), `textScale`, `styleNonce`, `history` and `sounds`.

`<stemjson-render>`:

- Attributes: `src`, `namespace`, `license`, `frame`, `layout`, `color-scheme`, `text-scale`, `sounds` and `history`. The element reads `src` with a runtime of its own. Or set its `render` property to a `StemRender` that your code validated.
- Events, which bubble: `stemjson-ready` (`detail.render`) and `stemjson-error` (`detail.report`).
- With `frame="auto"` the element is laid out as the module's own layout asks (phone by default), capped at the size of a large device. Give the element a height, or `layout="banner"` for a header. `defineStemRenderElement(tagName?)` defines the element, under another name if you pass one; the script-tag build calls it for you and the ES module does not.

## Security setup

The runtime has no inline script and makes no Trusted Types policy of its own. The policy below is the one the tests run (Chromium and WebKit): a module with icons, a chart, pictures, inputs, a frame, a video and a request of its own mounts and takes a tap with no violation and no console error, except for the two cases named after the list.

```
Content-Security-Policy: default-src 'none';
  script-src 'nonce-<nonce>' 'wasm-unsafe-eval';
  style-src 'nonce-<nonce>';
  connect-src 'self' <the hosts your modules call>;
  img-src data: blob: <the hosts of your modules' pictures>;
  frame-src <the hosts of your modules' frames>;
  media-src 'self' blob: <the hosts of your modules' videos>;
  worker-src 'self' blob:;
  base-uri 'none'; form-action 'none'
```

- `script-src` needs `'wasm-unsafe-eval'`: without it the engine cannot start and `ready()` rejects. A nonce or hash for the tag that loads the script is enough for the runtime's own chunks.
- `connect-src` needs `'self'` for `engine.wasm`, and the hosts of the requests your modules make, including the host of a video stream. `img-src`, `frame-src` and `media-src` need the hosts of the modules' pictures, frames and videos; `blob:` is used for a photo the visitor picks. A video stream (HLS) also needs `media-src blob:`.
- `worker-src 'self' blob:` is for PDFs. Without it a PDF raises one `worker-src` violation report; its pages still draw.
- The styles are one constructed stylesheet and need no `style-src` entry. Only a browser without constructed stylesheets falls back to a `<style>` element, which takes `styleNonce`.
- Trusted Types: `require-trusted-types-for 'script'; trusted-types 'none'` was tested alone and together with the policy above. The runtime needs no policy name.
- WebKit raises one harmless `style-src-attr` report per native menu picker under a strict style policy.
- Not tested: a real MapLibre map (the tests only show the box a map falls back to) under a nonce-only `script-src` or under `trusted-types 'none'`; a map also loads its style, tiles and fonts from the provider you name, so allow those hosts. A PDF under Trusted Types.

## What a host registers

A module names the services and repositories it uses; your page decides what answers. Register before you validate the modules that need them. A second call for a kind replaces the first.

```js
import { StemRuntime, StemServiceType, StemRepositoryType } from '/stem/esm/index.js';
import { StemGeolocationService } from '/stem/extras/geolocation.esm.min.js';

const runtime = new StemRuntime()
  .register(StemGeolocationService, StemServiceType.location)
  .register(MyFirebaseRepository, StemRepositoryType.firebase);
```

- A service is a class with `execute(input, signal)`; a repository is a class with any of `read`, `create`, `update`, `delete` and `listen`. Both are made with `new Class(id, config)`. Kinds: `StemServiceType` (`push`, `audio`, `analytics`, `biometrics`, `camera`, `contacts`, `location`, `deepLink`, `calendar`, `health`, `custom(name)`) and `StemRepositoryType` (`firebase`, `ai`, `custom(name)`). The runtime ships no Firebase code: the class is yours. Throw `StemActionError(code, message)` to fail an action.
- Location: the package has a ready service in `extras/geolocation.esm.min.js`. It needs a secure page (https or localhost) and asks the visitor through the browser's own prompt. With the script tag it is `StemRuntimeWeb.extras.geolocation.StemGeolocationService`, after `extras/geolocation.iife.min.js` has loaded.
- Maps: `runtime.register(createMapLibreProvider({ styleUrl }), StemProviderType.map)`. The runtime loads MapLibre itself when the first map shows, but you bring the style URL (`styleUrl`, and optionally `hybridStyleUrl` and `imageryStyleUrl`) from a map or tile provider. Without a provider, or in a browser without WebGL 2, a map shows a box with the place and a link to OpenStreetMap.
- The host's own pictures (`asset://` and `rs://`) are not supported in this release: they draw as a placeholder. See the changelog.

## Licence

The runtime is free to use. The free tier shows a small "Powered by StemJSON" notice. It does not show on a page served over plain http from localhost, 127.0.0.1, [::1] or a `.test` host. A paid licence key removes the notice on the host names it covers until its end date; pass it with `StemRuntime.license(key)` or the element's `license` attribute. Do not modify the files or hide the notice. The terms are in LICENSE; open-source components are in THIRD_PARTY_LICENSES. Licensing questions: vkrychun@stemjson.com.

## Browser limits

- No haptics in Safari.
- A module cannot change or delete the visitor's photos; the browser gives no way.
- Location needs a secure page.

## Changelog

Known differences from the iOS and Android runtimes are listed in [CHANGELOG.md](CHANGELOG.md).
