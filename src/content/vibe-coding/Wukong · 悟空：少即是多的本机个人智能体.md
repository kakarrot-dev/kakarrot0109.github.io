---
title: "Wukong · 悟空：少即是多的本机个人智能体"
slug: "wukong"
shortTitle: "Wukong · 悟空"
description: "悟空常驻我的 Mac，通过 Telegram 接收消息、读文档、查公开资料和设置提醒。长期记忆能追溯到我亲自发过的原话。"
summary: "在 Telegram 里查资料、读文档、设提醒。"
publishedAt: 2026-07-06
topics:
  - "AI Agent"
  - "Python"
  - "AI 原生产品"
cover: "/images/vibe-coding/wukong/cover.webp"
logo: "/images/vibe-coding/wukong/logo.svg"
order: 1
featured: false
draft: false
---

我在 Telegram 里给悟空发一句“每个工作日上午九点提醒我准备站会”，等它确认时间和周期。要改时间，回复那条确认消息说“推迟半小时”就行。

悟空常驻我的 Mac，只接我一个人的私聊。它还能查公开资料，读 20 MB 以内的 PDF、DOCX、XLSX、PPTX 和 UTF-8 文本附件。长回复可以另附一份完整的 Markdown 文件。

## 哪些话能记住

我直接写“记住，我更喜欢简短的中文回复”，悟空会保留这句话作为依据。任务完成、最终回复确认送达后，这条偏好才生效。以后我还能更正它，或者让悟空忘掉。

但同样一句话，出现在别人发来的 PDF 里，就只是一段要读的材料。语音提醒可以直接说，想通过语音留下长期记忆，还得再用文字确认一次。

## 没收到回复时怎么办

用 `/status` 查任务状态，用 `/stop` 停下当前任务。假如结果已经存好了，Telegram 却没给出明确的送达回执，悟空会等我决定要不要补发。发一句 `/resend`，它只把保存的结果再发一遍，不会重跑工具。

为了能回头查清楚任务卡在哪一步，我只保留了一条执行路径。nanobot 负责执行和恢复会话，本机的 SQLite 记录收件、提醒、记忆和送达情况。

## 当前状态

常驻服务已经切到 nanobot，由 macOS 的 `launchd` 管理。Mac 离线时没法准点发提醒，新机器也还没有一键初始化的流程。

语音先在 Mac 上用 Whisper 转成文字，转写结果会进入模型问答，图片会发给 Poe。图片和语音还需要在手机上进一步验收。

另做的“卒过河”后台原型用浏览器里的模拟数据演示 12 个视图，和常驻服务分开运行。

[GitHub 私有仓库](https://github.com/kakarrot-dev/wukong) · [阅读重构复盘](/writing/我把悟空推倒重来-少即是多/) · [阅读后台原型复盘](/writing/我给悟空补了一个后台-才发现-agent-最难的不是回答/)
