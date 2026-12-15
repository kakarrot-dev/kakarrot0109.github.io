---
title: "Claude Cream：为创作工具建立统一的暖色体验"
slug: "claude-cream"
shortTitle: "Claude Cream"
description: "一套暖象牙和琥珀金配色，分别做成 Codex、编辑器、写作工具和终端主题。仓库也收录了网站色板与插画生成规范。"
summary: "给编辑器、笔记和终端配一套暖色明暗主题。"
publishedAt: 2026-07-06
topics:
  - "设计系统"
  - "CSS"
  - "Theme"
cover: "/images/vibe-coding/claude-cream/cover.webp"
logo: "/images/vibe-coding/claude-cream/logo.svg"
order: 4
featured: true
draft: false
---

在 Obsidian 查完资料，切到 Typora 写稿，再打开 Ghostty 跑命令，光是这几步，眼睛就得适应三套底色。我想换工具的时候，底色、字号和代码高亮还能看着眼熟，于是给自己做了 Claude Cream。

## 同样是琥珀色，链接要深一点

浅色画布用暖象牙 `#f5f3e9`，深色用暖炭灰 `#2d2e2d`。中文优先用苹方，代码用 JetBrains Mono。最容易看出差别的，其实是浅色背景上的一行小字。

我把按钮、光标和焦点环的琥珀色定在 `#b7791f`，正文链接另用深一些的 `#8a5a12`。到了深色画布，强调色再提亮到 `#e6bf7a`。这样改链接颜色的时候，不用把整套界面一起调暗。

## 一套色值，六种工具主题

Codex、Cursor / VS Code、Zed、Typora、Obsidian 和 Ghostty 共用 [tokens.json](https://github.com/kakarrot-dev/claude-cream/blob/main/tokens/tokens.json)。每个工具认的文件格式不同，我把同一组颜色分别写进主题文件，再用 `python3 scripts/validate.py` 检查关键色值和文字对比度。

想试的话，可以先对照仓库里的明暗截图，挑一个常用工具装。比如 Ghostty，只要复制主题文件，再把主题设置加进现有配置，原来的快捷键和字体设置都能留下。

## 网站和插画怎么用

仓库另外收了两类资料。Website 保存[个人站](/vibe-coding/kakarrot-website/)早期的明暗色板，今天的博客已经换成中性灰。Image Generation 记录怎么用这套暖色做插画、头像和壁纸。

[Inkforge](/vibe-coding/inkforge/) 也沿用了这套底色。做小红书封面时，我还会把图缩到列表里看到的大小，检查标题里最重要的字能不能一眼读清。

## 当前状态

首个稳定版 v1.0.0 收录了这八类资产，采用 MIT 许可。Cursor / VS Code 除了明暗两套，还有柔和深色、浅色高对比和深色高对比。小红书封面规范和两张概念样图单独放在预览分支里。

[下载 v1.0.0](https://github.com/kakarrot-dev/claude-cream/releases/tag/v1.0.0) · [查看小红书封面预览](https://github.com/kakarrot-dev/claude-cream/tree/codex/xhs-cover-guidelines#xhs-cover-examples) · [查看 GitHub 仓库与安装说明](https://github.com/kakarrot-dev/claude-cream)

[阅读设计起点](/writing/claude-cream-温暖编辑设计系统搭建实录/) · [阅读更新复盘《Claude Cream 从一套配色长成八类主题资产》](/writing/claude-cream-从一套配色长成八类主题资产/)
