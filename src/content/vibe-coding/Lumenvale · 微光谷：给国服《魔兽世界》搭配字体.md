---
title: "Lumenvale · 微光谷：给国服《魔兽世界》搭配字体"
slug: "lumenvale"
shortTitle: "Lumenvale · 微光谷"
description: "微光谷按国服客户端版本、屏幕和 UI 缩放推荐字体。你可以在离线网页里分别试读任务文字、聊天消息和战斗数字，再导出能装进游戏的 Fonts 文件夹。"
summary: "离线试配魔兽字体，选好后导出 Fonts 文件夹。"
publishedAt: 2026-12-17
topics:
  - "魔兽世界"
  - "Agent Skills"
  - "字体"
cover: "/images/vibe-coding/lumenvale/cover.webp"
logo: "/images/vibe-coding/lumenvale/logo.svg"
order: 4
featured: true
draft: false
---

一套字体，读任务对白很舒服，到了团本里，连续跳出来的伤害数字却挤成了一团。做微光谷的时候，我把界面、聊天和战斗数字拆开来选。先在浏览器里看效果，选好了再进游戏。

## 先说清楚哪里看不清

我会把玩的版本、屏幕大小、UI 缩放和具体哪行字看不清，一起告诉助手。

> 我玩国服正式服，27 英寸屏幕，分辨率 2560 × 1440，UI 缩放 85%。打团时经常看不清连着跳出来的伤害数字。我想把三套方案放在一起试试。

微光谷会先给出推荐理由、字体来源和下载量。你点头后，它才下载需要的字体。手里已经有喜欢的 TTF 文件，也可以带上对应的许可文本，用自己的字来试。

## 三套方案可以混着选

试读页里，A 适合看聊天小字，B 把战斗数字收得更紧，C 用宋体排任务对白。看下图的三个金色对勾，从上往下读，界面选 C，聊天选 A，战斗选 B。

![微光谷试读页并排展示三套字体，界面、聊天和战斗数字分别选中了 C、A 和 B](/images/vibe-coding/lumenvale/selection.webp)

这组搭配的选择码以 `CAB` 结尾。前面还有本次试读的编号，把自己页面上的完整选择码发回助手，就能生成 `Fonts/` 文件夹、字体许可、排印样张和压缩包。

## 当前状态

微光谷支持国服简体中文客户端，可以在 Codex、Claude Code、腾讯 WorkBuddy 里使用，也可以用命令行操作。仓库提供了六种客户端的字体映射，尚未逐服进游戏实测。

安装前先退出游戏，备份原来的 `Fonts/`。如果只有姓名板上的字没变，可以查一下 Plater 或 ElvUI 有没有单独指定字体。

[查看 GitHub 仓库](https://github.com/kakarrot-dev/lumenvale) · [安装技能](https://github.com/kakarrot-dev/lumenvale#在-ai-助手里使用) · [核对游戏版本和安装目录](https://github.com/kakarrot-dev/lumenvale#国服版本与安装目录)
