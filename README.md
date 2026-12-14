# StemRuntime for Web

Your AI can now ship complete features to the web, not just code snippets. **StemJSON** is a declarative language describing a full feature (screens, interactions, data, navigation), and **StemRuntime for Web** draws it as real DOM in the browser. The same module runs natively on iOS and Android.

![npm](https://img.shields.io/npm/v/@stemjson/runtime-web?logo=npm)
![License](https://img.shields.io/badge/license-Proprietary%20Freeware-lightgrey)

---

## See it live

Every project in the [StemJSON catalog](https://stemjson.com/catalog/) runs in this runtime. Open one and press **Try it live**.

![Four catalog modules running in StemRuntime for Web: a trip planner, a loan calculator, a Spanish verb game and a moving checklist](https://raw.githubusercontent.com/vkrychun/stem-runtime-web/main/docs/catalog-modules.png)

## Install

```sh
npm install @stemjson/runtime-web
```

Or load it from a CDN with a script tag, pinned to the exact version:

```html
<script src="https://cdn.jsdelivr.net/npm/@stemjson/runtime-web@1.2.1/dist/stem-runtime-web.iife.min.js"
        integrity="sha384-..." crossorigin="anonymous"></script>
```

The hash for each file is in `dist/sri.json` and in the release notes. Bundling the runtime itself is not supported yet; serving it as files is covered in the [guide](https://github.com/vkrychun/stem-runtime-web/blob/main/GUIDE.md).

## Quick start

```html
<stemjson-render src="/hello.json" frame="phone"></stemjson-render>
```

`hello.json` is a module, one JSON file:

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

The API, the Content-Security-Policy setup, services and maps are in the [guide](https://github.com/vkrychun/stem-runtime-web/blob/main/GUIDE.md).

## Where modules come from

- [StemStudio AI](https://stemstudio.ai/) for iPhone, iPad and Mac: describe what you want and get a module.
- The [StemJSON MCP server](https://stemjson.com/mcp/): generate modules inside your own AI chat.
- The [StemJSON spec](https://github.com/vkrychun/StemJSON), if you write modules yourself.

## Licence

The runtime is free to use. The free tier shows a small "Powered by StemJSON" notice; a paid licence key removes it. Do not modify the files or hide the notice. The terms are in LICENSE; open-source components are in THIRD_PARTY_LICENSES. Questions: vkrychun@stemjson.com.

Technical guide: [GUIDE.md](https://github.com/vkrychun/stem-runtime-web/blob/main/GUIDE.md). Changes: [CHANGELOG.md](CHANGELOG.md).
