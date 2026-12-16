---
title: "AI Employee OS：数字员工的本地桌面工作台"
slug: "ai-employee-os"
shortTitle: "AI Employee OS"
description: "在桌面端找数字员工对话、分派事项、跟进结果。启用飞书专员后，还能在本机个人工作区填写和发起支持的审批。"
summary: "找数字员工办事，跟进进度，核对后发起审批。"
publishedAt: 2026-08-06
topics:
  - "AI Agent"
  - "macOS"
  - "Electron"
  - "TypeScript"
cover: "/images/vibe-coding/ai-employee-os/cover.webp"
logo: "/images/vibe-coding/ai-employee-os/logo.svg"
order: 7
featured: false
draft: false
---

“我能发起哪些飞书审批？”这句话可以直接问飞书专员。可要是交代了一件得来回补材料的事，过两天想看进度，我就不想一条条翻聊天记录了。

所以我给 AI Employee OS 留了两个入口。“员工广场”里可以搜岗位、看简介、打开会话，目前只列出绑定了飞书审批或咖啡登记工具的员工。要跟进一件事，我会打开侧栏的“办事事项”。

## 哪些工作值得单独记一笔

比如请数字员工检查报价，我从“通用办事”进去，写好要求，选负责的员工。材料还没齐，可以先存成草稿，等附件补上再提交。之后从“我的事项”就能看进度、补信息，最后确认结果。

代码里有“报价检查专员”和“审批督办专员”两个角色预设，它们不会自动出现在广场里。按这些预设配置的员工会根据我提供的材料整理疑点和建议，价格、交期和审批结果仍由人来定。

## 飞书审批在哪一步真正发出去

在本机个人工作区启用飞书专员、完成账号授权后，“办事事项”会列出当前账号能发起的审批。能在客户端办的，选模板、填字段、选审批人。遇到专用控件或需要上传新文件的情况，就回飞书原表填写。

点“核对申请”能看到申请人、字段值和审批人。**点“确认并发起飞书审批”才会真的提交。** 成功后可以拿着实例编号去飞书查进度。如果没收到回执，我会先去飞书的“我发起的”核对。

## 当前状态

项目基于 [OpenMausBot](https://github.com/milind-soni/OpenMausBot) 社区版开发，桌面端用 Electron、React 和 TypeScript。现在可以用 Node.js 24 或更高版本从源码启动，真实对话需要在本机配置 Agent CLI。项目还没发布桌面安装包。

[查看 GitHub 仓库](https://github.com/kakarrot-dev/AI-Employee-OS) · [阅读首版复盘《我把 AI Employee OS 第一版砍到只剩一条主线》](/writing/我把-ai-employee-os-第一版砍到只剩一条主线/)
