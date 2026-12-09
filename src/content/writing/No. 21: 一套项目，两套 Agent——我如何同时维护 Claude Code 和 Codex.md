---
title: "No. 21: 一套项目，两套 Agent——我如何同时维护 Claude Code 和 Codex"
slug: "claude-code与codex项目规范双轨实践"
description: "同一个项目同时使用 Claude Code 和 Codex，真正麻烦的不是多一个配置文件，而是项目事实被维护了两遍。这是我把公共规范和平台适配拆开的实践。"
publishedAt: 2026-07-20
tags:
  - "Vibe Coding"
  - "AI 工程"
  - "效率工具"
---

同一个项目里，我经常在 Claude Code 和 Codex 之间切着用。

最顺手的做法，是两边各写一份 `CLAUDE.md` 和 `AGENTS.md`，把构建命令、目录职责、安全边界和 Git 约定全写一遍。看着挺对称，其实就是把同一套项目事实抄了两份。

今天多敲几行倒无所谓，麻烦在后面。哪天改条命令、挪个目录或者收紧一条权限，你得记着两边一起改。只要忘了一次，两个 Agent 眼里的就不再是同一个项目了。

后来我才理顺：该走双轨的是平台入口，不是项目事实。

## 麻烦不在两份文件，在两份事实

仓库里同时放 `CLAUDE.md` 和 `AGENTS.md` 本身没什么问题。两个工具发现指令的机制不一样，各留一个入口很正常。

真正会出事的，是两份文件都开始各自解释“这个项目是什么”。构建命令、目录职责、不能读写或提交密钥，这些都是项目事实，不会因为你今天换了 Codex 明天换了 Claude Code 就变样，本来就不该维护两份。

我说的“单一事实来源”其实很简单：同一条项目约定，只认一个权威位置。用不用软链接、写不写同步脚本，都是后话。

之前我攒过一张很长的两家功能对照表，现在只留最常翻的六项。就算文件名长得像，两边的加载和生效逻辑也不一定是一回事：

| 核心项 | Claude Code | Codex | 共享边界 |
| --- | --- | --- | --- |
| 项目指令入口 | `CLAUDE.md` | `AGENTS.md` | 都承载项目指令，但发现机制不同 |
| 本机补充 / 同层候选 | `CLAUDE.local.md` 与同层 `CLAUDE.md` 一起拼接 | `AGENTS.override.md` 非空时成为同层首选，不再加载同层 `AGENTS.md` | 不是一组可直接互换的“覆盖文件” |
| 项目设置 | `.claude/settings.json` | 受信任项目中的 `.codex/config.toml` | 各自维护，不合并 |
| 用户设置 | `~/.claude/settings.json` | `~/.codex/config.toml`（默认位置） | 位于用户环境，不属于仓库 |
| 项目 Skills | `.claude/skills/<name>/SKILL.md` | `.agents/skills/<name>/SKILL.md` | 可共享方法语义，加载路径分别适配 |
| Rules | `.claude/rules/*.md` | `.codex/rules/*.rules`（实验性，以当前版本为准） | 前者是项目指令，后者控制 sandbox 外命令，不是对应物 |

这张表只用来查文件在哪儿，不是用来证明两套工具能力一一对应。[Claude Code 项目记忆文档](https://code.claude.com/docs/en/memory) [Claude Code 设置文档](https://code.claude.com/docs/en/settings) [Claude Code Skills 文档](https://code.claude.com/docs/en/skills) [Codex `AGENTS.md` 文档](https://learn.chatgpt.com/docs/agent-configuration/agents-md) [Codex 配置文档](https://learn.chatgpt.com/docs/config-file/config-basic) [Codex Skills 文档](https://learn.chatgpt.com/docs/build-skills) [Codex Rules 文档](https://learn.chatgpt.com/docs/agent-configuration/rules)

## 先把内容拆成三层

现在遇到一条新约定，我不再先想“该塞进哪个文件”，而是先看它属于哪一层。

第一层是**项目事实**，像技术栈、常用命令、目录职责、编码约定、验证方式、安全边界和 Git 流程，说的是这个项目本身怎么运转。

第二层是**工作流能力**，比如某类任务怎么调研、怎么写计划、怎么验证。这些适合写成 Skill，但具体放哪儿、怎么触发得听各平台的。

第三层是**平台运行配置**，像模型、审批、sandbox、MCP、本机偏好和权限开关，全都老老实实留在各自的配置层里。

拆成这三层后，“共享”就不再等于两边目录一模一样——共享的是不变的项目语义，分开的是各平台怎么读、怎么配、怎么调。

| 内容层 | 典型内容 | 共享边界 | 推荐位置 |
| --- | --- | --- | --- |
| 项目事实 | 技术栈、命令、目录、安全、验证、Git 约定 | 同一语义只维护一份 | `AGENTS.md` 作为权威来源，`CLAUDE.md` 只负责导入和少量平台说明 |
| 工作流能力 | 专项调研、写作、调试、验证流程 | 共享方法，分别适配路径与触发方式 | Claude 放 `.claude/skills/<name>/SKILL.md`；Codex 放 `.agents/skills/<name>/SKILL.md` |
| 平台运行配置 | 权限、MCP、模型、审批、sandbox、本机偏好 | 不共享 | Claude 使用 settings 层；Codex 使用 config 层 |

## 哪些共享，哪些必须分开

我把 `AGENTS.md` 定为项目事实的唯一真源，并不是因为 Claude Code 会自动读它——恰恰相反，Claude Code 不会自动读 `AGENTS.md`。不过官方支持在 `CLAUDE.md` 里写 `@AGENTS.md` 显式导入，也支持直接做软链接。我选显式导入，纯粹因为打开文件一眼就能看懂，不藏着掖着。[Claude Code 项目记忆文档](https://code.claude.com/docs/en/memory)

所以我的 `CLAUDE.md` 薄得只剩两行：

```text
# CLAUDE.md
# 本文推荐的显式导入方式，不是官方唯一方案
@AGENTS.md
```

本地补充和覆盖机制两边也不一样。Claude Code 会把沿途找到的 `CLAUDE.md` 和 `CLAUDE.local.md` 拼在一起，后者不是直接顶掉主文件；Codex 则是在每一层按 `AGENTS.override.md`、`AGENTS.md` 和回退名的顺序挑第一个非空文件，再从根目录往当前目录逐层拼接。所以别把 `CLAUDE.local.md` 和 `AGENTS.override.md` 当成一对平替。[Claude Code 项目记忆文档](https://code.claude.com/docs/en/memory) [Codex `AGENTS.md` 文档](https://learn.chatgpt.com/docs/agent-configuration/agents-md)

把两边的加载顺序并排画出来，差别就一目了然：

```text
Claude Code（多层拼接）
  用户级 ~/.claude/CLAUDE.md
  → 项目根到当前目录沿途发现的 CLAUDE.md / CLAUDE.local.md
  → 同目录内 CLAUDE.local.md 排在 CLAUDE.md 之后

Codex（同层选一个，再跨层拼接）
  Codex home（默认 ~/.codex，可由 CODEX_HOME 改变）
  → 每层依次检查 AGENTS.override.md、AGENTS.md、配置的回退名
  → 每层只取第一个非空候选
  → 项目根到当前目录的各层命中内容按顺序拼接
```

配置文件也是各管各的。Claude 的 `.claude/settings.json` 放可提交的项目设置，`.claude/settings.local.json` 放不提交的本机项目设置，同键时本地优先；Codex 的用户配置默认在 `~/.codex/config.toml`，项目里的 `.codex/config.toml` 只有在项目受信任时才会加载。硬往一块合，只会把平台边界揉糊。[Claude Code 设置文档](https://code.claude.com/docs/en/settings) [Codex 配置文档](https://learn.chatgpt.com/docs/config-file/config-basic)

## 我现在用的最小目录

折腾一圈下来，我最后留的骨架很精简：

```text
your-project/
├── AGENTS.md
├── CLAUDE.md
├── .claude/
│   ├── settings.json
│   ├── settings.local.json  # 本机项目设置，不提交
│   └── skills/<name>/SKILL.md
├── .codex/
│   └── config.toml
└── .agents/skills/
    └── <name>/SKILL.md

# 用户配置不在仓库目录中：
# Claude Code：~/.claude/settings.json
# Codex：~/.codex/config.toml（默认；Codex home 可由 CODEX_HOME 改变）
```

`AGENTS.md` 写完整的项目规范；`CLAUDE.md` 只负责 `@AGENTS.md`，真有 Claude 专属说明再顺手补两句。`.claude/` 和 `.codex/` 就是两边的平台适配层。项目 Skill 也各走正式路径：Claude 放 `.claude/skills/<name>/SKILL.md`，Codex 放 `.agents/skills/<name>/SKILL.md`（用户级在 `~/.agents/skills`）。[Claude Code Skills 文档](https://code.claude.com/docs/en/skills) [Codex Skills 文档](https://learn.chatgpt.com/docs/build-skills)

这套目录没打算一口气解决“两端怎么完全共用同一份 Skill 文件”，它先把更要紧的事定了下来：什么是项目事实，什么是平台适配。这道线划稳了，以后真嫌麻烦再上软链接、安装器或同步脚本也不迟。

## 一条新规则到底该放哪儿

我现在靠三个问题快速落位。

先问：**换个 Agent，这条规则还成立吗？** 成立的话它就是项目事实，回 `AGENTS.md`。比如“构建前先跑类型检查”“别直接改构建产物”。

再问：**它讲的是干活的方法，还是平台怎么运行？** 可复用的任务方法写成 Skill，分别放到两边识别的路径；审批、sandbox、MCP 属于平台行为，回各自的 settings 或 config。

最后问：**它真的叫“规范”吗？** Claude 的 `.claude/rules/` 是模块化项目指令——没写 `paths` 的启动就加载，写了 `paths` 的按匹配文件生效；Codex Rules 则是控制哪些命令能跑在 sandbox 外的实验性能力，文件是 `.codex/rules/*.rules`，还受项目信任边界约束。名字听着像亲戚，干的事完全不同，用 Codex Rules 前最好还是以当前版本文档为准。[Claude Code 项目记忆文档](https://code.claude.com/docs/en/memory) [Codex Rules 文档](https://learn.chatgpt.com/docs/agent-configuration/rules)

## 并用两套 Agent，我现在只守五条规矩

1. **项目事实只写一遍**。命令、目录、安全和验证规则只认一个权威文件。
2. **平台入口尽量薄**。`CLAUDE.md` 负责把共享事实引进来，绝不重写整份手册。
3. **平台配置别装通用规范**。权限、sandbox、MCP 和本机偏好各回各家。
4. **名字像不等于机制一样**。`CLAUDE.local.md` 对 `AGENTS.override.md`、Claude Rules 对 Codex Rules，都别凭文件名硬套。
5. **先跑最小结构，再谈自动化**。显式导入已经够清楚的时候，没必要急着写一堆软链接和同步脚本。

我现在依然每天在 Claude Code 和 Codex 之间切着干活。两套工具可以有各自的入口、Skill 路径和运行配置，但它们面对的必须是同一个项目。
