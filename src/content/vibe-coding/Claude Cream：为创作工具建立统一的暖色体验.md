---
title: "Claude Cream：为创作工具建立统一的暖色体验"
slug: "claude-cream"
shortTitle: "Claude Cream"
description: "用共享设计 Token 连接 Codex、Cursor、VS Code、Zed、Typora、Obsidian 与 Ghostty，再把 Website 和图像生成收进同一套暖色视觉语言"
summary: "用一套暖色令牌给编辑器和写作工具配色。"
publishedAt: 2026-07-06
topics:
  - "Design System"
  - "CSS"
  - "Theme"
cover: "/images/vibe-coding/claude-cream/cover.webp"
logo: "/images/vibe-coding/claude-cream/logo.webp"
order: 4
featured: true
draft: false
---

Claude Cream 是我给自己做的一套跨工具暖色主题库，覆盖 Codex、Cursor / VS Code、Zed、Typora、Obsidian、Ghostty、Website 和 Image Generation 八类资产。灵感来自 Claude.com：有层次的暖色底、克制的琥珀金，让代码读起来更像纸面印刷，而不是冷冰冰的工业面板。

## 为什么做

我平时看资料、写东西、写代码和敲终端，要在好几个软件里来回切。暗色主题满大街都是，顺眼的亮色却不好找；换个工具，底色、字体、代码高亮和选中态全变了，眼睛总要重新适应。

只给某一个软件换皮肤不顶事。我想要的是不管切到 Codex、编辑器、笔记、终端还是个人站，画布、强调色和排版节奏都还待在同一个工作环境里。

## 几个定下来的规矩

- **暖色打底**：亮色用暖象牙 `#f5f3e9`，暗色用暖炭灰 `#2d2e2d`，避开刺眼的冷白和纯黑
- **琥珀金管状态**：强调色 `#b7791f` 统一表达链接、选中、焦点和交互状态
- **中文读着顺眼**：正文用 PingFang SC，代码用 JetBrains Mono，中英混排和看代码都照顾到
- **八类资产同一种气质**：Codex、Cursor / VS Code、Zed、Typora、Obsidian、Ghostty、Website 和 Image Generation 共用一套视觉约束
- **本地离线就能用**：不依赖付费字体或云端服务，配置跟着本机走

## 用 Token 管一致性，也分清真源边界

`tokens/tokens.json` 是 Codex、Cursor / VS Code、Zed、Typora、Obsidian 和 Ghostty 的唯一真源。Light / Dark 各有 28 个语义色变量，外加五种编辑器模式下的界面状态和语法高亮，各平台再映射成自己的主题格式。

Website 和 Image Generation 我故意拆开管了：

- `themes/website` 存博客色板快照，只管颜色变量，不管布局和组件
- `themes/image-generation` 把 Website 的视觉语言转成编辑插画、个人头像和壁纸的生成规则

这么分完，统一不再靠人脑记色值，边界也清楚：编辑器和终端共享一套 Token，站点色板和出图规则各自写明来源，不用为了形式统一硬塞进同一种配置格式。

## 工具一多，得靠脚本兜底

支持的软件变多以后，光能加载已经不够了。改一次 Token，很容易漏掉一两个工具，浅色和深色字段也会悄悄跑偏。

现在仓库配了无依赖的跨平台校验：

```bash
python3 scripts/validate.py
git diff --check
```

它会查 Token 结构、五种编辑器模式、Codex 导入格式、Ghostty 的 16 色调色板、Typora 文件名，以及主题文件对 Token 的关键映射。文字对比度也一起查，浅色强调字和各模式下的注释都要到 4.5:1 以上。

静态校验替代不了打开真实软件肉眼看，但至少能先把结构、映射和可读性的底线守住。

## 安装别把别人原来的配置弄坏

开源出来以后，我把安装说明也重检了一遍。Ghostty 只复制主题文件，让用户自己把一行主题配置合并进现有文件，不再整份覆盖；Obsidian 用可替换的 Vault 路径；Typora 提醒先保存文档再手动重启。

这些细节在截图里看不出来，但别人照着文档装的时候，会不会踩坑、会不会丢配置，本身就是体验的一部分。

## 当前状态

2026 年 8 月 3 日发了首个稳定版 v1.0.0，八类资产全部齐了，MIT License 开源。Codex 和 Zed 有 Light / Dark，Cursor / VS Code 另外补了 Dark Dimmed、Light High Contrast 和 Dark High Contrast。默认分支后来又微调了 Obsidian 的笔记属性和表格样式。

小红书封面规范和两张概念样图放在预览分支里，沿用 Claude Cream 色板，让封面文案参与构图，并要求在缩略图尺寸下确认文字清楚。

[下载 v1.0.0](https://github.com/kakarrot-dev/claude-cream/releases/tag/v1.0.0) · [查看小红书封面预览](https://github.com/kakarrot-dev/claude-cream/tree/codex/xhs-cover-guidelines#xhs-cover-examples) · [查看 GitHub 仓库](https://github.com/kakarrot-dev/claude-cream)

[阅读更新复盘：Claude Cream 从一套配色长成八类主题资产](/writing/claude-cream-从一套配色长成八类主题资产/)
