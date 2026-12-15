---
title: "Inkforge：小红书和 X 的自媒体工坊"
slug: "inkforge"
shortTitle: "Inkforge"
description: "我用 4 个 Agent Skill 找选题、核查原件、做小红书图文和 X 长文。成稿独立验收，我手动发布，第 7 天再看读者的反馈。"
summary: "用同一份证据写小红书图文和 X 长文。"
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

同一篇 MergeReady-Bench 论文，我用 Inkforge 做了两份稿子。[X 长文](https://x.com/Kakarrot_me/status/2130208084119195772)讲测试都过了，为什么还没达到论文里的直接合并标准。[小红书那张图](https://www.xiaohongshu.com/explore/6b17c1e40000000029012243)只回答一个问题，Agent 交来一个 PR，点合并前我还要查哪三项？

我把需要核对的内容写成三行，分别是变更入口、可复跑的命令和回归结果。两篇共用论文和公开案例，我没在本地复跑评测，文案里也交代了这一点。

## 四个 Skill 怎么分工

- **`topic-scout` 找题。** 从搜索联想、同行内容和评论里找具体问题，列出每个题目开写前还缺哪些证据。
- **`xhs-create` 做小红书图文。** 先给三个切入角度，选定后写标题、正文，默认先试一张图能不能讲清楚。
- **`x-create` 做 X 长文。** 先定文章写给谁、读者最容易误解哪一步，再写长文、导读短帖，配封面和正文图解。
- **`content-qa` 独立验收。** 让另一位 Agent 对照原件核查关键说法，逐张看导出的图。碰到只有我能说明的经历，就停下来问我。

## 一句封面文案也得回去核对

那篇小红书有一版封面写着“57% 不能合并”。论文里有 400 次运行通过了测试，其中 228 次没达到直接合并标准，但这里面有 178 次只收到了小改意见。“不能合并”说得太重了，最终封面用的是“为何 57% 未达直合”。

现在，开写前我先定题、选角度、补证据。发稿前再打开本地的 `preview.html`，对照成图和文案。小红书正文和话题加起来有没有超过 1,000 个字符，预览页也会显示。选好版本，我自己到平台发布。

## 当前状态

Inkforge 目前以 Codex 为主要运行环境。找题需要能读取平台公开内容，出图和验收要用到本地 HTML 渲染、图像生成和独立子代理。配图沿用 [Claude Cream](/vibe-coding/claude-cream/) 的暖纸底色。

发布后，选题卡里记下链接和最终版本。第 7 天，我再把平台数据和评论交给对应的 Skill，看看读者在哪一步停了下来，有什么问题值得接着写。

[GitHub 私有仓库](https://github.com/kakarrot-dev/inkforge) · [阅读复盘《我为什么把创作流程做成了 Inkforge》](/writing/inkforge-content-workflow/)
