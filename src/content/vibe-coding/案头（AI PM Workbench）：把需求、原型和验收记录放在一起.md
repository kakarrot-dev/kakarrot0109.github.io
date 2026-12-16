---
title: "案头（AI PM Workbench）：把需求、原型和验收记录放在一起"
slug: "ai-pm-workbench"
shortTitle: "案头"
description: "我在 Codex 或 Claude Code 里写产品文档、做原型，再打开案头，从本轮评审的问题跳到需求原文、交互原型和测试记录。"
summary: "从一个评审问题，查到需求、原型和验收记录。"
publishedAt: 2026-08-08
topics:
  - "AI 产品经理"
  - "Vibe Coding"
  - "Agent Skills"
  - "产品设计"
cover: "/images/vibe-coding/ai-pm-workbench/cover.webp"
logo: "/images/vibe-coding/ai-pm-workbench/logo.svg"
order: 6
featured: false
draft: false
---

会后分派了两项任务，提交后发现其中一项选错了人。点“撤回为草稿”，另一项的负责人还得重选吗？

我把 AI PM Workbench 改成了现在的“案头”。做产品时，我在 Codex 或 Claude Code 里改文档、写原型。到了评审时，打开浏览器就能从一个具体问题查到原来的约定，亲手试一遍，再看哪些地方还没验证。

## 跟着一次撤回走一遍

在画廊切到“过往”，打开“会议行动项”，点“本轮评审”就到了交接文档里的撤回问题。从这里可以查到验收条目 AC-03，也可以直接跳进原型。

试着给“更新试点计划”选好负责人，提交两条行动项，再撤回。表单能重新编辑，两项的负责人都保留着，键盘焦点也回到了提交按钮。交接文档里记着两种窗口尺寸下的测试结果。

可要是没人提示，会议组织者能自己找到撤回入口，再确认两项负责人都没变吗？原型测试回答不了这个问题。我把它单独留在了“待验证事项”里。

## 只有文档也能开始

另一个示例“校园访客预约”目前只有文档。做新产品时，我先从“项目用法”里的“从零做产品”开始，写下定位和调研结果。有了可用的首版，再按“迭代已有产品”记录这轮要验证的假设。

遇到 Agent 产品怎么定边界、怎么验收的问题，还能从“产品教程”翻到[Agent Atlas《AI Agent 产品经理实战》](/vibe-coding/agent-atlas/)的对应章节。

## 当前状态

案头目前在本地使用。仓库里有这两个示例、七个阶段的操作指南和配套技能。装好 Node.js 20.19.0 或更高版本，在仓库里依次运行 `npm ci` 和 `npm start`，就能在浏览器里评审。会议行动项原型只演示交互，不会真的把任务派给谁。

[GitHub 私有仓库](https://github.com/kakarrot-dev/ai-pm-workbench) · [阅读首版复盘《我为什么做了一个 AI 产品经理工作台》](/writing/我为什么做了一个-ai-产品经理工作台/)
