---
title: "kakarrot.com：把个人品牌做成一个持续迭代的产品"
slug: "kakarrot-website"
shortTitle: "kakarrot.com"
description: "我在这个 Astro 静态站里维护项目近况和写作归档。作品和复盘互相链接，可以从首页搜索到具体章节，也可以订阅同一份 RSS。"
summary: "在同一个站里看项目近况，读当时的复盘。"
publishedAt: 2026-07-06
topics:
  - "Astro"
  - "个人博客"
  - "个人品牌"
  - "静态站"
cover: "/images/vibe-coding/kakarrot-website/cover.webp"
logo: "/images/vibe-coding/kakarrot-website/logo.svg"
order: 7
featured: false
draft: false
---

你正在看的这个站，也是我一直在改的 Vibe Coding 项目。当一个工具换了名字、改了用法，我想让来读的人能找到最新版，也能翻到当初写首版取舍的那篇文章。

比如 [AI PM Workbench 的首版复盘](/writing/我为什么做了一个-ai-产品经理工作台/)里，评审从原型上的角标开始。现在它叫[案头](/vibe-coding/ai-pm-workbench/)，点开“本轮评审”就能直达一个待验证的问题。

## 从首页往下读

我把项目近况放进 [Vibe Coding](/vibe-coding/)，把当时的想法和取舍放进 [Writing](/writing/)。首页先列精选作品和近期文章。“全部作品”和“全部文章”就在个人介绍下面，想翻旧文，可以按年份看，也可以按标签找。

记得某个小标题的话，按 `⌘K` 或 `Ctrl+K` 搜索，结果能直接跳到文章或作品的二级、三级标题。构建时，Astro 会把这些标题连同页面地址一起写进搜索索引。

## 改标题也要找得到旧链接

两个栏目都用 Markdown 写，文件名跟着完整标题走。每篇另有一个固定的 `slug`，决定它的网址。就拿案头来说，标题和文件名已经换了，地址里还保留着 `ai-pm-workbench`，旧文章里的链接照样能点开。

网站早期用过 [Claude Cream](/vibe-coding/claude-cream/) 的暖色。现在的 [Quiet Column 3.1](https://github.com/kakarrot-dev/kakarrot0109.github.io/blob/master/DESIGN.md) 把首页、归档和正文收进同一列，明暗主题都以中性灰打底。

## 当前状态

站点由 Astro 生成静态页面，推送到 `master` 后，GitHub Actions 会先检查内容和类型，再构建并发布到 GitHub Pages。两个栏目的新内容可以一起[订阅 RSS](/rss.xml)。

[访问首页](/) · [查看 GitHub 仓库](https://github.com/kakarrot-dev/kakarrot0109.github.io) · [阅读改版复盘《我又把“全部文章”放回了首页》](/writing/我又把全部文章放回了首页/)
