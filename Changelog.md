# Changelog

记录 [kakarrot.com](https://kakarrot.com) 的重要功能、内容工程与架构更新。每次核心更新后按时间倒序增量追加。

## 2026-12-18

### StemScore 与《夜曲》
- 新增 [StemScore 作品页](https://kakarrot.com/vibe-coding/stemscore/)和 [No. 41 开发复盘](https://kakarrot.com/writing/stemscore-kick-and-bass/)，用《夜曲》的 10 个段落和 16 条分轨演示 Codex 听辨、本地分轨和循环试听。

## 2026-12-17

### GitHub 公开项目
- 按最新 README 重写 Inkshade、RepoPress、Agent Atlas 和 Tampermonkey Scripts，新增 Lumenvale · 微光谷与 Claude Code Skills。补充主题对照图和字体试读图。
- 首页、Vibe Coding 归档、搜索和 RSS 统一收录这 6 个项目，取消首页 5 项上限。其余作品保留详情原址及复盘链接。

## 2026-12-16

### 作品名称与入口
- 更新 Inkshade、Inkvault、RepoPress、Agent Atlas 和 Wukong · 悟空的项目页、复盘文章与 GitHub 链接。RepoPress 在 Codex 与 Claude Code 中分别通过 `$repopress` 和 `/repopress` 调用。
- [Inkshade](https://kakarrot.com/vibe-coding/inkshade/)、[Inkvault](https://kakarrot.com/vibe-coding/inkvault/)、[RepoPress](https://kakarrot.com/vibe-coding/repopress/) 和 [Agent Atlas](https://kakarrot.com/vibe-coding/agent-atlas/) 的作品页改用同名网址。旧网址保留静态跳转，历史文章网址和已有图片路径不变。

### 网站发布分支
- 默认分支改为 `main`。GitHub Actions 在推送到 `main` 后执行校验、构建和 GitHub Pages 部署。

## 2026-12-15

### Vibe Coding 作品更新
- 依据本地项目的当前用法更新 8 篇作品介绍。AI PM Workbench 更名为“案头”，保留原网址 `/vibe-coding/ai-pm-workbench/`、发布日期和排序。
- 更新项目标识，为 Obsidian Wiki 和《AI Agent 产品经理实战》补齐 Logo。README 增加明暗流程图和作品维护入口。

## 2026-12-09

### 内容文件名与标题
- 39 篇文章和 10 个作品的 Markdown 文件名统一为完整标题加 `.md`，保留期号、空格、大小写和标点。每篇都显式填写原有的 `slug`，文章网址、作品网址与 RSS 链接保持不变。
- [内容规范](./CONTENT_GUIDE.md) 收录了两个栏目的命名示例。改标题时同步重命名文件，配图路径保持不变。部署前运行 `check:content` 校验文件名与标题一致、期号和栏目内的 `slug` 唯一。

## 2026-12-08

### 内容工程与标准化
- 新增 [CONTENT_GUIDE.md](./CONTENT_GUIDE.md)，统一 `vibe-coding` 与 `writing` 的口语化写作调性、章节骨架、排版标点、插图与 Logo 规范。
- 新增 `scripts/check-content.mjs`（`npm run check:content`），自动校验外链图片、占位 `alt`、非法标签、章节 `---`、H2 编号、中文引号及 `vibe-coding` 必填字段。
- 升级 `src/content.config.ts`：`vibe-coding` 新增 `logo`、`shortTitle`、`order` 字段；`writing` 新增 `cover`、`coverAlt` 字段。
- 首页与 `/vibe-coding/` 归档页移除硬编码项目数组，改为由 frontmatter `featured`、`order`、`logo` 动态驱动；无 `logo` 时回退为极简文档线图标。
- `writing` 详情页接入 `ProseLayout` 的 `hero` 槽位，统一渲染 `cover` 头图。
- 全量治理 10 篇 `vibe-coding` 与 38 篇 `writing`：
  - 本地化全部外部 Logo、书封与魔兽插件截图，将 `src/assets/writing/` 统一迁入 `public/images/writing/`，并清理未引用冗余源图。
  - 98 个碎片标签收敛至 16 个规范标签词表。
  - 全量去除 H2 数字编号与章节 `---` 分割线，统一正文中文弯引号 `“”`。
  - 统一 `vibe-coding` 标题为全角冒号格式，补齐 `## 当前状态` 跨栏目复盘文章互链。
  - 参照 Inkforge 口语基线与 `CONTENT_GUIDE.md`，完成全站 9 篇 `vibe-coding` 与 37 篇 `writing` 的口语化润色重写。

### 目录与文档重构
- 将 `src/components/` 按职责拆分为 `layout/`、`list/`、`reading/`、`search/` 四个子目录，移除 `ArticleCard`、`Logo`、`ProjectCard` 三个未使用组件。
- 参照 `tw93/Waza` 格式重构 [README.md](./README.md)，新增 [Changelog.md](./Changelog.md)，并在 [AGENTS.md](./AGENTS.md) 固化核心更新后的文档同步规则。

## 2026-12-04

- 发布《No. 37: 我在魔兽世界无限服玩两个侏儒》，并优化正文图片点击放大预览体验。

## 2026-11-25

- 发布《No. 36: 我又把“全部文章”放回了首页》，复盘 Quiet Column 改版与站点审查实践。

## 2026-11-24

- 首页补充“全部文章”与“全部作品”归档入口。
- 文章详情页新增发布/更新日期与四节以上的折叠目录（TOC）。
- 写作归档页按文章数优先展示常用标签，其余收进“更多标签”。
- 站内搜索支持展示完整命中结果，并优化移动端窄屏排版。

## 2026-11-20

- 落地 Quiet Column 3.1 设计规范（[DESIGN.md](./DESIGN.md)），同步全站中性灰明暗主题令牌。
- 补齐 9 个 Vibe Coding 作品介绍与原型状态说明。

## 2026-11-12

- 精简博客页面结构，完善 `AGENTS.md` 与 `CLAUDE.md` 协作规范。
