<div align="center">
  <img src="./public/logo.svg" width="84" alt="Kakarrot Logo" />
  <h1>kakarrot.com</h1>
  <p><b>Quiet Column · AI 产品经理的个人站、写作归档与 Vibe Coding 作品集。</b></p>
  <p>
    <a href="https://kakarrot.com">Website</a> ·
    <a href="https://kakarrot.com/vibe-coding/">Vibe Coding</a> ·
    <a href="https://kakarrot.com/writing/">Writing</a> ·
    <a href="https://kakarrot.com/rss.xml">RSS</a> ·
    <a href="./Changelog.md">Changelog</a>
  </p>
  <a href="https://astro.build"><img src="https://img.shields.io/badge/Astro-7.4-BC52EE?style=flat-square&logo=astro&logoColor=white" alt="Astro 7.4" /></a>
  <a href="https://nodejs.org"><img src="https://img.shields.io/badge/Node-%3E%3D22.23.4-339933?style=flat-square&logo=node.js&logoColor=white" alt="Node >= 22.23.4" /></a>
  <a href="https://pages.github.com"><img src="https://img.shields.io/badge/Deploy-GitHub%20Pages-222222?style=flat-square&logo=github" alt="GitHub Pages" /></a>
  <a href="./DESIGN.md"><img src="https://img.shields.io/badge/Design-Quiet%20Column%203.1-555555?style=flat-square" alt="Quiet Column 3.1" /></a>
</div>

<br/>

<div align="center">
  <img src="./public/images/readme/home-themes.webp" width="960" alt="kakarrot.com 明暗双主题预览" />
</div>

## Sections

| Route | Collection / Source | What it does |
| :--- | :--- | :--- |
| [`/`](https://kakarrot.com/) | `src/pages/index.astro` | 个人简介、归档入口、精选 Vibe Coding 作品与近期文章。 |
| [`/vibe-coding/`](https://kakarrot.com/vibe-coding/) | `src/content/vibe-coding/` | AI 协作做出来的工具、站点与实验，由 frontmatter `order` 与 `logo` 驱动。 |
| [`/writing/`](https://kakarrot.com/writing/) | `src/content/writing/` | 按年份组织的思考、产品复盘与工程笔记，支持 16 个规范标签筛选。 |
| [`/about/`](https://kakarrot.com/about/) | `src/pages/about.astro` | 经历时间线、做事原则与可折叠设备清单。 |
| [`/rss.xml`](https://kakarrot.com/rss.xml) | `src/pages/rss.xml.ts` | 汇集已发布的 Writing 与 Vibe Coding 订阅源。 |
| [`/search.json`](https://kakarrot.com/search.json) | `src/pages/search.json.ts` | 构建时生成的全站搜索索引（`⌘K` / `Ctrl+K`），支持直达二级、三级章节。 |

## Quick Start

需要 **Node.js `>= 22.23.4`** 与 `npm`。

```bash
npm ci
npm run dev          # 本地开发：http://localhost:4321
```

| Command | Description |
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

## Content Workflow

所有内容编写、排版、图片、Logo 与标签均遵循 [CONTENT_GUIDE.md](./CONTENT_GUIDE.md)：

1. **写作调性**：第一人称口语复盘、场景与结论先行、短段落、说人话，参考 [Inkforge 项目复盘](https://kakarrot.com/writing/inkforge-content-workflow/)。
2. **新增内容**：
   - 两个栏目的文件名均为完整的 `title` 加 `.md`，包括期号、空格及标点。每篇在 frontmatter 填写独立的 `slug`。改标题时同步重命名文件，保留原 `slug` 和网址。
   - 作品放 `src/content/vibe-coding/`，标题写作 `项目名：一句话定位`，填写 `cover`、可选 `logo` / `order` / `shortTitle`，以 `## 当前状态` 结尾。
   - 文章放 `src/content/writing/`，标题写作 `No. N: 文章标题`，保留唯一期号。从 16 个规范标签中选 2–4 个，顶部头图通过 `cover` / `coverAlt` 声明。
3. **零外链图片**：新增配图按 frontmatter 的 `slug` 存放在 `public/images/<collection>/<slug>/`（位图 `.webp`，矢量 `.svg`），改标题时无需移动。
4. **自动验收**：运行 `npm run check:content` 确保 0 报错后再提交。

Windows 文件名不能包含文章期号里的半角冒号 `:`。在 Windows 上协作时，请把仓库检出到 WSL 的 Linux 文件系统（如 `~/src/`）。

## Project Structure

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
│   ├── data/                    共享数据（社交链接等）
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

## Design & Stack

全站基于 **Quiet Column 3.1**（见 [DESIGN.md](./DESIGN.md)）：692px 单列阅读外壳、中性灰明暗双主题、1px 细线层级、点击放大图片预览、代码块高亮复制与按需懒加载 Mermaid 图表。

| Layer | Choice |
| :--- | :--- |
| Framework | [Astro 7.4](https://astro.build)（纯静态输出，零前端框架运行时） |
| Styling | Tailwind CSS 4 + `src/styles/global.css` 设计令牌 |
| Fonts | Inter Variable · IBM Plex Mono · Libre Baskerville · Noto Sans SC（自托管） |
| Diagrams | Mermaid（仅在包含图表时客户端懒加载，随明暗主题重绘） |
| Deploy | GitHub Actions → GitHub Pages（`master` 分支自动构建发布） |

## Maintenance Rules

- **核心更新同步**：每次核心更新后，覆盖更新 [README.md](./README.md) 与 [AGENTS.md](./AGENTS.md)，并向 [Changelog.md](./Changelog.md) 增量追加本次变更记录。
- **发布流程**：本地完成 `npm run check:content && npm run check && npm run build` 后推送 `master`，由 [deploy.yml](./.github/workflows/deploy.yml) 自动部署至 [kakarrot.com](https://kakarrot.com)。

## License

源码与站点原创内容版权归作者所有，未经许可请勿复制整站用于商业用途。第三方依赖遵循各自开源许可证。
