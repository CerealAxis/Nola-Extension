<div align="center">
  <img src="assets/brand/nola-logo.svg" alt="Nola" width="80">
  <h1>Nola Extension</h1>
  <p>English · <a href="README.zh-CN.md">简体中文</a></p>
</div>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-GPL%20v3-blue.svg?style=flat-square" alt="GPL v3"></a>
  <a href="https://nolax.org/download/#addon"><img src="https://img.shields.io/badge/Nola-Download-2DA44E?style=flat-square" alt="Download"></a>
</p>

Nola Extension translates web pages, selected text, video captions and documents in Chrome, Edge and Firefox. You can use a translation service directly or connect to [Nola Translator](https://github.com/CerealAxis/Nola-Translator) to run models locally.

## Download

| Platform | Download |
| :--- | :--- |
| Chrome | [Official site](https://nolax.org/download/#addon) |
| Edge | [Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/lacemoffnafcfdjgjgphilmpfdljldgb) · [Official site](https://nolax.org/download/#addon) |
| Firefox | [Official site](https://nolax.org/download/#addon) |

<details>
<summary>Install the extension in developer mode</summary>

1. Download the Chrome or Edge ZIP and extract it.
2. Open `chrome://extensions` or `edge://extensions` and turn on developer mode.
3. Click **Load unpacked** and select the folder containing `manifest.json`.

</details>

## Community

<table width="100%">
  <tr>
    <td width="190"><a href="https://discord.gg/6eqXHVMmXD"><img src="https://img.shields.io/badge/CHAT-DISCORD-5865F2?style=for-the-badge&amp;logo=discord&amp;logoColor=white&amp;labelColor=000000" alt="Discord"></a></td>
    <td>Ask questions and talk with developers and other users on Discord.</td>
  </tr>
  <tr>
    <td width="190"><a href="https://qm.qq.com/q/XfZ71UEhsk"><img src="https://img.shields.io/badge/CHAT-QQ-0099FF?style=for-the-badge&amp;logo=tencentqq&amp;logoColor=white&amp;labelColor=000000" alt="QQ"></a></td>
    <td>For users in mainland China.</td>
  </tr>
  <tr>
    <td width="190"><a href="https://community.nolax.org"><img src="https://img.shields.io/badge/NOLA-COMMUNITY-1D72E4?style=for-the-badge&amp;labelColor=000000" alt="Nola Community"></a></td>
    <td>Suggest features, report issues, or vote for ideas in the official community.</td>
  </tr>
  <tr>
    <td width="190"><a href="https://nolax.org/en/docs"><img src="https://img.shields.io/badge/NOLA-DOCS-1D72E4?style=for-the-badge&amp;labelColor=000000" alt="Nola Docs"></a></td>
    <td>Find installation guides, feature tutorials, and answers to common questions.</td>
  </tr>
</table>

## How It Works

```mermaid
graph LR
    A["Web page · Captions · Document"] --> B["Nola Extension"]
    B --> C["Online translation service"]
    B --> D["Local models in Nola Translator"]
    C --> E["Translation in the browser"]
    D --> E
```

| **Providers** | Index-Translate, Microsoft Translator, Google Translate, DeepL, OpenAI, Gemini, Anthropic |
| --- | --- |
| **Document formats** | PDF, EPUB, DOCX, XLSX, PPTX, HTML, TXT, Markdown |
| **Platforms** | Chrome · Edge · Firefox |

## Features

- **Web pages** — Click the floating button to read a page in two languages. Press `Alt+T` to switch back to the original.
- **Selected text** — Select a word or passage and press `Alt+S` to translate it without leaving the page.
- **Video captions** — Translate an existing subtitle track and show both languages over the video.
- **Documents** — Read the original and translation side by side, then export the translated file.

## Demos

<table width="100%">
  <tr>
    <td colspan="2" align="center" valign="top"><strong>Web page translation</strong><br><img src="assets/readme-demos/browser-webpage.gif" alt="Web page translation" width="680"></td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top"><strong>Video captions</strong><br><img src="assets/readme-demos/browser-video.gif" alt="Video captions"></td>
    <td width="50%" align="center" valign="top"><strong>Document translation</strong><br><img src="assets/readme-demos/browser-document.gif" alt="Document translation"></td>
  </tr>
</table>

### Build from source

The development environment uses Node.js 24 and npm 11.

```bash
git clone https://github.com/CerealAxis/Nola-Extension.git
cd Nola-Extension
npm ci
npm run build
npm run package
```

## Contributing

Issues and pull requests are welcome.

## Reference Projects

| Project | License |
| --- | --- |
| [FluentRead](https://github.com/FluentRead/FluentRead) | [GPL-3.0](https://github.com/FluentRead/FluentRead/blob/main/LICENSE) |

## License

The original extension code is licensed under [GPL-3.0-only](LICENSE). The original documentation is licensed under [CC BY-SA 4.0](LICENSE-DOCUMENTATION).

Third-party components and assets retain their respective licenses. See [Third-Party Notices](THIRD_PARTY_NOTICES.md) and [demo credits](assets/readme-demos/CREDITS.md).

The Nola name, wordmark and logos are covered separately by the [brand usage notice](LICENSE-BRAND).
