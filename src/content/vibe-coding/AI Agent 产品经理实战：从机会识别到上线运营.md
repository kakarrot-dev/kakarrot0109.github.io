---
title: "AI Agent 产品经理实战：从机会识别到上线运营"
slug: "pm-ai-agent-book"
shortTitle: "AI Agent 产品经理实战"
description: "面向 AI 产品经理的开源中文教程，分为产品方法与产品工程两篇，覆盖场景选择、产品边界、工程判断、评估上线和持续运营"
summary: "一份面向产品经理的开源中文教程，讲怎么设计、评估和上线 Agent。"
publishedAt: 2026-07-21
topics:
  - "AI Agent"
  - "产品方法"
  - "内容创作"
cover: "/images/vibe-coding/pm-ai-agent-book/cover.webp"
order: 8
featured: false
draft: false
---

这是我给 AI 产品经理写的一套开源中文教程。我想讲清楚的不只是“怎么搭一个 Agent”，而是**什么问题值得交给 Agent 做，以及怎么把模型能力做成可控、可验证、能长期运营的产品**。

<div class="book-cover-grid">
  <a href="https://github.com/kakarrot-dev/pm-ai-agent-book/blob/main/book1/00-introduction.md" aria-label="阅读《AI Agent 产品经理实战：入门篇》">
    <img src="/images/vibe-coding/pm-ai-agent-book/book1-agent-product-method-cover.webp" alt="《AI Agent 产品经理实战：入门篇——Agent 产品方法》封面" width="1024" height="1536" />
  </a>
  <a href="https://github.com/kakarrot-dev/pm-ai-agent-book/blob/main/book2/00-introduction.md" aria-label="阅读《AI Agent 产品经理实战：进阶篇》">
    <img src="/images/vibe-coding/pm-ai-agent-book/book2-agent-product-engineering-cover.webp" alt="《AI Agent 产品经理实战：进阶篇——Agent 产品工程》封面" width="1024" height="1536" />
  </a>
</div>

## 仓库里现在有什么

现在有两本可以分开读、也能连着看的教程：

- **入门篇：Agent 产品方法** — 顺着产品生命周期讲，从需求值不值得 Agent 化、产品该做成什么样，一直讲到评估、上线和运营
- **进阶篇：Agent 产品工程** — 顺着 Agent 从理解目标到进生产的工程链路讲，涵盖 Context、知识、记忆、工具、执行路径、用户控制、评估和生产系统

入门篇适合系统搭一遍方法框架，进阶篇适合做项目时遇到卡点直接翻。两本彼此独立，看进阶篇不用先啃完入门篇。

## 为什么拆成两篇

市面上很多 Agent 资料一上来就讲模型、工具调用和架构，但产品经理第一批要拍板的事，全在技术方案之前：这个场景值不值得投？给 Agent 多大自主权？结果怎么验？什么时候必须人来接管？风险和成本业务接不接得住？

真走到交付阶段，产品经理又没法把工程问题全甩给研发。Context 怎么组织、知识和记忆怎么分工、工具调用怎么停怎么恢复、评估怎么当发布证据，这些都会直接改写产品边界和用户风险。

所以我把书拆成了“做什么”和“怎么稳稳做成”两层：先立产品判断，再补工程判断。

## 两篇分别写了什么

入门篇从机会识别写到规模化经营，覆盖用户研究与任务建模、MVP 与自主等级、交互信任、能力方案、评估体系、可靠性与安全、上线运营和组织协作。全书拿“客户服务与事务办理 Agent”和“企业知识与办公 Agent”两条案例线对照着讲，反复看权限、证据和人工介入怎么定。

进阶篇覆盖 Prompt 与 Context Engineering、Retrieval / Knowledge Engineering、Memory Engineering、Tool Loop Engineering、Graph Engineering、Agent Experience Engineering、Harness + Eval Engineering、Reliability Engineering、Safety Engineering、Production Engineering 和 Multi-Agent Engineering。

第 11 章从单 Agent 的能力和成本聊起，讲什么时候值得拆职责、交接证据怎么验证、什么时候得让人接管。[阅读多 Agent 协作章节](https://github.com/kakarrot-dev/pm-ai-agent-book/blob/main/book2/11-multi-agent-engineering.md)

两本都绕着三个坐标转：

- **目标**：用户到底要拿到什么结果
- **行动**：Agent 能看什么信息、可以做哪些动作
- **证据**：怎么证明结果对、风险兜得住，出错了还能恢复

## 适合谁看

- 想转 AI 产品或 Agent 产品的产品经理
- 正在做 Agent 产品、想补齐工程判断的从业者
- 要和设计、算法、工程、安全、运营一起把 Agent 交付上线的项目负责人

默认读者懂基本产品工作，不需要会训模型，也不要求写过 Agent 代码。

## 当前状态

入门篇和进阶篇的正文都已收齐，我还在陆续校订细节。仓库只维护 Markdown 书稿和可编辑图示，暂不做网站、PDF 或配套工程脚手架。

两篇书稿基于李博杰的《深入理解 AI Agent：设计原理与工程实践》，面向 AI 产品经理重新组织和改写。[阅读原书](https://github.com/bojieli/ai-agent-book) · [查看来源与致谢](https://github.com/kakarrot-dev/pm-ai-agent-book#来源与致谢)

[阅读入门篇](https://github.com/kakarrot-dev/pm-ai-agent-book/blob/main/book1/00-introduction.md) · [阅读进阶篇](https://github.com/kakarrot-dev/pm-ai-agent-book/blob/main/book2/00-introduction.md) · [查看 GitHub 仓库](https://github.com/kakarrot-dev/pm-ai-agent-book) · [阅读复盘《我为什么把一本 Agent 技术书重写了两遍》](/writing/我为什么把一本-agent-技术书重写了两遍/)
