---
title: "AI Employee OS：数字员工的本地桌面工作台"
slug: "ai-employee-os"
shortTitle: "AI Employee OS"
description: "基于 OpenMausBot 的桌面工作台，可以从员工广场打开对话，另有事项处理原型"
summary: "在桌面上浏览数字员工和打开对话。"
publishedAt: 2026-08-06
topics:
  - "AI Agent"
  - "macOS"
  - "Electron"
  - "TypeScript"
cover: "/images/vibe-coding/ai-employee-os/cover.webp"
logo: "/images/vibe-coding/ai-employee-os/logo.webp"
order: 3
featured: true
draft: false
---

AI Employee OS 是我在做的本地数字员工工作台。我想把两件事拆开又接上：桌面端像通讯录一样管员工和对话，事项原型则用来验证怎么把一件持续要办的事单独记下进度和交付。

## 从聊一句到办一件事

第一版 Demo 跑通的是员工身份、多轮对话和本地执行。往下走，我主要在补两块：一是让每个员工有自己独立的对话，二是让不是一问一答就能结束的工作，能有专门的地方记进度。

## 桌面工作空间

工作台按通讯录的思路列出本地员工。你可以在员工广场里搜人、看岗位简介，顺手点开对话。

事项原型目前先放在隔离环境里，用模拟 Agent 跑通了从草稿、执行到复核、完成的整条路。事项列表和详情页已经写好，桌面菜单的入口还没接进去。

## 技术基线

当前开发版基于 OpenMausBot 社区代码，桌面端用 Electron、React 和 TypeScript，重点还在员工入口和事项流程上继续改。[OpenMausBot 上游仓库](https://github.com/milind-soni/OpenMausBot)

## 当前状态

开发代码都在仓库里，桌面安装包还没正式发。第一版 Demo 当初砍掉了什么、为什么这么选，记在复盘文章里。

[查看 GitHub 仓库](https://github.com/kakarrot-dev/AI-Employee-OS)

[阅读首版复盘《我把 AI Employee OS 第一版砍到只剩一条主线》](/writing/我把-ai-employee-os-第一版砍到只剩一条主线/)
