---
title: "Inkshade：让代码、笔记和终端共享一套配色"
slug: "inkshade"
shortTitle: "Inkshade"
description: "我把暖象牙和炭灰两套配色做成了 Codex、Cursor、VS Code、Zed、Typora、Obsidian 和 Ghostty 主题。每款都能单独安装，离线使用。"
summary: "给七款应用换上暖象牙和炭灰主题。"
publishedAt: 2026-07-06
topics:
  - "设计系统"
  - "CSS"
  - "Theme"
cover: "/images/vibe-coding/claude-cream/cover.webp"
logo: "/images/vibe-coding/claude-cream/logo.svg"
order: 1
featured: true
draft: false
---

我查资料用 Obsidian，写稿用 Typora，跑命令又得切到 Ghostty。以前每换一次窗口，眼睛就得重新适应一遍底色。后来我给它们做了同一套主题，白天用暖象牙，晚上换炭灰。

## 先看一行做过标记的字

下面是同一篇笔记在两种配色下的样子。看第二段，“值得回看的句子”是我之前做的标记，“选择一段原文”是鼠标刚选中的文字。两块颜色挨得这么近，写稿时得一眼分清。

![同一篇 Obsidian 笔记的明暗对照，展示高亮、选区、引用、代码块和表格](/images/vibe-coding/claude-cream/obsidian-reading-preview.webp)

再看第一段的链接。浅色模式下，琥珀色 `#b7791f` 用在光标上挺醒目，放进一行小字里就有点淡。我把正文链接单独压深到 `#8a5a12`，换到炭灰底上再提亮。具体色值都放在[这份色板](https://github.com/kakarrot-dev/inkshade/blob/main/tokens/tokens.json)里。

## 挑一个常用的工具装

我会从每天打开次数最多的那个应用试起。用 Codex，可以在外观设置里分别导入浅色和深色主题。用 Cursor 或 VS Code，除了常规明暗两款，还能选柔和深色和两款高对比主题。

用 Ghostty 的话，复制两份终端色板，在自己的配置里指定明暗主题就行。仓库里的完整配置还改了快捷键和剪贴板行为，只想换颜色的话，保留你原来的设置。

## 当前状态

七款应用的主题都可以从 GitHub 下载。想自己改配色，可以跟着[色值映射指南](https://github.com/kakarrot-dev/inkshade/blob/main/tokens/README.md)，把改动同步到常用的工具里。早期的网站色板、插画、头像和壁纸模板保留在 [v1.0.0](https://github.com/kakarrot-dev/inkshade/blob/v1.0.0/README.zh-CN.md)。

[查看 GitHub 仓库](https://github.com/kakarrot-dev/inkshade) · [按应用安装](https://github.com/kakarrot-dev/inkshade/blob/main/README.zh-CN.md#安装) · [查看五种编辑器配色](https://github.com/kakarrot-dev/inkshade/blob/main/README.zh-CN.md#检查主题)

[阅读最初的设计复盘](/writing/claude-cream-温暖编辑设计系统搭建实录/) · [阅读《Inkshade 从一套配色长成八类主题资产》](/writing/claude-cream-从一套配色长成八类主题资产/)
