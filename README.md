<div align="center">
  <img src="public/images/vibe-coding/kakarrot-website/logo.svg" width="88" height="88" alt="Kakarrot Logo" />
  <h1>kakarrot.com</h1>
  <p><b>我的个人博客，记录 AI 产品的开发过程、项目近况和设计取舍。</b></p>
  <p>
    <a href="https://astro.build"><img src="https://img.shields.io/badge/Astro-7.4-b7791f?style=flat-square&amp;labelColor=403d36" alt="Astro 7.4" /></a>
    <a href="https://nodejs.org"><img src="https://img.shields.io/badge/Node-%3E%3D22.23.4-2c6f75?style=flat-square&amp;labelColor=403d36" alt="Node.js 22.23.4 或更新版本" /></a>
    <a href="./DESIGN.md"><img src="https://img.shields.io/badge/Design-Quiet%20Column%203.1-29271d?style=flat-square&amp;labelColor=403d36" alt="Quiet Column 3.1" /></a>
    <a href="./.github/workflows/deploy.yml"><img src="https://img.shields.io/badge/Deploy-GitHub%20Pages-4b6f3d?style=flat-square&amp;labelColor=403d36" alt="GitHub Pages" /></a>
  </p>
  <p>
    <a href="https://kakarrot.com/">首页</a> ·
    <a href="https://kakarrot.com/vibe-coding/">Vibe Coding</a> ·
    <a href="https://kakarrot.com/writing/">Writing</a> ·
    <a href="https://kakarrot.com/rss.xml">RSS</a> ·
    <a href="./Changelog.md">更新日志</a>
  </p>
</div>

<br/>

<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/images/readme/banner-dark.svg" />
    <img src="public/images/readme/banner-light.svg" width="1000" alt="搜索关键词，浏览作品，再沿着作品页的链接阅读开发复盘" />
  </picture>
</div>

## 从哪里开始

[Vibe Coding](https://kakarrot.com/vibe-coding/) 收录我在 GitHub 上公开的工具、主题和教程。比如 [Inkshade](https://kakarrot.com/vibe-coding/inkshade/) 可以对比明暗主题、找到安装指南。想知道同一套配色怎么用到不同工具里，可以接着读 [Writing 里的设计复盘](https://kakarrot.com/writing/claude-cream-从一套配色长成八类主题资产/)。

| 入口 | 源文件或目录 | 用途 |
| :--- | :--- | :--- |
| [`/`](https://kakarrot.com/) | `src/pages/index.astro` | 个人简介、归档入口、精选 Vibe Coding 作品与近期文章。 |
| [`/vibe-coding/`](https://kakarrot.com/vibe-coding/) | `src/content/vibe-coding/` | 与首页展示同一组 GitHub 公开项目，按 `order` 排列。 |
| [`/writing/`](https://kakarrot.com/writing/) | `src/content/writing/` | 按年份组织的思考、产品复盘与工程笔记，支持 16 个规范标签筛选。 |
| [`/about/`](https://kakarrot.com/about/) | `src/pages/about.astro` | 经历时间线、做事原则与可折叠设备清单。 |
| [`/rss.xml`](https://kakarrot.com/rss.xml) | `src/pages/rss.xml.ts` | 汇集已发布的 Writing 与 Vibe Coding 订阅源。 |
| [`/search.json`](https://kakarrot.com/search.json) | `src/pages/search.json.ts` | 构建时生成的全站搜索索引（`⌘K` / `Ctrl+K`），支持直达二级、三级章节。 |

## 本地预览

**Windows 用户请先在 WSL 的 Linux 文件系统里克隆仓库**（如 `~/src/`）。文章期号里的半角冒号 `:` 不能用于 Windows 文件名。

需要 **Node.js `>= 22.23.4`** 与 `npm`。首次预览时，先克隆仓库并进入项目目录。

```bash
git clone https://github.com/kakarrot-dev/kakarrot-dev.github.io.git
cd kakarrot-dev.github.io
```

在仓库根目录安装依赖并启动本地服务器。

```bash
npm ci
npm run dev          # 本地开发：http://localhost:4321
```

| 命令 | 用途 |
| :--- | :--- |
| `npm run dev` | 启动本地开发服务器 |
| `npm run check:content` | 校验 `vibe-coding` 与 `writing` 是否符合 [CONTENT_GUIDE.md](./CONTENT_GUIDE.md) |
| `npm run check` | 运行 Astro 与 TypeScript 类型检查 |
| `npm run build` | 生产构建并输出静态站点到 `docs/` |
| `npm run preview` | 本地预览 `docs/` 构建产物 |

发稿或提交前的标准验证命令：

```bash
npm run check:content && npm run check && npm run build
```

## 更新作品和文章

更新作品时，先核对 GitHub 公开访问状态、最新 README 和当前可用功能，再更新简介、操作示例和状态。`summary` 用于列表和搜索索引，`description` 用于详情页和 RSS。完整字段见 [内容规范](./CONTENT_GUIDE.md)。

首页、作品归档、搜索和 RSS 通过 [`getFeaturedWorks()`](./src/data/works.ts) 收录 `featured: true` 且已发布的作品。停止展示时将 `featured` 设为 `false`，保留详情原址和复盘链接。公开访问与使用许可分别核对，各项目的授权范围以仓库声明为准。

1. **写作调性**：第一人称口语复盘、场景与结论先行、短段落、说人话，参考 [Inkforge 项目复盘](https://kakarrot.com/writing/inkforge-content-workflow/)。
2. **新增内容**：
   - 两个栏目的文件名均为完整的 `title` 加 `.md`，包括期号、空格及标点。每篇在 frontmatter 填写独立的 `slug`。改标题时同步重命名文件，保留原 `slug` 和网址。确需迁移作品网址时，更新站内链接，并在 [Astro 配置](./astro.config.mjs) 中保留旧网址跳转。
   - 作品放 `src/content/vibe-coding/`，标题写作 `项目名：一句话定位`，填写 `cover`、可选 `logo` / `order` / `shortTitle`，以 `## 当前状态` 结尾。
   - 文章放 `src/content/writing/`，标题写作 `No. N: 文章标题`，保留唯一期号。从 16 个规范标签中选 2–4 个，顶部头图通过 `cover` / `coverAlt` 声明。
3. **零外链图片**：新增配图按 frontmatter 的 `slug` 存放在 `public/images/<collection>/<slug>/`（位图 `.webp`，矢量 `.svg`），改标题时无需移动。
4. **自动验收**：运行 `npm run check:content` 确保 0 报错后再提交。

## 仓库结构

```text
.
├── src/
│   ├── content.config.ts        Content Collections schema
│   ├── content/
│   │   ├── vibe-coding/         Vibe Coding 作品（Markdown）
│   │   ├── writing/             博客文章（Markdown）
│   │   └── projects/            历史项目归档（已重定向至 /vibe-coding/）
│   ├── components/
│   │   ├── layout/              Nav · Footer · SeoHead · ThemeToggle · SocialIcon
│   │   ├── list/                IndexRow · WorkCard · ArticleRow
│   │   ├── reading/             ArticleNav · TableOfContents · ImagePreview
│   │   └── search/              SiteSearch（⌘K 全站搜索）
│   ├── layouts/                 BaseLayout · ProseLayout
│   ├── pages/                   页面路由、标签归档、RSS、搜索索引
│   ├── data/                    社交链接与作品筛选、排序
│   └── styles/global.css        Quiet Column 3.1 设计令牌与全局样式
├── public/                      静态资源（CNAME、favicon、logo、images/）
├── scripts/
│   └── check-content.mjs        内容规范自动校验脚本
├── docs/                        GitHub Pages 构建产物（勿手改）
├── CONTENT_GUIDE.md             写作偏好、排版、图片、Logo 与标签规范
├── DESIGN.md                    Quiet Column 3.1 视觉与交互设计规范
├── Changelog.md                 站点核心更新日志（增量维护）
├── AGENTS.md                    AI Coding Agent 协作与维护规范
└── CLAUDE.md                    Claude Code 入口（指向 AGENTS.md）
```

## 设计与技术选型

站点使用 [Quiet Column 3.1](./DESIGN.md) 的 692px 单列布局和中性灰明暗主题，支持放大图片、复制代码和按需加载 Mermaid 图表。项目标识和本页流程图使用 [Inkshade](https://github.com/kakarrot-dev/inkshade/blob/main/tokens/tokens.json) 配色。

![kakarrot.com 最新首页的浅色与深色预览](public/images/readme/home-themes.webp)

| 层级 | 选型 |
| :--- | :--- |
| Framework | [Astro 7.4](https://astro.build)（纯静态输出，零前端框架运行时） |
| Styling | Tailwind CSS 4 + `src/styles/global.css` 设计令牌 |
| Fonts | Inter Variable · IBM Plex Mono · Libre Baskerville · Noto Sans SC（自托管） |
| Diagrams | Mermaid（仅在包含图表时客户端懒加载，随明暗主题重绘） |
| Deploy | GitHub Actions → GitHub Pages（`main` 分支自动构建发布） |

## 维护与发布

- **核心更新同步**：每次核心更新后，覆盖更新 [README.md](./README.md) 与 [AGENTS.md](./AGENTS.md)，并向 [Changelog.md](./Changelog.md) 增量追加本次变更记录。
- **发布流程**：本地完成 `npm run check:content && npm run check && npm run build` 后推送 `main`，由 [deploy.yml](./.github/workflows/deploy.yml) 自动部署至 [kakarrot.com](https://kakarrot.com)。

## 许可

源码与站点原创内容版权归作者所有，未经许可请勿复制整站用于商业用途。第三方依赖遵循各自开源许可证。
