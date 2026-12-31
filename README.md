<p align="center"><strong>简体中文</strong> | <a href="./README.en.md">English</a></p>

<div align="center">
  <img src="./public/header.png" alt="onedrive-cf-index-ng" />
  <h3><a href="https://pan.lyc8503.net">onedrive-cf-index-ng</a></h3>
  <p><em>基于 Cloudflare 和 Next.js 构建、fork 自 <a href="https://github.com/spencerwooo/onedrive-vercel-index">onedrive-vercel-index</a> 的 OneDrive 公共目录列表</em></p>

  <img src="https://img.shields.io/badge/OneDrive-2C68C3?style=flat&logo=microsoft-onedrive&logoColor=white" alt="OneDrive" />
  <img src="https://img.shields.io/badge/Cloudflare-f38020?style=flat&logo=Cloudflare&logoColor=white" alt="Cloudflare" />
  <img src="https://img.shields.io/badge/Next.js-black?style=flat&logo=next.js&logoColor=white" alt="Next.js" />
  <a href="./docs/zh-CN/wiki/Home.md"><img src="https://img.shields.io/badge/Documentation-black?style=flat&logo=data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAABmJLR0QA/wD/AP+gvaeTAAABeUlEQVRIie2VwUrDQBCGZ5ZubNmS0Ba9tF6CUqTHpg+g+AhCn8R30DfpM3jRezdHoZJroaBJQ2qgsIEdD7YSsCtJVBTxP87u/t/u7M4swDcLTQNSSseyLFbERCmlPc9LCgF83z/jnE9s294vvk+AJEmesiwbe553awQEQbCXZVnY7/ebjBXa/Ju01jCbzVIA6AwGA7WN1/KT4jg+6vV6TcYYpGlKq9UKiQgAAOr1OnU6HWNKGWPQarWa8/n8GADudwIQ0UJ89QjDEKMoOiEitRm7tm37gnNuPAUiAiJa+VjNNJmIYDgcPiAiAQD4vh9tT1NG5RJdQT8PkFKak/5ZgJTyUgjxPJ1Ob4josArAeMmWZYHrulftdhvX6/X5YrEwPtFKgG63C7ApxEajga7rVvH/BZf8D/hjACJSVRpabj1su+9OgBAiiOM41VqXNtdaw3K5TIUQQT7+rjqllKec84njOAdlAEmSPCqlxqPR6O5DQA70JZ/+t+sFAb2R22dSZ7wAAAAASUVORK5CYII=" alt="Documentation" /></a>
</div>

## 与上游有何不同
- 现在可以免费部署到 Cloudflare Pages！
- 现在还支持 [Docker 部署](./docs/zh-CN/wiki/Docker-Deployment.md)！
- 不再依赖 Upstash 或其他第三方服务
- 我（[@lyc8503](https://github.com/lyc8503)）之后可能会继续维护或改进一些功能

*特别感谢本项目原作者 [@spencerwooo](https://github.com/spencerwooo) 以及所有贡献者*


## 快速了解

使用 onedrive-cf-index-ng，展示、分享、预览并下载*你自己的* OneDrive 中的文件——

- 托管完全免费 💸
- 速度超快 ⚡，响应灵敏 💦
- 不到 15 分钟即可完成搭建 ⏱️
- 高度可定制 ⚒️

🍌 更重要的是，我们颜值很高 (●'◡'●)

## 快速开始

🚀 快速开始：[入门指南](./docs/zh-CN/wiki/Getting-Started.md)。

*如果你喜欢这个项目，不妨点个 Star！* :3

## 在线演示

在线演示：[lyc8503's Fileshare](https://pan.lyc8503.net)。

![demo](./public/demo.png)

## 功能特性

<table>
  <tbody>
    <tr>
      <td>
        <a
          href="https://pan.lyc8503.net/Demo/%F0%9F%93%84Documents"
          >👀 文件预览</a
        >
      </td>
      <td>
        <a
          href="https://pan.lyc8503.net/Demo/%F0%9F%96%BC%EF%B8%8FPictures"
          >💠  列表 / 网格布局</a
        >
      </td>
      <td>
        <a
          href="https://pan.lyc8503.net/Demo/%F0%9F%98%8EAnother%20Private%20Folder%20Password%20123"
          >🎥 视频与音频</a
        >
      </td>
    </tr>
    <tr>
      <td>PDF、EPUB、Markdown、代码、纯文本</td>
      <td>以缩略图方式预览图片和文档</td>
      <td>mp4、mp3 等格式，可在线播放，也可配合 IINA、PotPlayer 等播放器播放，还支持字幕！</td>
    </tr>
    <tr>
      <td>
        <a
          href="https://pan.lyc8503.net/Demo/%F0%9F%93%84Documents"
          >📄 Office 预览</a
        >
      </td>
      <td><a href="https://pan.lyc8503.net/Demo/%F0%9F%93%84Documents">📝 README.md 预览</a></td>
      <td><a href="https://pan.lyc8503.net/Demo/%F0%9F%96%BC%EF%B8%8FPictures">📑 分页</a></td>
    </tr>
    <tr>
      <td>docx、pptx、xlsx 等格式</td>
      <td>还可渲染代码块、使用相对路径链接的图片等</td>
      <td>适用于包含 200 个或更多条目的文件夹</td>
    </tr>
    <tr>
      <td><a href="https://pan.lyc8503.net/Demo/%F0%9F%98%8EAnother%20Private%20Folder%20Password%20123">🔒 受密码保护的文件夹</a></td>
      <td><a href="https://pan.lyc8503.net/Demo">⏬ 多文件下载</a></td>
      <td>🔎 原生搜索</td>
    </tr>
    <tr>
      <td>为路由和文件提供密码保护。<a href="https://ovi.swo.moe/docs/features/protected-folders">详情见此</a></td>
      <td>
        将多个文件或文件夹压缩后下载。
        <a href="https://ovi.swo.moe/docs/features/multi-file-folder-download">详情见此</a>
      </td>
      <td>
        在共享的 OneDrive 文件中搜索（有一些注意事项 🥺）。
        <a href="https://ovi.swo.moe/docs/features/search-for-files-and-folders">详情见此</a>
      </td>
    </tr>
  </tbody>
</table>

……以及更多功能：

- 简化部署流程，无需再手动获取令牌！
- 直接提供原始文件的访问与托管服务……
- 完整支持深色模式、样式与网站自定义……
- 为电子书阅读器提供 OPDS 目录接口：`/api/opds?path=/`

> **注意**：本项目的重点在于展示 OneDrive 中的文件，并让他人能够下载这些文件，同时强调**免费**和**无服务器（serverless）**。如果你有自己的服务器、需要 WebDAV，或使用 OneDrive 以外的云存储服务，请考虑使用 [alist](https://github.com/alist-org/alist)。

## 文档

文档位于仓库的 [`docs/zh-CN/`](./docs/zh-CN/) 目录；部分功能细节仍链接到上游文档。

- [如何开始并完成部署？](./docs/zh-CN/wiki/Getting-Started.md)
- [如何配置……？](./docs/zh-CN/wiki/Configurations.md)
- 某项功能在哪里？
  - [文档 - 受密码保护的文件夹](./docs/zh-CN/wiki/Features.md)
  - [文档 - 多文件与文件夹下载](https://ovi.swo.moe/docs/features/multi-file-folder-download)
  - [文档 - 直接托管文件（图片）](https://ovi.swo.moe/docs/features/hosting-images-directly)
  - [文档 - 搜索文件与文件夹](https://ovi.swo.moe/docs/features/search-for-files-and-folders)
  - [文档 - 加载视频字幕](https://ovi.swo.moe/docs/features/load-video-subtitles)
- [我之前部署过，如何升级到最新版本？](https://ovi.swo.moe/docs/migration/updating-to-latest-version)
- 没有找到解决方案，或遇到了独特的问题？

  **请提交 issue 寻求帮助；提交前请确认你已搜索过现有及已解决的 issue。**

## 真的*无服务器*（免费）吗？

是的！完全免费，而且根本不需要后端服务器。

## 许可证

[MIT](LICENSE)

## 待办事项
- [ ] 文档迁移
- [x] 本地 / Docker 部署支持
- [ ] 代码中遗留的部分 TODO
- [x] 更多测试

<div align="center">
  <img src="./public/footer.png" />
  <em>由 <a href="https://lyc8503.net">lyc8503</a> 与 <a href="https://spencerwoo.com">spencer woo</a> 用 ❤️ 制作</em>
</div>
