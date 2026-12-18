# AGENTS.md — kakarrot.com 协作与工程规范

本仓库是 [kakarrot.com](https://kakarrot.com) 的 Astro 静态博客源码。所有 AI Coding Agent 在修改代码、调整架构或增改内容时，必须遵守以下原则与硬性约定。

---

## 核心文档索引

- **写作与内容标准**：[CONTENT_GUIDE.md](./CONTENT_GUIDE.md)（调性、结构、排版、图片、Logo、16 个规范标签、Slug）
- **视觉与交互规范**：[DESIGN.md](./DESIGN.md)（Quiet Column 3.1 令牌、排版、动效与暗黑模式）
- **仓库概览**：[README.md](./README.md)
- **更新日志**：[Changelog.md](./Changelog.md)

---

## 四条工程原则

### 1. Think Before Coding
- 不做隐性假设，不掩盖困惑，主动摊开取舍。
- 需求存在歧义或多种实现路径时，直接给出推荐方案并确认，不悄悄替用户拍板。
- 有更简单的方案时直说；遇到阻塞立刻说明原因。

### 2. Simplicity First
- 用最少的代码解决当前问题，不做投机性抽象。
- 不加未被要求的功能、配置项或兜底分支；如果 50 行能写清，就不写 200 行。

### 3. Surgical Changes
- 只动与当前任务直接相关的文件与代码，不顺手“美化”无关代码或格式。
- 清理自己引入的孤儿导入/变量/组件；未被引用的历史代码先指出再删。

### 4. Goal-Driven Execution
- 把需求转化为可验证的完成标准，跑通验证命令才算交付。
- 多步任务先给简明计划，每步带明确验证点。

---

## 目录速查

```text
src/
  content.config.ts       Content Collections schema
  content/vibe-coding/    作品页 Markdown（项目名：一句话定位，以 ## 当前状态 结尾）
  content/writing/        文章页 Markdown（No. N: 文章标题，期号唯一，16 个规范标签）
  components/
    layout/               Nav · Footer · SeoHead · ThemeToggle · SocialIcon
    list/                 IndexRow · WorkCard · ArticleRow
    reading/              ArticleNav · TableOfContents · ImagePreview
    search/               SiteSearch
  layouts/                BaseLayout · ProseLayout
  data/works.ts           首页、作品归档、搜索和 RSS 共用的作品筛选与排序
  pages/                  页面路由、标签页、RSS、搜索索引
  styles/global.css       设计令牌与全局样式
public/images/            全站唯一图片目录（vibe-coding/<slug>/、writing/<slug>/）
scripts/check-content.mjs 内容规范自动校验脚本
docs/                     Astro 生产构建输出目录（main 分支推送后由 GitHub Actions 构建发布，勿手改）
```

---

## 硬性维护规则

1. **内容改动必跑校验**：新增或修改任何 `vibe-coding` / `writing` 文章、图片或 schema 后，必须运行：
   ```bash
   npm run check:content && npm run check && npm run build
   ```
2. **核心更新三件套同步**：每次完成核心功能、目录架构或内容规范更新后，必须：
   - **覆盖更新** `README.md`，使其反映当前最新的目录结构、命令与功能；
   - **覆盖更新** `AGENTS.md`，保持目录速查与工程约定不过时；
   - **增量更新** `Changelog.md`，在顶部按日期追加本次变更记录。
3. **禁止破坏构建与发布链路**：不手改 `docs/` 产物；所有外链图片必须本地化进 `public/images/`，不得留外部图床直链。
4. `writing` 和 `vibe-coding` 的源文件直接放在对应栏目目录，文件名为完整的 `title` 加 `.md`，保留期号、空格、大小写及标点。每篇显式填写栏目内唯一的 `slug`。改标题时同步改文件名，保留原 `slug` 和已发布网址。
5. 仅在明确要求迁移作品网址时修改作品 `slug`。同步更新站内链接，在 `astro.config.mjs` 中让旧网址直达新页。构建后核对旧页跳转、新页 canonical、RSS、搜索索引及站点地图。保留历史文章网址和已有图片路径。
6. Vibe Coding 只展示选定的 GitHub 公开项目。更新前核对仓库的公开访问状态与最新 README。用 `featured` 控制已发布作品是否进入首页、作品归档、搜索和 RSS。撤下展示时保留详情页和历史链接，勿改为草稿。
