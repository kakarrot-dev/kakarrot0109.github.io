---
title: "Agent Atlas：《AI Agent 产品经理实战》"
slug: "agent-atlas"
shortTitle: "Agent Atlas"
description: "给产品经理的两篇中文教程。用退款、采购和企业知识检索等案例，讲清哪些任务适合交给 Agent，哪些操作得先问人，怎样评估一个版本能否上线。"
summary: "用退款和采购案例讲清 Agent 的授权与验收。"
publishedAt: 2026-07-21
topics:
  - "AI Agent"
  - "AI 产品经理"
  - "AI 工程"
cover: "/images/vibe-coding/pm-ai-agent-book/cover.webp"
logo: "/images/vibe-coding/pm-ai-agent-book/logo.svg"
order: 3
featured: true
draft: false
---

用户让 Agent 退订并退款。服务商给了受理编号，钱还没到账。产品界面上，这时候能写“已完成”吗？

我把《AI Agent 产品经理实战》写成了两篇可以分开读的中文教程。入门篇讲产品经理怎么定规则，进阶篇讲工程上怎么把这些规则落到每一步操作里。

<div class="book-cover-grid">
  <a href="https://github.com/kakarrot-dev/agent-atlas/blob/main/book1/00-introduction.md" aria-label="阅读《AI Agent 产品经理实战：入门篇》">
    <img src="/images/vibe-coding/pm-ai-agent-book/book1-agent-product-method-cover.webp" alt="《AI Agent 产品经理实战：入门篇——Agent 产品方法》封面" width="1024" height="1536" />
  </a>
  <a href="https://github.com/kakarrot-dev/agent-atlas/blob/main/book2/00-introduction.md" aria-label="阅读《AI Agent 产品经理实战：进阶篇》">
    <img src="/images/vibe-coding/pm-ai-agent-book/book2-agent-product-engineering-cover.webp" alt="《AI Agent 产品经理实战：进阶篇——Agent 产品工程》封面" width="1024" height="1536" />
  </a>
</div>

## 入门篇，先把“办完了”说清楚

拿开头的退款来说，受理编号只能证明服务商收到了申请。钱还在路上，就该让用户看到“退款处理中”。如果服务商只肯退一半，接不接受这个条件，得交还给用户决定。

写需求的时候，我会把这几件事列在一起。哪些动作可以直接做，哪些要停下来问，拿到什么证据才能告诉用户事情办完了。可以从[产品定义](https://github.com/kakarrot-dev/agent-atlas/blob/main/book1/04-agent-product-definition.md)这一章读起。还在挑需求的话，先看[场景选择](https://github.com/kakarrot-dev/agent-atlas/blob/main/book1/02-opportunity-and-scenario-selection.md)。

## 进阶篇，遇到问题按章查

采购 Agent 提交订单时超时了，能不能再点一次？第一笔订单可能已经生效。要先查供应商那边的订单状态，再决定从哪一步接着办。[可靠性工程](https://github.com/kakarrot-dev/agent-atlas/blob/main/book2/08-reliability-engineering.md)讲的就是这种情况。

要发新版本了，十道题答对九道，够不够上线？我会先看漏掉了哪些场景，再看那九次执行里有没有越权操作，最后和旧版本对照。这部分可以直接读[评估工程](https://github.com/kakarrot-dev/agent-atlas/blob/main/book2/07-harness-and-eval-engineering.md)。

## 当前状态

入门篇 10 章，进阶篇 11 章，正文已经收齐，仍在校订。Markdown 书稿和可编辑图示都放在 GitHub，直接打开就能读，目前没有 PDF 或配套工程脚手架。

我基于李博杰的[《深入理解 AI Agent：设计原理与工程实践》](https://github.com/bojieli/ai-agent-book)，面向产品经理重新组织和改写了内容。[来源与改写记录](https://github.com/kakarrot-dev/agent-atlas/blob/main/references/source-migration-map.md)保留了和原书的对应关系。

[查看 GitHub 仓库](https://github.com/kakarrot-dev/agent-atlas) · [阅读入门篇](https://github.com/kakarrot-dev/agent-atlas/blob/main/book1/00-introduction.md) · [阅读进阶篇](https://github.com/kakarrot-dev/agent-atlas/blob/main/book2/00-introduction.md)

[阅读复盘《我为什么把一本 Agent 技术书重写了两遍》](/writing/我为什么把一本-agent-技术书重写了两遍/)
