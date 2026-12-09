---
title: "Inkforge：小红书和 X 的自媒体工坊"
slug: "inkforge"
shortTitle: "Inkforge"
description: "一套以 Codex 为主的 Agent Skills，把选题、取证、写稿、出图和发布前验收接起来，发稿后再复盘。"
summary: "用 4 个 Agent Skill 做小红书图文和 X 长文。"
publishedAt: 2026-12-08
topics:
  - "Vibe Coding"
  - "Agent Skills"
  - "内容创作"
cover: "/images/vibe-coding/inkforge/cover.webp"
logo: "/images/vibe-coding/inkforge/logo.svg"
order: 6
featured: false
draft: false
---

Inkforge 是我给小红书和 X 做的内容工坊。想写一个选题时，先看读者在问什么，再确认手头有什么证据。同一份实测、截图或一手资料，可以做成一篇 X 长文，也可以抽出一个具体问题，做成一篇小红书图文。

## 四个 Skill 怎么分工

- **`topic-scout` 找题。** 从同行内容、搜索联想和评论里找读者正在问的问题，给候选选题附上开写前需要补的证据。
- **`xhs-create` 做小红书图文。** 先看几个切入角度，再写标题、正文和封面。默认先试单图，用 HTML/CSS 排版导出封面。
- **`x-create` 做 X 长文。** 先确认提纲和读者能带走的东西，再准备长文、导读短帖、封面和正文图解。
- **`content-qa` 独立验收。** 在独立上下文里把稿件的关键说法对回证据，逐张看实际成图，有问题就退回到具体句子或图片。

## 从选题到发稿

开写前，我定题、选角度，补上必要的原件或实测材料。稿件通过独立验收后，Agent 把文案和备选封面放进本地 `preview.html`。我在浏览器里对照成图和正文，选定发出去的版本，再到平台手动发布。

发出去以后，`card.md` 记下发布状态和链接，目录保留终稿、实际用到的图片和可复用的源文件。第 7 天再把平台数据交给对应的 Skill，结合评论看读者卡在点开、互动还是关注，并把值得追问的问题留给下一轮选题。

## 当前状态

当前仓库以 Codex 为主要运行环境。找题需要能读取平台公开内容，出图和验收需要本地 HTML 渲染、图像生成和独立子代理能力。仓库已经用同一份 MergeReady-Bench 论文做过一组双平台稿件，X 长文解释评测，小红书图文提炼合并 PR 前要查的三项证据。

[阅读项目博客《我为什么把创作流程做成了 Inkforge》](/writing/inkforge-content-workflow/)

[GitHub 私有仓库](https://github.com/kakarrot-dev/inkforge)
