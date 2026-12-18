# 内容与写作规范（CONTENT_GUIDE）

这份文档约束本站 `vibe-coding` 和 `writing` 两个栏目的写作调性、结构骨架、格式排版、插图与 Logo 插入方式，以及元数据标准。配套自动校验命令：`npm run check:content`。

---

## 1. 写作调性与口语偏好

以 [Inkforge 项目页](/vibe-coding/inkforge/) 和 [《我为什么把创作流程做成了 Inkforge》](/writing/inkforge-content-workflow/) 为基线，全站坚持**第一人称个人博客的口语复盘感**：

- **说人话，不端着**：像跟同行朋友聊天复盘，不用“赋能、抓手、闭环、范式转移、生态矩阵”这类汇报黑话。
- **场景和结论先行**：开头直接抛真实踩坑、具体数字或当时的困惑，不写“随着 AI 时代的到来……”这类背景铺垫。
- **短段落，有呼吸感**：一段尽量控制在 2–4 句，每段只讲一个意思；能用自然口语讲顺的地方，不强行堆砌“第一、第二、第三”的列表八股。
- **用真实取舍代替空泛总结**：写清楚当初为什么删掉某个功能、改了哪条边界、具体省了什么或踩了什么坑；宁可给一个带数字的真案例，不写三段正确但无用的大道理。
- **收尾利落**：讲完就停，不做鸡汤式升华；如涉及站内关联项目或复盘文，在文末给一条清晰互链即可。

---

## 2. 两类栏目定位与标准骨架

### 文件名、标题与永久链接

文章和作品直接放在各自栏目目录。复制 frontmatter 中完整的 `title` 作为文件名，再加 `.md`。期号、空格、大小写、引号、全角和半角标点都要逐字保留。作品有 `shortTitle` 时，文件名仍取完整的 `title`。

| 栏目 | 文件名（完整标题 + 扩展名） | frontmatter 的 `slug` |
| --- | --- | --- |
| writing | `No. 38: 我为什么把创作流程做成了 Inkforge.md` | `inkforge-content-workflow` |
| vibe-coding | `Inkforge：小红书和 X 的自媒体工坊.md` | `inkforge` |

每篇都必须显式填写栏目内唯一的 `slug`，它是永久链接 `/<collection>/<slug>/` 的最后一段。新内容建议用简短的英文 kebab-case（如 `inkforge-content-workflow`）。已发布内容沿用原网址中的 `slug`，历史中文地址也保留。比如《用户注册那些事》继续使用 `slug: "用户注册那些事"`。

改标题时同步重命名文件，保持 `slug` 和图片路径不变。Windows 文件名不能包含文章期号中的半角冒号 `:`。在 Windows 上使用 WSL 时，应将仓库检出到 Linux 文件系统（如 `~/src/`），避开 `/mnt/c/`。

**作品网址迁移是例外。** 明确迁移作品网址时，更新作品的 `slug` 和指向它的站内链接，在 [Astro 配置](./astro.config.mjs) 的 `redirects` 中把旧网址指向新页。历史文章的 `slug` 和已有图片路径保持不变。构建后检查新页的 canonical、RSS、搜索索引和站点地图，并确认旧页能跳转。

### 2.1 `vibe-coding`（作品页）

- **定位**：给读者快速看懂“这是什么、为什么做、现在能用吗、去哪看代码”。
- **收录**：挑选访客可在 GitHub 直接访问的项目，按最新 README 核对用途、示例和限制。公开仓库的许可各有不同，介绍中按项目声明表述。
- **展示**：`featured: true` 且 `draft: false` 的作品进入首页、作品归档、搜索和 RSS。历史作品要保留原网址时，只把 `featured` 改为 `false`。
- 作品标题采用 `项目名：一句话定位`，中间用全角冒号，两侧不加空格。可选的 `shortTitle` 填项目简称，供首页展示。
- **Frontmatter 规范**：
  ```yaml
  ---
  title: "RepoPress：规划仓库目录，起草项目文档"
  slug: "repopress"
  shortTitle: "RepoPress"      # 可选，首页精简展示用
  description: "一两句说清项目做什么、解决什么问题"
  summary: "列表页展示的一句话简介（建议 25 字以内）"
  publishedAt: 2026-12-16
  topics:
    - "Agent Skills"
    - "Vibe Coding"
  cover: "/images/vibe-coding/repo-docs/cover.webp"
  logo: "/images/vibe-coding/repo-docs/logo.svg" # 可选，有独立标志时填写
  order: 2                                      # 可选，数字越小越靠前，未填按发布时间倒序
  featured: true
  draft: false
  ---
  ```
- **推荐正文骨架**：
  1. **导语**（1 段）：直截了当说清这是什么东西、帮自己解决什么日常问题。
  2. **主体章节**（2–4 个语义 H2）：按需展开“为什么做 / 关键取舍 / 核心用法或模块 / 技术基线”。
  3. **`## 当前状态`**（必填结尾）：交代哪些已经跑通、哪些还在原型阶段，并在末尾附上 GitHub 仓库链接与对应的 `/writing/` 复盘文章链接（如有）。

### 2.2 `writing`（写作页）

- **定位**：记录真实思考、产品判断、工程实践与个人备忘。
- 文章标题采用 `No. N: 文章标题`，期号用不带前导零的正整数，半角冒号后留一个半角空格。新文章取当前最大期号加一，已发布文章保留原编号。
- **Frontmatter 规范**：
  ```yaml
  ---
  title: "No. 38: 我为什么把创作流程做成了 Inkforge"
  slug: "inkforge-content-workflow"
  description: "一两句概括核心问题与结论，用于列表摘要和 SEO"
  publishedAt: 2026-12-08
  updatedAt: 2026-12-10 # 可选，有实质性修订时填写
  cover: "/images/writing/inkforge-content-workflow/cover.webp" # 可选，顶部头图
  coverAlt: "对头图画面的简短描述"          # 可选
  tags:
    - "Vibe Coding"
    - "Agent Skills"
  featured: false
  draft: false
  ---
  ```
- **规范标签词表（固定 16 个，严禁随意新增）**：
  - **AI 与工程**：`AI Agent`、`AI 产品经理`、`Vibe Coding`、`Agent Skills`、`AI 工程`、`生成式 AI`
  - **产品与内容**：`产品设计`、`数据分析`、`用户增长`、`内容创作`
  - **工具与站点**：`设计系统`、`前端`、`知识管理`、`效率工具`、`个人博客`
  - **游戏**：`魔兽世界`
  - 每篇文章选择 **2–4 个** 最贴切的标签。

---

## 3. 格式与排版硬规范

1. **标题层级**：正文从 `##`（H2）开始，禁止在正文里使用 `#`（H1）；尽量保持扁平，必要时最多用到 `###`（H3）。
2. **H2 不加序号**：统一使用纯语义标题（如 `## 为什么把确认减到两步`），**禁止** `## 1. xxx`、`## 一、xxx` 等数字/中文编号。
3. **不手写章节分割线**：[ProseLayout.astro](src/layouts/ProseLayout.astro) 已自动为每个 H2 注入细线（`.hairline`），正文章节之间**禁止**插入 `---` 分割线。
4. **中文标点统一**：正文中文引用统一使用**中文弯引号 `“”`**（与引用卡片自动生成的 `“”` 保持一致），不使用英文直引号 `""` 或直角引号 `「」`。代码块、行内代码与 HTML 属性不受此限。
5. **中英文混排**：中文与英文单词、数字之间留一个半角空格（如 `用 4 个 Agent Skill`）。

---

## 4. 插图与 Logo 规范

1. **零外链图片**：所有插图、封面、Logo 必须本地化存放在仓库中，禁止直接引用 GitHub Raw、知乎或其他外部图床 URL。
2. **统一存放路径**：新增配图放进 `public/images/<collection>/<slug>/`，目录名取 frontmatter 的 `slug`。改标题时保留已有的图片目录和引用路径。
   - 封面：`cover.webp`（推荐 `1600×1000`）
   - Logo：`logo.webp` 或 `logo.svg`
   - 正文配图：语义化英文文件名，位图统一转 `.webp`，矢量用 `.svg`
3. **Logo 插入方式**：
   - `vibe-coding` 的 Logo **只通过 frontmatter 的 `logo` 字段声明**，由首页和 `/vibe-coding/` 列表页统一渲染在图标框中（无 `logo` 时自动回退为极简文档线）。
   - **禁止**在作品详情页正文里手写 `<p align="center"><a ...><img ...></a></p>` 或重复插入外部 Banner。
4. **头图与正文插图**：
   - 文章顶部头图一律走 frontmatter 的 `cover` + `coverAlt` 字段，由模板在 `slot="hero"` 统一渲染。
   - 正文插图一律使用标准 Markdown 语法 `![有意义的画面描述](/images/...)`，`alt` 不能为空，也不得写 `img`、`image`、`图片` 等占位词。
   - 仅多图并排等特殊排版（如双书封 `.book-cover-grid`）允许使用带明确类名的 `<div class="...">` 容器。

---

## 5. 发布前自检

每次新增或修改文章后，执行以下命令确保 0 违规、可构建：

```bash
npm run check:content && npm run check && npm run build
```
