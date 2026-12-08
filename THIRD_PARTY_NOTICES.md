# Third-party notices

This project bundles the dependencies below. Their upstream authors retain their copyrights and their licenses apply to the respective components. `package-lock.json` identifies the complete pinned npm dependency tree, including build tooling and transitive browser polyfills.

## Telegram client

**GramJS / npm `telegram` 2.26.22** — MIT. Copyright (c) 2019 GramJS.

- Upstream: <https://github.com/gram-js/gramjs>
- Package: <https://www.npmjs.com/package/telegram/v/2.26.22>
- Included license: [LICENSES/GramJS-MIT.txt](LICENSES/GramJS-MIT.txt)

The library is bundled locally. It is not loaded as a runtime script from a third-party CDN. The upstream repository was archived in July 2026 and points to the `teleproto` fork; this project pins the version used for its current browser build rather than silently substituting a different API implementation.

## FFmpeg WebAssembly

**`@ffmpeg/ffmpeg` 0.12.15**, the JavaScript wrapper/worker — MIT. Copyright (c) 2019 Jerome Wu.

- Upstream wrapper source: <https://github.com/ffmpegwasm/ffmpeg.wasm>
- Package: <https://www.npmjs.com/package/@ffmpeg/ffmpeg/v/0.12.15>
- Included license: [LICENSES/ffmpeg-wasm-MIT.txt](LICENSES/ffmpeg-wasm-MIT.txt)

**`@ffmpeg/core` 0.12.10**, the single-thread `ffmpeg-core.js` / `ffmpeg-core.wasm` files — **GPL-2.0-or-later**, as declared by the upstream package. The core includes FFmpeg and enabled codec libraries, including libx264; the wrapper’s MIT license does not replace their licenses.

- Exact distributed npm package: <https://registry.npmjs.org/@ffmpeg/core/-/core-0.12.10.tgz>
- Upstream package metadata: <https://github.com/ffmpegwasm/ffmpeg.wasm/blob/main/packages/core/package.json>
- Upstream build configuration and source: <https://github.com/ffmpegwasm/ffmpeg.wasm/tree/main/build>
- FFmpeg source and its component licenses: <https://github.com/FFmpeg/FFmpeg>
- Upstream FFmpeg build repository: <https://github.com/ffmpegwasm/ffmpeg.wasm-core>
- Included GPL version 2 text: [LICENSES/GPL-2.0.txt](LICENSES/GPL-2.0.txt)

The core files are copied unchanged from the pinned npm package by `scripts/copy-ffmpeg.mjs`; this app does not rebuild or modify those binaries. The exact package version and integrity are retained in the lockfile. Upstream build scripts identify FFmpeg and codec revisions used for a rebuild. Preserve these notices, the license texts, and the source/build references when redistributing the converter.

## Party QR codes

The app generates and reads QR images locally with these bundled libraries.

- `qrcode-generator` 2.0.4 by Kazuhiko Arase uses the MIT license. [Source](https://github.com/kazuhikoarase/qrcode-generator) · [License](LICENSES/qrcode-generator-MIT.txt)
- `jsqr` 1.4.0 uses the Apache License 2.0. [Source](https://github.com/cozmo/jsQR) · [License](LICENSES/jsQR-Apache-2.0.txt)

## Browser runtime utilities

| Package | Pinned version | License/source |
| --- | --- | --- |
| `big-integer` | 1.6.52 | MIT — <https://github.com/peterolson/BigInteger.js> |
| `buffer` | 6.0.3 | MIT — <https://github.com/feross/buffer> |
| `process` | 0.11.10 | MIT — <https://github.com/defunctzombie/node-process> |

Copies of their installed package license texts are included in `LICENSES/`. Other bundled dependencies and polyfills retain their own upstream notices and license terms. Build/test dependencies include Vite, vite-plugin-node-polyfills, fake-indexeddb, and Playwright; see their package metadata and the lockfile for the versions used.

This notice records attribution and source locations; the upstream license texts remain unchanged.
