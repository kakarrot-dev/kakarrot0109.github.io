---
title: "Tampermonkey Scripts：给 X 和 2Libra 改个阅读布局"
slug: "tampermonkey"
shortTitle: "Tampermonkey Scripts"
description: "我写了两个能单独安装的用户脚本，给 X 加宽阅读区，给 2Libra 排成双栏。仓库另存了一份第三方 V2EX Polish 脚本供参考。"
summary: "收起 X 的右栏，把 2Libra 排成双栏。"
publishedAt: 2026-07-21
topics:
  - "用户脚本"
  - "Tampermonkey"
  - "JavaScript"
  - "效率工具"
cover: "/images/vibe-coding/tampermonkey/cover.webp"
logo: "/images/vibe-coding/tampermonkey/logo.webp"
order: 5
featured: true
draft: false
---

刷 X 时，我想把右栏整个收起来。逛 2Libra 时，我倒是想留着右栏，刚看过的帖子、今天的热门话题，放在手边挺好。于是我给两个网站各写了一个脚本，平时逛哪个就装哪个。

## 在 X 上，给正文多留点地方

**启用 X 阅读增强后，点一下“正在关注”就会取关。** 脚本会自动确认，安装前请留意这个变化。

阅读布局的变化在长帖里最明显。右栏和右下角的浮动按钮藏起来了，正文加宽、居中。我还收紧了段落间距和行高，限制了图片和视频的高度，往下翻的时候能多看到几行字。

## 在 2Libra 上，给最近访问留个位置

宽屏下，主题和回复占大约 805 像素，右边留 270 像素放个人信息、话题导航和最近访问。缩到手机宽度就回到单栏，配色跟着网站的明暗设置走。

我还改了点开帖子的方式。直接点标题，就在当前标签页读。要把几篇帖子攒起来一起看，按住 Command 或 Ctrl 再点，仍然能用浏览器原来的开标签方式。

## 当前状态

这两个脚本都可以用 Tampermonkey 或 Violentmonkey 安装。打开仓库的脚本索引，选对应的 `.user.js`，核对匹配的站点和权限，确认安装后刷新网页就能用。

仓库里还有一份 LeoKu 写的 V2EX Polish，留作排版参考。想用它的话，建议去[上游项目](https://v2p.leoku.dev/)安装和更新。

[查看 GitHub 仓库](https://github.com/kakarrot-dev/tampermonkey) · [查看脚本索引与安装链接](https://github.com/kakarrot-dev/tampermonkey/blob/main/README.zh-CN.md#脚本索引)

[阅读复盘《我用油猴脚本给常用网页补了一层自己的体验》](/writing/我用油猴脚本给常用网页补了一层自己的体验/)
