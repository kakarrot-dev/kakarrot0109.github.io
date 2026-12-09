---
title: "No. 27: 我把 AI Employee OS 第一版砍到只剩一条主线"
slug: "我把-ai-employee-os-第一版砍到只剩一条主线"
description: "先让 AI 员工稳定对话，再把执行权交给受治理的 Runtime，这是我做第一版 Demo 时最重要的一次范围收缩。"
publishedAt: 2026-08-06
cover: "/images/vibe-coding/ai-employee-os/cover.webp"
coverAlt: "AI Employee OS 第一版 Demo"
tags:
  - "AI Agent"
  - "产品设计"
  - "Vibe Coding"
featured: true
draft: false
---

做 AI Employee OS 的时候，最先难住我的不是选什么技术栈，而是第一版到底要证明什么。

“AI 员工”这个词太大了。记忆、知识库、Skill、Tool、Computer Use、Multi-Agent、自动评估，随便拎出一项都能拆成独立项目。如果全塞进第一版 Demo，最后多半只能得到一个看着什么都有、但没有一条路径能稳定跑完的壳子。

所以我干脆砍到只剩一条主线：先在 macOS 上创建一个 AI 员工，让它能持续聊天；真需要干活时，再走一条有权限、有状态、有证据的执行路径。

## 已经有了 Wukong，为什么还要做 AI Employee OS

这个问题我自己也反复想过。Wukong 已经是个能长期跑在本机的个人 Agent，通过 Telegram 收发消息，记住我的偏好和上下文，也能调受控工具帮我办事。如果目标只是“给自己做一个随时能找到的 AI 助手”，Wukong 已经够用了。

用久了以后我发现，个人 Agent 和 AI 员工解决的其实是两件事。Wukong 是围绕“我”长的，只有一个持续积累的身份，记忆来自我和它的日常相处，入口追求随时找到，能力也跟着我的个人习惯走。它像一个贴身助手。

AI Employee OS 围绕的是“工作角色”。我想能创建不同的员工，给每个人配清楚岗位、Identity、Soul、Persona、Skill 和 Tool。AI 产品经理和内容运营不该共用同一套身份和权限；同一个任务丢给不同员工，处理方式也该守着各自的岗位边界。

两者的关注点完全不同。Wukong 更在意个人陪伴、长期记忆、主动触达和本机服务；AI Employee OS 得回答员工怎么入职、工作怎么发起、权限谁来批、Tool 会不会越界、过程能不能审计、失败了怎么恢复、交付物放哪儿。

从“我的助手”变成“承担某个岗位的员工”，光换一段 Prompt 肯定不够。岗位要有独立身份，工作要有生命周期，工具要有权限，有副作用的操作得审批，结果要能验收。而且多个员工必须遵守同一套运行规则，不然每加一个角色就得重拼一套 Agent。

这也是我没在 Wukong 里继续叠模块的原因。Wukong 继续服务我的个人工作流，AI Employee OS 则把在 Wukong 里攒下的记忆、工具、安全和可观察经验拆出来，放进一套面向多员工的通用契约里。经验可以共用，产品没必要硬揉成一个。

## Demo 先证明“它是个持续存在的员工”

画一个聊天输入框很简单，但能发消息的窗口不等于 AI 员工。

第一版我先给员工做了独立 Profile：Identity 说明它是谁，Soul 管它怎么判断，Persona 决定它怎么说话。这些不是停在界面上的表单字段，而是交给 Rust Runtime 编译成 Effective Prompt。你可以新建、编辑多个员工，也可以把默认的 Alex 彻底删掉，下次重启系统不会悄悄把它又塞回来。

对话也必须能跨重启恢复。DeepSeek 的 Chat Completions 本身不带会话记忆，每次发请求前，Runtime 会从 SQLite 按顺序捞出当前 Conversation 的消息，重新拼好上下文。这里没什么玄乎的“长期记住”，就是老老实实的数据、顺序和恢复路径。

这些东西不如 Skill 听起来酷，但它决定了一个员工是不是真的存在。身份会不会漂移、重启后聊过的还在不在、删掉之后是不是真删了，这些比 Demo 里多摆几个按钮重要得多。

## 同一句话，可能是聊天，也可能是工作

用户说一句“帮我整理一下这个文件”，系统不能一看见动词就急着调 Tool，得先判断这只是闲聊，还是一个会产生副作用的工作请求。

第一版把这条路拆成两层。普通聊天留在 Conversation 里；真要动手的请求进 Resolver 和 Generic Run Kernel，变成带状态的 Task 和 Action。中间可能卡在等待审批，也可能被取消或失败，最后结果要能写回任务记录。

我当时还刻意删掉了 Golden Path。给某个固定员工写死一条顺滑流程，做演示确实省事，但它证明不了这套架构能撑起其他员工。第一版要验的是一份通用契约：Agent 接 Task，Run 调 Skill 和 Tool，最后交出能检查的 Deliverable。

## 模型不该直接拿到系统权限

AI 员工一旦能读文件、写文件、联网搜索，问题就不再是“回答得好不好”，而是“它能干什么、谁允许的、搞砸了留下什么现场”。

所以我把权限边界压进了 Rust Runtime。SwiftUI 客户端只管界面、本地 Store 和 Keychain；Python Worker 负责意图、上下文、规划和模型调用；所有 Tool 调用都必须过 Rust `ToolExecutor`，Task、Action、审批、事件、幂等和审计全在这条边界里收口。

API Key 也只存在 macOS Keychain 里，跑模型时通过受控进程环境传进去，绝不写进 SQLite、日志、Trace、Memory 或 Agent Context。这样工程量确实大了一截，但换来一个很踏实的结果：就算模型抽风判断错了，它也绕不开系统边界直接动手。

## 原生客户端不是 Dashboard 换皮

第一版客户端有办公室、通讯录、工作库、技能库、工具库和设置六个板块。画界面时我也踩过坑，一度把“有数据的首页”理解成多摆几张统计卡片。真跑起来一看，信息堆得满满当当，反而不知道每个页面到底该干嘛。

后来我重新理了一遍职责：办公室只看状态、团队、用量和结果；员工身份和创建收进通讯录；对话和具体工作回到员工与任务的语境里。用量数据还没接通的地方就直接标未接入，演示用的 Token 和成本归 Demo，不能装成真实账单。

视觉上延续了 Claude Cream 的暖色画布、琥珀强调色和少量青色状态点，但 Sidebar、Toolbar、列表和窗口行为都保留 macOS 原生习惯。视觉统一不是把所有东西都包进自定义卡片，桌面软件首先得像个桌面软件。

## 第一版做到哪了，还有什么缺口

现在这套 Demo 已经能在我本机完整跑通：创建员工、改 Profile、多轮对话、识别工作意图、装受支持的 Package、做本地文件操作、走审批和审计流程，最后把 Swift 客户端、Rust Runtime、Python Worker 和内置资源打进同一个 macOS App Bundle。

缺口也摆在明面上。真实网络搜索还依赖本机的 `mcporter` 和 Exa，没有进默认 CI 的完整端到端门禁；Computer Use、Multi-Agent、Cloud Sync、Marketplace、公证发行和自动更新都没进当前 MVP。另外仓库目前还没加 License，公开可见不等于已经开源授权。

把这些边界写清不是为了客气，是提醒自己接下来该验证什么，免得把以后想做的东西当成今天已经做完的能力。

## 下一步先做对照，不急着堆功能

接下来我打算用同一组任务跑两条基线：一条只给员工身份和对话，另一条接上明确的 Skill 和 Tool，实打实比较两边的完成率、可控性、成本和交付质量。

如果加上 Skill 和 Tool 没让结果更稳、更容易验收，那它们就只是白添的复杂度；如果真有提升，我也能看清提升到底来自哪儿，而不是拿一次顺滑演示糊弄自己。第一版能做到现在这样，至少已经有了一条能反复跑、能逐项对照的主线。

项目：[AI Employee OS](https://github.com/kakarrot-dev/AI-Employee-OS)

Vibe Coding 项目页：[AI Employee OS](/vibe-coding/ai-employee-os/)
