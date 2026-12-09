---
title: "AI PM Workbench：把原型、需求文档和架构图放在一起"
slug: "ai-pm-workbench"
shortTitle: "AI PM Workbench"
description: "在本地打开已注册的交互原型，在页面上看区域标注，再从侧栏查看相关需求和架构图"
summary: "在一个工作台里看交互原型、需求文档和架构图。"
publishedAt: 2026-08-08
topics:
  - "AI 产品经理"
  - "Vibe Coding"
  - "React"
  - "产品设计"
cover: "/images/vibe-coding/ai-pm-workbench/cover.webp"
logo: "/images/vibe-coding/ai-pm-workbench/logo.webp"
order: 2
featured: true
draft: false
---

AI PM Workbench 是我用来本地评审产品的工作台，把做好的交互原型、区域标注、需求文档和架构图塞进了同一个界面。评审时不用在几个窗口之间来回切，一边点页面，一边就能核对文档里的规则。

## 为什么做

做产品评审时，资料老是散的：聊天记录一段、原型工具一页、流程图一张、文档又在另一个地方。看原型的人能点页面，却不知道某个按钮背后的规则；研发看完 PRD，也很难一眼确认文档写的还是不是眼前这个版本。

所以我把区域标注直接挂到了原型上。看到拿不准的控件，先点角标看交互说明，再顺着打开整份文档确认边界；想看上下游关系，就在同一个侧栏切到架构图。

## 用起来什么样

- 从产品菜单进入彼此隔离的产品 Demo
- 点通核心前端流程，次要控件也会给反馈或说明为什么禁用
- 点区域角标弹出可拖动的交互摘要，直接定位到产品 PRD
- 在右侧边栏切换需求文档和产品架构图
- 在页面、文档和架构图之间来回切时，原型状态不丢
- 刷新页面时按原型约定恢复默认 Mock 数据，或者保留上次保存的状态

整套东西就跑在本机，拉人评审走局域网就行，不需要账号系统、真实后端或云端部署。

## 现在装了哪些原型

菜单里有三个入口：数字员工前台、数字员工管理后台，以及用来看共享组件和交互模式的 Claude Cream 设计系统。前后台各有各的业务页面、需求文档和架构图。

## 边界划在哪

工作台只管评审这一层，不把所有产品揉进同一套业务组件里。不同产品可以共用 Claude Cream Token、基础组件、通用动效和评审壳子，但各自的业务页面、状态和交互保持独立。

所有流程和异常状态都用 Mock 数据演示。工作台只负责本地展示和查看，写需求、做原型和发布还是各项目自己管。

## 技术基线

前端用 React 19、TypeScript、Vite 7 和 React Router，界面靠 Radix Primitives、Motion、Recharts 和 Zustand 撑起来。视觉沿用 Claude Cream，仓库里配了 UI 契约检查、构建检查和 Playwright 浏览器测试。

## 当前状态

现在可以直接从菜单进各个原型，在 1280×720 和 1024×720 两种桌面窗口里走流程、看文档和展开架构图。

[GitHub 私有仓库](https://github.com/kakarrot-dev/ai-pm-workbench)

[阅读首版复盘《我为什么做了一个 AI 产品经理工作台》](/writing/我为什么做了一个-ai-产品经理工作台/)
