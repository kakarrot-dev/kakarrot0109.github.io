---
title: "Claude Code Skills：做产品和写稿用的 17 个技能"
slug: "claude-code-skills"
shortTitle: "Claude Code Skills"
description: "我把产品评审、内容创作、知识整理和技术调研中反复要做的事，整理成 17 个能在 Claude Code 里直接调用的主技能。"
summary: "在对话里验收产品、写稿、整理笔记和查论文。"
publishedAt: 2026-12-17
topics:
  - "Agent Skills"
  - "Claude Code"
  - "产品设计"
  - "知识管理"
cover: "/images/vibe-coding/claude-code-skills/cover.webp"
logo: "/images/vibe-coding/claude-code-skills/logo.svg"
order: 6
featured: true
draft: false
---

一张表单开发完了，我想验收它。必填项留空会怎么样？提交失败后，刚填的内容还在吗？每次都把这些要求从头讲一遍挺费劲，我把常用的检查步骤收进了 Claude Code 的 `/pm` 技能。

## 用一次产品验收看懂主技能和子技能

在项目里打开 Claude Code，输入 `/pm`，再说一句“验收一下刚做好的表单”。它会进入[产品验收模式](https://github.com/kakarrot-dev/claude-code-skills/blob/main/skills/pm/modes/review/SKILL.md)，对照代码和页面检查交互、文案、异常情况和可访问性，把问题按优先级列出来，附上证据。

我挑出这次要改的几项，逐个看修改方案，最后拿到一份可以在浏览器里打开的 HTML 评审稿。走查页面、对比方案、生成评审稿各有子技能负责，平时记住 `/pm` 这一个入口就够了。

## 换个任务，从哪儿开始

- **整理资料**时，我用 `/obsidian-knowledge-writer` 把文章、网页或视频转录稿整理成 Obsidian 笔记。
- **做小红书图文**时，`/xiaohongshu-replicator` 把选题、写稿、配图、审核和做封面串在一起。
- **查技术方案**时，`/ai-paper-scout` 会结合当前项目的技术栈找相关论文，再给出可以放进项目里试的做法。

## 当前状态

仓库里有 17 个主技能和 32 个子技能。把仓库克隆到本地，在根目录运行 `make link`，就能把技能和共享工具链接到 `~/.claude/skills/`。遇到同名文件或目录，安装脚本会保留原内容，列出冲突路径。

装好后在 Claude Code 里输入 `/` 就能浏览入口。部分任务还需要额外的工具或服务，比如图片生成技能会调用 Poe API。

[查看 GitHub 仓库](https://github.com/kakarrot-dev/claude-code-skills) · [浏览技能清单](https://github.com/kakarrot-dev/claude-code-skills#skills-一览) · [查看安装说明](https://github.com/kakarrot-dev/claude-code-skills#安装)
