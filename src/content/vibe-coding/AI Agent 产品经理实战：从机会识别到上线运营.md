---
title: "AI Agent 产品经理实战：从机会识别到上线运营"
slug: "pm-ai-agent-book"
shortTitle: "AI Agent 产品经理实战"
description: "给 AI 产品经理的开源中文教程。入门篇讲场景选择、产品定义和上线运营，进阶篇讲知识、记忆、工具、评估和故障恢复。"
summary: "两本中文教程，讲 Agent 产品方法和工程实践。"
publishedAt: 2026-07-21
topics:
  - "AI Agent"
  - "产品方法"
  - "内容创作"
cover: "/images/vibe-coding/pm-ai-agent-book/cover.webp"
logo: "/images/vibe-coding/pm-ai-agent-book/logo.svg"
order: 8
featured: false
draft: false
---

采购 Agent 提交订单时超时了。再发一次请求，屏幕上终于显示“成功”，供应商却收到了两张一模一样的订单。

这是我在进阶篇里举的例子。哪一步才算下单成功？卡在半路时该给用户看什么？谁来确认到底下了几单？我把这类问题写成了两本可以分开读的中文教程。

<div class="book-cover-grid">
  <a href="https://github.com/kakarrot-dev/pm-ai-agent-book/blob/main/book1/00-introduction.md" aria-label="阅读《AI Agent 产品经理实战：入门篇》">
    <img src="/images/vibe-coding/pm-ai-agent-book/book1-agent-product-method-cover.webp" alt="《AI Agent 产品经理实战：入门篇——Agent 产品方法》封面" width="1024" height="1536" />
  </a>
  <a href="https://github.com/kakarrot-dev/pm-ai-agent-book/blob/main/book2/00-introduction.md" aria-label="阅读《AI Agent 产品经理实战：进阶篇》">
    <img src="/images/vibe-coding/pm-ai-agent-book/book2-agent-product-engineering-cover.webp" alt="《AI Agent 产品经理实战：进阶篇——Agent 产品工程》封面" width="1024" height="1536" />
  </a>
</div>

## 想判断一个需求值不值得做

从[入门篇的场景选择](https://github.com/kakarrot-dev/pm-ai-agent-book/blob/main/book1/02-opportunity-and-scenario-selection.md)开始。书里沿着客户服务与事务办理、企业知识与办公两条线，讲怎么选场景、定第一版的范围、做评估，再到上线和运营。

拿取消订单来说，Agent 可以先读订单、填草稿。真要提交，得把影响讲清楚。假如商家只愿意退一部分钱，还要请用户重新决定。[产品定义这一章](https://github.com/kakarrot-dev/pm-ai-agent-book/blob/main/book1/04-agent-product-definition.md)就用这样的例子，把“需要人工确认”拆到每个动作上。

## 已经在做项目，碰到了具体问题

进阶篇可以挑着读。开头的重复下单，就出自[可靠性这一章](https://github.com/kakarrot-dev/pm-ai-agent-book/blob/main/book2/08-reliability-engineering.md)。超时只说明没收到回执。这时候应该先查原订单的状态，确认有没有下单，再决定下一步。

团队在讨论要不要拆成多个 Agent，可以直接看[多 Agent 协作](https://github.com/kakarrot-dev/pm-ai-agent-book/blob/main/book2/11-multi-agent-engineering.md)。先看单个 Agent 能做到哪儿，再试着拆出一项职责，比较成功率、证据是否齐全、耗时和成本。

## 当前状态

入门篇 10 章，进阶篇 11 章，正文都已收齐，还在持续校订。仓库维护 Markdown 书稿和可编辑图示，打开就能读，不需要先搭环境。[案头](/vibe-coding/ai-pm-workbench/)也收录了两篇书稿的本地副本。

这套教程基于李博杰的《深入理解 AI Agent：设计原理与工程实践》，面向产品经理重新组织和改写。[阅读原书](https://github.com/bojieli/ai-agent-book) · [查看来源与致谢](https://github.com/kakarrot-dev/pm-ai-agent-book#来源与致谢)

[阅读入门篇](https://github.com/kakarrot-dev/pm-ai-agent-book/blob/main/book1/00-introduction.md) · [阅读进阶篇](https://github.com/kakarrot-dev/pm-ai-agent-book/blob/main/book2/00-introduction.md) · [查看 GitHub 仓库](https://github.com/kakarrot-dev/pm-ai-agent-book) · [阅读复盘《我为什么把一本 Agent 技术书重写了两遍》](/writing/我为什么把一本-agent-技术书重写了两遍/)
