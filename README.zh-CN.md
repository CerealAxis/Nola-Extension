<div align="center">
  <img src="assets/brand/nola-logo.svg" alt="Nola" width="80">
  <h1>Nola 浏览器扩展</h1>
  <p><a href="README.md">English</a> · 简体中文</p>
</div>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-GPL%20v3-blue.svg?style=flat-square" alt="GPL v3"></a>
  <a href="https://nolax.org/zh-CN/download/#addon"><img src="https://img.shields.io/badge/Nola-Download-2DA44E?style=flat-square" alt="下载"></a>
</p>

Nola 浏览器扩展支持 Chrome、Edge 和 Firefox，可翻译网页、选中文本、视频字幕和文档。你可以直接使用在线翻译服务，也可以连接 [Nola Translator 桌面端](https://github.com/CerealAxis/Nola-Translator) 使用本地模型。

## 下载

| 平台 | 下载 |
| :--- | :--- |
| Chrome | [官网](https://nolax.org/zh-CN/download/#addon) |
| Edge | [Edge 加载项](https://microsoftedge.microsoft.com/addons/detail/lacemoffnafcfdjgjgphilmpfdljldgb) · [官网](https://nolax.org/zh-CN/download/#addon) |
| Firefox | [官网](https://nolax.org/zh-CN/download/#addon) |

<details>
<summary>通过开发者模式安装扩展</summary>

1. 下载适用于 Chrome 或 Edge 的 ZIP 压缩包并解压。
2. 打开 `chrome://extensions` 或 `edge://extensions`，开启开发者模式。
3. 点击「加载已解压的扩展程序」，选择包含 `manifest.json` 的文件夹。

</details>

## 社区

<table width="100%">
  <tr>
    <td width="190"><a href="https://discord.gg/6eqXHVMmXD"><img src="https://img.shields.io/badge/CHAT-DISCORD-5865F2?style=for-the-badge&amp;logo=discord&amp;logoColor=white&amp;labelColor=000000" alt="Discord"></a></td>
    <td>在 Discord 提问，和开发者及其他用户交流。</td>
  </tr>
  <tr>
    <td width="190"><a href="https://qm.qq.com/q/XfZ71UEhsk"><img src="https://img.shields.io/badge/CHAT-QQ-0099FF?style=for-the-badge&amp;logo=tencentqq&amp;logoColor=white&amp;labelColor=000000" alt="QQ"></a></td>
    <td>中国大陆专属。</td>
  </tr>
  <tr>
    <td width="190"><a href="https://community.nolax.org"><img src="https://img.shields.io/badge/NOLA-COMMUNITY-1D72E4?style=for-the-badge&amp;labelColor=000000" alt="Nola 官方社区"></a></td>
    <td>到官方社区提交功能建议、反馈问题，或为你想要的功能投票。</td>
  </tr>
  <tr>
    <td width="190"><a href="https://nolax.org/zh-CN/docs"><img src="https://img.shields.io/badge/NOLA-DOCS-1D72E4?style=for-the-badge&amp;labelColor=000000" alt="Nola 文档站"></a></td>
    <td>查看安装指南、功能教程和常见问题。</td>
  </tr>
</table>

## 工作原理

```mermaid
graph LR
    A["网页 · 字幕 · 文档"] --> B["Nola 浏览器扩展"]
    B --> C["在线翻译服务"]
    B --> D["Nola 桌面端本地模型"]
    C --> E["在浏览器中显示译文"]
    D --> E
```

| **翻译服务** | Index-Translate, Microsoft Translator, Google Translate, DeepL, OpenAI, Gemini, Anthropic |
| --- | --- |
| **文档格式** | PDF, EPUB, DOCX, XLSX, PPTX, HTML, TXT, Markdown |
| **支持平台** | Chrome · Edge · Firefox |

## 功能

- **网页翻译**　点击悬浮球开启双语对照，按 `Alt+T` 切回原文。
- **划词翻译**　选中单词或段落，按 `Alt+S` 在当前页面查看译文。
- **视频字幕**　翻译视频已有的字幕轨，在画面上同时显示原文和译文。
- **文档翻译**　左右对照阅读原文与译文，翻译完成后可导出文件。

## 功能演示

<table width="100%">
  <tr>
    <td colspan="2" align="center" valign="top"><strong>网页翻译</strong><br><img src="assets/readme-demos/browser-webpage.gif" alt="网页翻译" width="680"></td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top"><strong>视频字幕翻译</strong><br><img src="assets/readme-demos/browser-video.gif" alt="视频字幕翻译"></td>
    <td width="50%" align="center" valign="top"><strong>文档翻译</strong><br><img src="assets/readme-demos/browser-document.gif" alt="文档翻译"></td>
  </tr>
</table>

### 从源码构建

开发环境使用 Node.js 24 和 npm 11。

```bash
git clone https://github.com/CerealAxis/Nola-Extension.git
cd Nola-Extension
npm ci
npm run build
npm run package
```

## 参与贡献

欢迎提交 Issue 和 Pull Request。

## 参考项目

| 项目 | 许可协议 |
| --- | --- |
| [FluentRead](https://github.com/FluentRead/FluentRead) | [GPL-3.0](https://github.com/FluentRead/FluentRead/blob/main/LICENSE) |

## 许可协议

扩展的原创代码采用 [GPL-3.0-only](LICENSE) 许可协议，原创文档采用 [CC BY-SA 4.0](LICENSE-DOCUMENTATION) 许可协议。

第三方组件与素材沿用各自的许可协议，详见[第三方声明](THIRD_PARTY_NOTICES.md)和[演示素材署名](assets/readme-demos/CREDITS.md)。

Nola 名称、字标和徽标的使用条款见[品牌使用说明](LICENSE-BRAND)。
