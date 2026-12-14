# Contributing

This repository distributes StemRuntime for Web as pre-compiled files (`dist/`, including `engine.wasm`). The runtime source code is proprietary and is not published here.

## What we accept

- **Bug reports** against the runtime.
- **Documentation fixes** (typos, clarifications, missing examples).
- **Security vulnerability reports** — see [`SECURITY.md`](SECURITY.md).

## What we don't accept

- Pull requests that modify the files in `dist/` (including `engine.wasm`).
- Code derived from decompiling or reverse-engineering the runtime files (see LICENSE §3(b)).

## Filing an issue

Please use the template in `.github/ISSUE_TEMPLATE/` and include:

- Runtime version (e.g. `1.2.0`)
- Browser and its version
- Operating system, and device if it is a phone or tablet
- How you load the runtime (script tag or ES module)
- A minimal reproducible example (StemJSON module + host code)

Don't include secrets, API keys, or customer data in your reproduction.

## Documentation pull requests

By submitting a PR you confirm that the contribution is your own work and you grant Licensor a perpetual, irrevocable, worldwide, royalty-free, non-exclusive, sublicensable (including through multiple tiers) license, together with a license under any patent claims you own or control that are necessarily infringed by the contribution, to use, reproduce, modify, prepare derivative works of, distribute, publicly display, and publicly perform the contribution as part of the StemRuntime for Web project and its documentation, and to sublicense the same on the terms of the LICENSE (including any paid Commercial Licenses) or any later version of it.

## Security

Do **not** open public issues for security vulnerabilities. Follow the disclosure process in [`SECURITY.md`](SECURITY.md).

## Conduct

Be respectful. Stay on topic. Off-topic, abusive, or discriminatory behaviour will result in your participation being limited or revoked.

## Contact

[vkrychun@stemjson.com](mailto:vkrychun@stemjson.com)
