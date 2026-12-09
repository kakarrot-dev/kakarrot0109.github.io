---
title: "kakarrot.com：把个人品牌做成一个持续迭代的产品"
slug: "kakarrot-website"
shortTitle: "kakarrot.com"
description: "用 Astro 写文章、记录项目，再用 Quiet Column 的中性灰双主题和单列布局把它们放进同一个个人站"
summary: "用 Astro 维护我的写作和项目档案。"
publishedAt: 2026-07-06
topics:
  - "Astro"
  - "内容产品"
  - "个人品牌"
  - "静态站"
cover: "/images/vibe-coding/kakarrot-website/cover.webp"
logo: "/images/vibe-coding/kakarrot-website/logo.svg"
order: 7
featured: false
draft: false
---

kakarrot.com 是我的个人站，也是我一直在改的 Vibe Coding 项目。平时作为 AI 产品经理的想法、文章和做出来的东西都放在这儿，不让它们散落在代码仓库和聊天记录里。

现在这套设计叫 Quiet Column。首页和归档共用同一套单列布局，明暗两套主题都用中性灰打底，靠标题、简介和日期把层次拉出来。

## 为什么重做

这个站最早搭在 Hexo 上。发文章没问题，但通用博客主题越来越说不清我是谁、在做什么，观点写作和真实作品也分不开。

迁到 Astro 之后，归档成了主骨架，文章和作品终于各归各位。早期的 Quiet Studio 沿用了 Claude Cream 的暖色；后来我觉得入口还是散，就把首页、归档和正文全收进同一列，改成了现在的 Quiet Column。

## 几个取舍

- **内容先定结构**：用 Astro Content Collections 给 Writing 和 Vibe Coding 各自定 schema，写 Markdown 照样自由，数据结构不乱
- **两类内容各干各的**：Writing 写观点和复盘，Vibe Coding 放能直接点开看的作品
- **首页顺着读下来**：先介绍我是谁，再列精选项目和近期文章；目录放缩略图、标题和短说明，顺手就能点进正文
- **站内搜索覆盖两个栏目**：按关键词同时找文章和项目，命中章节直接跳到正文位置
- **保持纯静态**：不带 React 或 Vue 运行时，没有后端和数据库，构建出来是什么，打开就是什么
- **发完就能上线**：推到 `master` 分支走 GitHub Actions 自动构建并部署到 GitHub Pages，不用维护后台

## 把站点当成活项目维护

我没把这个站当成一次性做完的名片，而是边写边改。文章和作品能互相串起来：写方法论时链接到具体项目，做完一个 Vibe Coding 实验再回头写篇复盘。

站点本身也在跟着迭代。内容结构、设计令牌、组件和 Agent 协作规范都在仓库里，排版、配色和交互单写了一份文档。[Quiet Column 设计规范](https://github.com/kakarrot-dev/kakarrot0109.github.io/blob/master/DESIGN.md)

把散在各处的工作收拢到一个出口，顺便也逼自己把“做过什么”讲清楚到“为什么做、怎么判断”。

## 当前状态

网站已经上线，设计规范更新到 Quiet Column 3.1。内容继续通过 GitHub Pages 发布，Writing 和 Vibe Coding 的更新汇进同一个 RSS。

[访问 kakarrot.com](https://kakarrot.com) · [查看 GitHub 仓库](https://github.com/kakarrot-dev/kakarrot0109.github.io) · [阅读改版复盘《我又把“全部文章”放回了首页》](/writing/我又把全部文章放回了首页/)
