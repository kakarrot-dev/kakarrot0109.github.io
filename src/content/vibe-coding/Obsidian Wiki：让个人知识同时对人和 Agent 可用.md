---
title: "Obsidian Wiki：让个人知识同时对人和 Agent 可用"
slug: "obsidian-wiki"
shortTitle: "Obsidian Wiki"
description: "网页原文、个人笔记和整理后的结论分开存。日常提问只读，明确要求整理时，Agent 才归档新剪藏并更新本地 Wiki。"
summary: "用本地笔记查问题，沿着来源找回原文。"
publishedAt: 2026-06-20
topics:
  - "知识管理"
  - "Obsidian"
  - "AI Agent"
cover: "/images/vibe-coding/obsidian-wiki/cover.webp"
logo: "/images/vibe-coding/obsidian-wiki/logo.svg"
order: 5
featured: true
draft: false
---

“这个判断是我自己写的，还是哪篇文章里说的？”每次翻到一条看着很有道理的笔记，我都希望能顺手把原文找回来。

我的做法是把资料放在本地，用 Obsidian 读 Markdown，用 Codex 或 Claude Code 查资料。平时问问题，Agent 先查整理过的 `wiki/`，缺证据再去 `raw/` 核对原文。要找我自己的观察和练习，就查 `notes/`。有交付目标的资料另放在 `project/`。

## 剪下来以后，先放着

我用 Web Clipper 把网页存到 `raw/` 根目录。打开知识库，或者拿一篇文章问几个问题，都不会触发整理。

等我明确说“整理知识库”，Agent 才列出这一批新剪藏，读完后按用途分到六个目录。原文归档前后会比对文件摘要，确认正文和属性都没变。

有些文章归档就够了。碰到有用的新证据，先看能不能补进已有主题。只有某个结论值得在别处单独引用，才另开一页。遇到相互矛盾的说法，查不到足够证据就把分歧留下来。

## 怎么从结论翻回原文

Wiki 按七个主题组织。办公、兴趣和自媒体三个入口可以指向同一页，双链连到相关知识，页面属性里的 `sources` 则指向原始文章或外部来源。

比如用 [Inkforge](/vibe-coding/inkforge/) 准备一篇稿子时，可以只读查找以前保存的素材，回到原件核实数字。要把这次查到的结论写回 Wiki，还得我明确提出。

## 当前状态

这套流程已经用于日常剪藏、查询和专题研究。校验脚本会查来源、双链、同名文件和索引入口。还可以单独列出至少 180 天没更新的页面，提醒我回头看看。页面放得久，结论也可能依然有效。

按日常整理流程，校验通过后会在本地 Git 留下提交，方便我审查和回滚。推送要另行确认。

[GitHub 私有仓库](https://github.com/kakarrot-dev/Obsidian-Wiki) · [阅读复盘《我删掉了 2.4 万行知识库，换回了一条更可信的整理流程》](/writing/我删掉了-2-4-万行知识库-换回了一条更可信的整理流程/)
