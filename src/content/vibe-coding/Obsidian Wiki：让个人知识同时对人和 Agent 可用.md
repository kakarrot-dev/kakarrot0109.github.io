---
title: "Obsidian Wiki：让个人知识同时对人和 Agent 可用"
slug: "obsidian-wiki"
shortTitle: "Obsidian Wiki"
description: "用 Web Clipper 采集原文，在 Obsidian 中阅读和连接，在明确授权后由 Agent 整理、校验并更新本地 Wiki"
summary: "让笔记和原始资料能被人和 Agent 一起检索。"
publishedAt: 2026-06-20
topics:
  - "知识管理"
  - "Obsidian"
  - "AI Agent"
cover: "/images/vibe-coding/obsidian-wiki/cover.webp"
order: 5
featured: true
draft: false
---

Obsidian Wiki 是我给自己搭的本地知识库。平时用 Obsidian 读笔记、连双链，需要查证时让 Agent 顺着来源去核对，确认靠谱的结论再让它写回 Wiki。内容全是本地 Markdown，每次改动靠 Git 留痕。

## 为什么做

记笔记真正难的，不只是文件越攒越多。麻烦的是网页原文、我自己加工过的结论、项目资料和 Agent 的临时文件全混在一块：搜出来的答案分不清出处，Agent 也不知道哪些文件能改、哪些碰不得。

所以我没再折腾更复杂的标签和文件夹，先把资料的流转理顺：从哪来、怎么加工、怎么进索引、用完怎么回流。

## 目录和边界怎么分

- **`raw/` 只留原文**：后续归类时保留剪藏正文、来源和作者信息，不动原话。
- **`wiki/` 放综合后的知识**：按七个主题维护内容页，跨主题的关系用双链连起来；总索引和办公、兴趣、自媒体入口都收在 `wiki/索引/`。
- **原创记录和交付资料分开存**：`notes/` 放观察、练习和研究记录，`project/` 放有明确交付目标的资料。
- **写入边界写进规则**：Codex 和 Claude Code 共用一套规则，按任务读取整理、查询和维护的约定。

## 从剪藏到知识回流

Web Clipper 先把网页存到 `raw/` 根目录。只有我明确说要整理，Agent 才去分类归档原文、判断哪些值得写进 Wiki 并更新索引。平时查东西先看 Wiki，拿不准再回到 `raw/` 对原文。

日常问答保持只读，写回必须由我发起。做专题研究时，我会把报告、截图和数据留在 `notes/`，核完来源、附件链接和关键数字，再把能独立复用的结论抽进 Wiki。

## 怎么防库变乱

Wiki 内容页用 Properties 记日期、描述、标签和来源。仓库里的校验脚本会查这些字段、双链、来源和索引入口，也能把待复核的页面列出来。

## 当前状态

这套流程已经在跑日常剪藏、查询和专题研究。每次整理过完校验，Agent 会在本地 Git 提交变更，方便我审查和回滚。

[GitHub 私有仓库](https://github.com/kakarrot-dev/Obsidian-Wiki) · [阅读复盘《我删掉了 2.4 万行知识库，换回了一条更可信的整理流程》](/writing/我删掉了-2-4-万行知识库-换回了一条更可信的整理流程/)
