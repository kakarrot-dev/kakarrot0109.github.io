---
title: "Repo Docs：规划仓库目录，起草项目文档"
slug: "repo-docs"
shortTitle: "Repo Docs"
description: "Repo Docs 是一款适用于 Codex 和 Claude Code 的技能。它根据项目介绍或已有仓库内容规划根目录，起草 GitHub 简介、README.md 和 AGENTS.md。"
summary: "用 repo-docs 编写项目说明和协作指南。"
publishedAt: 2026-12-16
topics:
  - "Agent Skills"
  - "Vibe Coding"
  - "效率工具"
cover: "/images/vibe-coding/repo-docs/cover.webp"
logo: "/images/vibe-coding/repo-docs/logo.svg"
order: 11
featured: false
draft: false
---

新项目只需说明用途和使用对象。处理已有仓库时，Repo Docs 会读取根目录、项目配置和现有文档，核对文件路径、操作命令和协作约定。

## 目录规划与文档草稿

目录树标明每个顶层文件和目录的用途，区分现有路径和建议新增或移动的路径。GitHub About 简介用一句话概括项目用途。

Repo Docs 分别起草两份 Markdown 文档。`README.md` 面向使用者，说明项目功能、使用步骤和预期结果。`AGENTS.md` 面向参与维护的 Agent，说明修改范围、项目约定和验证方法。

## 仓库检查与写入权限

初始化仓库或全面更新文档时，Repo Docs 会检查根目录的 `AGENTS.md`、各语言版本 README 的 Logo 和徽章链接，以及 GitHub Topics。无法读取线上标签时，会标明“未核验”。

Repo Docs 默认在对话中返回方案和草稿，只写入用户明确指定的文件。更新 GitHub 简介或 Topics 需要单独授权。

## 当前状态

Repo Docs 已按 MIT 许可开源，支持按项目安装或全局安装。在 Codex 中使用 `$repo-docs` 调用，在 Claude Code 中使用 `/repo-docs` 调用。

[查看 GitHub 仓库](https://github.com/kakarrot-dev/repo-docs) · [阅读中文安装说明](https://github.com/kakarrot-dev/repo-docs/blob/main/README_CN.md#安装)
