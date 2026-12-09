---
title: "悟空（Wukong）：少即是多的本机个人智能体"
slug: "wukong"
shortTitle: "悟空"
description: "常驻 macOS 的单主人 Telegram 助手，可以查公开资料、读文档、设置提醒，并保留有原文依据的长期记忆"
summary: "用 Telegram 查资料、读文档、设提醒。"
publishedAt: 2026-07-06
topics:
  - "AI Agent"
  - "Python"
  - "AI 原生产品"
cover: "/images/vibe-coding/wukong/cover.webp"
logo: "/images/vibe-coding/wukong/logo.webp"
order: 1
featured: true
draft: false
---

悟空（Wukong）是我给自己做的本机个人智能体。不做面向公众的多租户 SaaS，也不堆成什么都想干的 Agent 平台，就是一个住在 Telegram 里、只伺候我一个人的本机助手。

## 为什么做

我不想要又一个必须坐回电脑前才能打开的 AI 对话框，想要的是随时在 Telegram 里发句话，让它帮我查资料、核对信息、给判断，再把回复或文件稳稳发回来。

我也想把长期记忆、原始资料和运行凭据都留在自己机器上。更重要的是，它得留下能回查的任务记录，让我知道工具到底跑成功没有、结果有没有真的送到。

## 我是怎么砍边界的

- 范围锁死在**一个主人、一台 Mac、一个 Telegram 入口**，任务直接交给 nanobot 的原生 Agent Loop 跑。
- **原生会话和检查点**记执行状态，SQLite 存收件、记忆、提醒和交付凭据。送达状态确认不了时，它不自作主张重发，由我决定要不要补。
- **长期记忆必须指回原文**：个人事实得能定位到我发过的原消息，而且只在任务跑完、结果确认送达后才生效。
- **查资料交给 Research Skill**：按需查公开网页和 Exa，授权后也能只读查 GitHub。

## 日常能干什么

我可以在 Telegram 里直接对话、设单次或周期提醒，也能丢 20 MB 以内的 PDF、DOCX、XLSX、PPTX 和 UTF-8 文本文件让它读。照片和相册交给 Poe 处理，Telegram 语音先在 Mac 本机转文字；长回复可以顺手附一份完整的 Markdown 文件。

技术栈用 Python、nanobot、Telegram Bot、SQLite 和 macOS `launchd`。主力模型走 Poe，DeepSeek 只在首个有效输出出来前接替文本请求兜底。

做下来我越来越确信，个人 Agent 好不好用，不看塞了多少功能，看能不能把真实任务稳稳做完。少一个事实源，就少一处数据漂移；少一条执行路径，就少一套恢复逻辑。留下来的每个模块，都得对最终交付负责。

## 当前状态

2026 年 10 月，常驻服务切到了 nanobot，启动、重启和查状态也统一换成了新版服务。

11 月我另做了一个叫“卒过河”的后台原型，带独立登录页和会话、任务、长期记忆等 12 个后台视图。它用内置模拟记录演示操作流程，数据存在浏览器里，和 Telegram 常驻服务分开跑。

[阅读 8 月重构复盘](/writing/我把悟空推倒重来-少即是多/) · [查看 GitHub 仓库（私有）](https://github.com/kakarrot-dev/Wukong)
