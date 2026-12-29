<div align="center">
  <img src=".github/logo.svg" alt="Jay" width="96">
  <h1>Jay</h1>
  <p><strong>所有链接，收于一翼之下。</strong></p>
  <p>一款 Chrome 扩展：复制所有标签页的链接，一次打开多个链接，并把扩展保存为 ZIP 或 CRX。无需账号，没有统计分析。</p>

  <p>
    <a href="https://github.com/eyvercc/jay/releases/latest"><img src="https://img.shields.io/github/v/release/eyvercc/jay?style=flat-square&color=1f55e6" alt="最新版本"></a>
    <img src="https://img.shields.io/badge/platform-Chrome%20%7C%20Edge%20%7C%20Brave-333?style=flat-square" alt="平台">
    <a href="LICENSE"><img src="https://img.shields.io/github/license/eyvercc/jay?style=flat-square&color=333" alt="许可证：MIT"></a>
  </p>

  <p>
    <a href="https://eyver.top/jay/">网站</a> ·
    <a href="https://github.com/eyvercc/jay/releases/latest/download/jay.zip">下载</a> ·
    <a href="https://eyver.top/p/jay/">观看视频</a> ·
    <a href="#功能">功能</a> ·
    <a href="#安装">安装</a> ·
    <a href="#从源码构建">从源码构建</a> ·
    <a href="https://github.com/eyvercc/jay/issues">问题反馈</a>
  </p>

  <p><sub><a href="README.md">English</a> · <a href="README-ES.md">Español</a> · 中文</sub></p>
</div>

<p align="center">
  <img src=".github/banner-en.webp" alt="Jay，一款 Chrome 扩展：所有链接，收于一翼之下" width="100%">
</p>

## 为什么选择 Jay

复制标签页链接、打开一串链接、查看扩展内部，过去需要三个不同的扩展。Jay 把这三件事合在一起，还有一只小鸟把它们演给你看。

| | Jay | Open Multiple URLs | Copy All URLs (Free) | CRX Extractor/Downloader |
| --- | --- | --- | --- | --- |
| 复制标签页的链接 | **当前窗口或所有窗口** | 否 | 当前窗口 | 否 |
| 以 Markdown 复制，带标题 | **是** | 否 | 否 | 否 |
| 一次打开多个链接 | **是** | 是 | 否 | 否 |
| 查看标签页时才加载 | **是** | 是 | 否 | 否 |
| 把扩展保存为 ZIP 或 CRX | **是** | 否 | 否 | 是 |
| 把 `.crx` 文件转为 ZIP | **是** | 否 | 否 | 是 |
| 选择已有的标签页分组 | 否 | **是** | 否 | 否 |
| Firefox 版本 | 否 | **是** | 否 | **是** |
| 从商店安装和更新 | 否 | **是** | **是** | **是** |

<sub>2026 年 12 月 28 日依据 Chrome 版 1.7.5、2.0 和 1.5.9 的代码核对。如果你使用 Firefox，或只需要其中一项功能，原来的扩展就很好用。</sub>

## 目录

- [为什么选择 Jay](#为什么选择-jay)
- [功能](#功能)
- [截图](#截图)
- [安装](#安装)
- [使用](#使用)
- [从源码构建](#从源码构建)
- [说明](#说明)
- [贡献](#贡献)
- [许可证](#许可证)
- [致谢](#致谢)
- [星标历史](#星标历史)

## 功能

界面提供英文和西班牙文，下面括号里是你会看到的英文名称。

**收集（Gather）：复制链接**
- **一键复制所有标签页：** 当前窗口或所有窗口的链接。
- **纯链接或 Markdown：** 每行一个链接，或带页面标题的列表。
- **去重：** 可选，相同地址只算一次。

**放飞（Release）：打开链接**
- **任何文本都可以：** 粘贴邮件、聊天记录或笔记，Jay 会找出其中的链接。
- **查看时加载（Load when seen）：** 每个页面等你切换到它的标签页时才加载，默认开启。
- **顺序与分组：** 去重、倒序、随机，或放进同一个标签页分组。
- **搜索其余内容：** 不含链接的行会用你的默认搜索引擎搜索。
- **超过 30 个时再次确认：** Jay 会显示将打开多少标签页，数量多时会再问一次。
- **在网页上：** 选中文字，右键选择 **Open the links in the selection**。

**敲开（Crack）：保存扩展**
- **已安装的扩展：** 列出你已安装的扩展，每个都有 ZIP 和 CRX 按钮，输入即可搜索。下载的是商店当前的版本。
- **在商店页面：** 打开 Chrome 应用商店里的扩展，保存为可以查看的 ZIP，或原始 CRX。也可以粘贴链接或 ID。
- **批量保存：** 粘贴一批商店链接或 ID，或用 Ctrl 和 Shift 选择多行，以同一格式全部保存。Edge 的扩展始终为 CRX。
- **Edge 加载项：** 保存为 CRX。
- **转换文件：** 在你的电脑上把已有的 `.crx` 转为 ZIP。
- 在商店页面也可以使用**右键菜单**。

**小鸟**
- 它吞下链接，从翅膀下放飞链接，还会敲开橡果。开启“减少动态效果”后，它会保持不动。
- 支持浅色和深色。

## 截图

<p align="center">
  <img src=".github/gather-en.webp" alt="Jay 吞下已打开标签页的链接" width="100%">
</p>

<p align="center">
  <img src=".github/release-en.webp" alt="Jay 张开翅膀，链接飞出" width="100%">
</p>

<p align="center">
  <img src=".github/crack-en.webp" alt="Jay 敲开橡果，露出 ZIP 文件" width="100%">
</p>

<p align="center">
  <a href="https://eyver.top/p/jay/"><img src="docs/film-en.jpg" alt="观看视频" width="100%"></a>
  <br><a href="https://eyver.top/p/jay/">▶ 观看视频</a>
</p>

## 安装

<details open>
<summary><b>Chrome、Edge、Brave 及其他 Chromium 浏览器</b></summary>

1. 下载 [**jay.zip**](https://github.com/eyvercc/jay/releases/latest/download/jay.zip)（始终是最新版本），解压到一个会长期保留的文件夹。
2. 打开 `chrome://extensions`（Edge 中为 `edge://extensions`），开启**开发者模式**。
3. 点击**加载已解压的扩展程序**，选择解压后的文件夹。
4. 按 `Alt+J` 或点击小鸟图标。

需要 127 或更高版本。

</details>

<details>
<summary><b>更新</b></summary>

用新 ZIP 中的文件替换文件夹里的文件，然后在 `chrome://extensions` 中点击重新加载。要校验下载的文件，请与同一[版本](https://github.com/eyvercc/jay/releases/latest)中的 `SHA256SUMS.txt` 对比。

</details>

## 使用

| 想要… | 这样做 |
| --- | --- |
| **复制标签页的链接** | `Alt+J` → **Gather** → **Copy links** |
| **复制所有窗口的链接** | 先开启 **All windows** |
| **打开一串链接** | **Release**，粘贴文本，点击 **Open links** |
| **打开网页文字中的链接** | 选中文字，右键 → **Open the links in the selection** |
| **保存已安装的扩展** | **Crack**，点击名称旁的 **ZIP** 或 **CRX** |
| **保存未安装的扩展** | 打开它的商店页面，按 `Alt+J`，点击 **ZIP** 或 **CRX** |
| **把 CRX 转为 ZIP** | **Crack** → **Turn a .crx file into a ZIP** |
| **更改快捷键** | `chrome://extensions/shortcuts` |

## 从源码构建

无需构建：用**加载已解压的扩展程序**加载 `extension` 文件夹即可。测试只需要 Node.js。

```sh
git clone https://github.com/eyvercc/jay.git
cd jay
node --test test/*.test.mjs
```

<details>
<summary><b>目录结构</b></summary>

| 文件夹 | 内容 |
| --- | --- |
| `extension/lib` | 查找链接、读取 CRX 包：纯函数，带测试 |
| `extension/bg` | 后台进程：打开标签页、下载和右键菜单 |
| `extension/popup` | 你看到的面板：浮在页面上方，或以普通弹窗打开 |
| `extension/ui` | 小鸟、声音和字体 |
| `site` | 网站；`node site/build.mjs` 会把它写入 `docs` |

</details>

<details>
<summary><b>权限</b></summary>

| 权限 | 用途 |
| --- | --- |
| `tabs` | 读取标签页的地址和标题，并打开新标签页 |
| `tabGroups` | 为打开的标签页分组命名 |
| `search` | 搜索不是链接的行 |
| `storage` | 在你的电脑上记住选项和粘贴的文本 |
| `management` | 列出已安装的扩展以便保存。Jay 不会停用、更改或删除它们 |
| `activeTab`、`scripting` | 仅在你点击时，把 Jay 显示在当前页面上方 |
| `downloads` | 保存 ZIP 或 CRX |
| `contextMenus` | 右键菜单 |
| `clients2.google.com`、`clients2.googleusercontent.com` | 从 Google 商店获取扩展 |

</details>

## 说明

- **网络：** Jay 没有服务器，也没有统计分析。只有在你保存扩展时才会连接 Google 或 Microsoft 的商店。你打开的页面照常加载。
- **标签页之间没有延迟：** 如果网站因打开过多页面而屏蔽你，请保持 **Load when seen** 开启。
- **搜索会立即加载**，即使开启了 **Load when seen**。
- **某些页面上是方角：** Chrome 不允许扩展进入它自己的页面、新标签页和 Chrome 应用商店。在这些页面，Jay 会以 Chrome 的普通弹窗打开，边角由 Chrome 绘制。
- **是标签页，不是页面内容：** Gather 复制的是标签页的地址，而不是页面里的链接。
- **取决于商店：** 商店不提供的扩展，Jay 无法保存。
- **他人的扩展**保留其自身许可证。保存副本不代表你可以发布它。
- **不会自动更新：** Jay 不在 Chrome 应用商店中。

## 贡献

欢迎报告问题、提出想法和提交修复：请阅读 [CONTRIBUTING.md](CONTRIBUTING.md)。安全漏洞请按 [SECURITY.md](SECURITY.md) 私下报告。

## 许可证

[MIT](LICENSE) © eyvercc

## 致谢

- 灵感来自 [Open Multiple URLs](https://github.com/htrinter/Open-Multiple-URLs)、Copy All URLs (Free) 和 [CRX Extractor/Downloader](https://chromewebstore.google.com/detail/crx-extractordownloader/ajkhmmldknmfjnmeedkbkkojgobmljda)。Jay 的代码从零编写，不包含它们的任何代码。
- 字体：[Gabarito](https://github.com/naipefoundry/gabarito)，[OFL](extension/ui/gabarito-OFL.txt)。
- 网站的玻璃导航栏改编自 tombanaszek1-sketch 的 liquid-glass，[MIT](docs/liquid-glass-LICENSE.txt)。
- 影片音乐：[Kevin MacLeod](https://incompetech.com/music/royalty-free/) 的《The Forest and the Trees》，[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，经过剪辑并混入音效。旁白由 [Qwen3-TTS](https://github.com/QwenLM/Qwen3-TTS) 生成。

## 星标历史

<a href="https://www.star-history.com/?repos=eyvercc%2Fjay&type=date&legend=bottom-right">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=eyvercc/jay&type=date&theme=dark&legend=bottom-right" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=eyvercc/jay&type=date&legend=bottom-right" />
   <img alt="Star History" src="https://api.star-history.com/chart?repos=eyvercc/jay&type=date&legend=bottom-right" />
 </picture>
</a>
