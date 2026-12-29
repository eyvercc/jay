<div align="center">
  <img src=".github/logo.svg" alt="Jay" width="96">
  <h1>Jay</h1>
  <p><strong>Every link under one wing.</strong></p>
  <p>A Chrome extension that copies the links of all your tabs, opens many at once and saves extensions as ZIP or CRX. No account and no analytics.</p>

  <p>
    <a href="https://github.com/eyvercc/jay/releases/latest"><img src="https://img.shields.io/github/v/release/eyvercc/jay?style=flat-square&color=1f55e6" alt="Latest release"></a>
    <img src="https://img.shields.io/badge/platform-Chrome%20%7C%20Edge%20%7C%20Brave-333?style=flat-square" alt="Platforms">
    <a href="LICENSE"><img src="https://img.shields.io/github/license/eyvercc/jay?style=flat-square&color=333" alt="License: MIT"></a>
  </p>

  <p>
    <a href="https://eyver.top/jay/">Website</a> ·
    <a href="https://github.com/eyvercc/jay/releases/latest/download/jay.zip">Download</a> ·
    <a href="https://eyver.top/p/jay/">Watch the film</a> ·
    <a href="#features">Features</a> ·
    <a href="#installation">Installation</a> ·
    <a href="#building-from-source">Building from source</a> ·
    <a href="https://github.com/eyvercc/jay/issues">Issues</a>
  </p>

  <p><sub>English · <a href="README-ES.md">Español</a> · <a href="README-ZH.md">中文</a></sub></p>
</div>

<p align="center">
  <img src=".github/banner-en.webp" alt="Jay, a Chrome extension: every link under one wing" width="100%">
</p>

## Why Jay

Copying the links of your tabs, opening a list of them and looking inside an extension used to take three separate extensions. Jay does the three jobs in one, with a bird that acts them out.

| | Jay | Open Multiple URLs | Copy All URLs (Free) | CRX Extractor/Downloader |
| --- | --- | --- | --- | --- |
| Copy the links of your tabs | **This window or all of them** | No | This window | No |
| Copy as Markdown, with titles | **Yes** | No | No | No |
| Open many links at once | **Yes** | Yes | No | No |
| Load a tab only when you look at it | **Yes** | Yes | No | No |
| Save an extension as ZIP or CRX | **Yes** | No | No | Yes |
| Turn a `.crx` file into a ZIP | **Yes** | No | No | Yes |
| Choose an existing tab group | No | **Yes** | No | No |
| Firefox version | No | **Yes** | No | **Yes** |
| Installs and updates from a store | No | **Yes** | **Yes** | **Yes** |

<sub>Checked on 28 December 2026 in the code of versions 1.7.5, 2.0 and 1.5.9 for Chrome. If you use Firefox or only need one of the jobs, the originals do it well.</sub>

## Table of contents

- [Why Jay](#why-jay)
- [Features](#features)
- [Screenshots](#screenshots)
- [Installation](#installation)
- [Usage](#usage)
- [Building from source](#building-from-source)
- [Notes](#notes)
- [Contributing](#contributing)
- [License](#license)
- [Acknowledgements](#acknowledgements)
- [Star History](#star-history)

## Features

**Gather: copy links**
- **Every tab in one click:** the links of this window, or of all your windows.
- **Plain or Markdown:** one link per line, or a list with the title of each page.
- **No repeats:** the same address counts once, if you want.

**Release: open links**
- **Any text works:** paste an email, a chat or a page of notes and Jay finds the links.
- **Load when seen:** each page waits until you look at its tab. On by default.
- **Order and group:** no repeats, reverse, shuffle, or all in one tab group.
- **Search the rest:** lines without a link open as a search in your default search engine.
- **A second click above 30:** Jay says how many tabs it will open and asks again when there are many.
- **From the page:** select text, right-click and choose **Open the links in the selection**.

**Crack: save extensions**
- **The ones you have:** a list of your installed extensions, with a ZIP and a CRX button on each. Type to search it. You get the version the store has today.
- **From the store page:** open an extension in the Chrome Web Store and save it as a ZIP you can read, or as the original CRX. A pasted link or ID works too.
- **Several at once:** paste a batch of store links or IDs, or pick rows with Ctrl and Shift, and save them all in one format. Edge ones always come as CRX.
- **Edge Add-ons:** saved as CRX.
- **Convert a file:** turn a `.crx` you already have into a ZIP, on your computer.
- **From the right-click menu** on a store page.

**The bird**
- It swallows links, lets them fly from under its wing and cracks an acorn. With “reduce motion” on, it stays still.
- Light and dark, in English and Spanish.

## Screenshots

<p align="center">
  <img src=".github/gather-en.webp" alt="Jay swallows the links of the open tabs" width="100%">
</p>

<p align="center">
  <img src=".github/release-en.webp" alt="Jay opens its wing and the links fly out" width="100%">
</p>

<p align="center">
  <img src=".github/crack-en.webp" alt="Jay cracks an acorn and a ZIP file comes out" width="100%">
</p>

<p align="center">
  <a href="https://eyver.top/p/jay/"><img src="docs/film-en.jpg" alt="Watch the film" width="100%"></a>
  <br><a href="https://eyver.top/p/jay/">▶ Watch the film</a>
</p>

## Installation

<details open>
<summary><b>Chrome, Edge, Brave and other Chromium browsers</b></summary>

1. Download [**jay.zip**](https://github.com/eyvercc/jay/releases/latest/download/jay.zip), always the latest version, and unzip it in a folder you will keep.
2. Open `chrome://extensions` (`edge://extensions` in Edge) and turn on **Developer mode**.
3. Press **Load unpacked** and pick the unzipped folder.
4. Press `Alt+J` or click the bird.

It needs version 127 or later.

</details>

<details>
<summary><b>Updating</b></summary>

Replace the files in the folder with those of the new ZIP and press reload in `chrome://extensions`. To check a download, compare it with `SHA256SUMS.txt` from the same [release](https://github.com/eyvercc/jay/releases/latest).

</details>

## Usage

| To… | Do this |
| --- | --- |
| **Copy the links of your tabs** | `Alt+J` → **Gather** → **Copy links** |
| **Copy them from every window** | Turn on **All windows** first |
| **Open a list of links** | **Release**, paste the text and press **Open links** |
| **Open the links in a page's text** | Select it, right-click → **Open the links in the selection** |
| **Save an extension you have** | **Crack**, and press **ZIP** or **CRX** next to its name |
| **Save one you don't have** | Open its store page, `Alt+J`, and press **ZIP** or **CRX** |
| **Turn a CRX into a ZIP** | **Crack** → **Turn a .crx file into a ZIP** |
| **Change the shortcut** | `chrome://extensions/shortcuts` |

## Building from source

There is nothing to build: load the `extension` folder with **Load unpacked**. The tests need Node.js and nothing else.

```sh
git clone https://github.com/eyvercc/jay.git
cd jay
node --test test/*.test.mjs
```

<details>
<summary><b>What is where</b></summary>

| Folder | What it has |
| --- | --- |
| `extension/lib` | Finding links and reading CRX packages: pure functions, with tests |
| `extension/bg` | The background worker: opens tabs, downloads and the right-click menu |
| `extension/popup` | The panel you see: it floats over the page, or opens as a normal popup |
| `extension/ui` | The bird, the sounds and the font |
| `site` | The website; `node site/build.mjs` writes it to `docs` |

</details>

<details>
<summary><b>Permissions</b></summary>

| Permission | What for |
| --- | --- |
| `tabs` | Read the address and title of your tabs, and open new ones |
| `tabGroups` | Name the group of the tabs it opens |
| `search` | Search the lines that are not links |
| `storage` | Remember your options and the text you pasted, on your computer |
| `management` | List your installed extensions so you can save them. Jay never turns them off, changes them or removes them |
| `activeTab`, `scripting` | Show Jay over the page you are on, only when you click it |
| `downloads` | Save the ZIP or CRX |
| `contextMenus` | The right-click menu |
| `clients2.google.com`, `clients2.googleusercontent.com` | Get the extension from Google's store |

</details>

## Notes

- **Network:** Jay has no server and no analytics. It only contacts Google's or Microsoft's store when you save an extension. The pages you open load as usual.
- **No delay between tabs:** if a site blocks you for opening many pages, keep **Load when seen** on.
- **Searches load right away**, also with **Load when seen**.
- **Square on some pages:** Chrome lets no extension in on its own pages, a new tab or the Chrome Web Store. There Jay opens in Chrome's normal popup, whose corners Chrome draws.
- **Tabs, not pages:** Gather copies the address of your tabs, not the links inside a page.
- **What the store hands over:** Jay cannot save an extension the store refuses to give.
- **Other people's extensions** keep their license. Saving a copy does not let you publish it.
- **No automatic updates:** Jay is not in the Chrome Web Store.

## Contributing

Bug reports, ideas and fixes are welcome: read [CONTRIBUTING.md](CONTRIBUTING.md). Vulnerabilities go in private, as [SECURITY.md](SECURITY.md) explains.

## License

[MIT](LICENSE) © eyvercc

## Acknowledgements

- Inspired by [Open Multiple URLs](https://github.com/htrinter/Open-Multiple-URLs), Copy All URLs (Free) and [CRX Extractor/Downloader](https://chromewebstore.google.com/detail/crx-extractordownloader/ajkhmmldknmfjnmeedkbkkojgobmljda). Jay's code was written from scratch and includes none of theirs.
- Font: [Gabarito](https://github.com/naipefoundry/gabarito), [OFL](extension/ui/gabarito-OFL.txt).
- The glass bar of the website is adapted from liquid-glass, by tombanaszek1-sketch, [MIT](docs/liquid-glass-LICENSE.txt).
- Film music: “The Forest and the Trees” by [Kevin MacLeod](https://incompetech.com/music/royalty-free/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), edited and mixed with sound effects. Narration made with [Qwen3-TTS](https://github.com/QwenLM/Qwen3-TTS).

## Star History

<a href="https://www.star-history.com/?repos=eyvercc%2Fjay&type=date&legend=bottom-right">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=eyvercc/jay&type=date&theme=dark&legend=bottom-right" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=eyvercc/jay&type=date&legend=bottom-right" />
   <img alt="Star History" src="https://api.star-history.com/chart?repos=eyvercc/jay&type=date&legend=bottom-right" />
 </picture>
</a>
