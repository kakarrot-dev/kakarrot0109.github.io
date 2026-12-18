---
title: "RepoPress：规划仓库目录，起草项目文档"
slug: "repopress"
shortTitle: "RepoPress"
description: "在 Codex 或 Claude Code 中给 RepoPress 一段项目介绍，或让它读已有仓库，就能拿到根目录规划、GitHub 简介、README.md 和 AGENTS.md 草稿。"
summary: "在 Codex 或 Claude Code 里起草仓库文档。"
publishedAt: 2026-12-16
topics:
  - "Agent Skills"
  - "Vibe Coding"
  - "效率工具"
cover: "/images/vibe-coding/repo-docs/cover.webp"
logo: "/images/vibe-coding/repo-docs/logo.svg"
order: 2
featured: true
draft: false
---

这个博客的仓库里有两份说明。你想在本地跑起来，打开 `README.md` 找启动命令就行。来帮我改文章的 Agent 还得知道，标题改了要不要改文件名，哪些网址必须保留。这些约定都写在 `AGENTS.md` 里。

## 一个项目，四份结果

新项目还没写代码，告诉 RepoPress 准备做什么、给谁用就够了。已经有仓库的话，我会在根目录打开 Codex 或 Claude Code，让它先读项目配置和现有文档。

第一眼看的是**目录树**。哪些文件已经有了，哪些建议新增或挪位置，都能对上。再看 **GitHub 简介**，一句话能不能说清这个项目帮谁解决什么问题。

接着我会对照这棵目录树看两份草稿。比如 `README.md` 里写的启动命令，在项目配置里能不能找到？`AGENTS.md` 要求改完跑的检查，仓库里有对应脚本吗？

## 先看草稿，再决定写哪些文件

比如这个站的 `docs/` 放的是构建产物。目录名很容易让人以为文档都该写进去。我会先看 RepoPress 有没有读懂这条约定，再让它只更新根目录的 `README.md`。

规划阶段，方案和草稿都留在对话里，代码和目录保持原样。初始化仓库或整体更新文档时，它还会核对根目录的 `AGENTS.md`、各语言版本的 Logo 和徽章链接，以及 GitHub Topics。

## 当前状态

RepoPress 可以按项目安装，也可以全局安装。新会话里，Codex 用 `$repopress`，Claude Code 用 `/repopress`。它只写入你点名的文件，修改 GitHub 简介或 Topics 需要另外授权。

[查看 GitHub 仓库](https://github.com/kakarrot-dev/repopress) · [阅读中文安装说明](https://github.com/kakarrot-dev/repopress/blob/main/README_CN.md#安装) · [查看仓库验收清单](https://github.com/kakarrot-dev/repopress/blob/main/skills/repopress/references/repository-checklist.md)
