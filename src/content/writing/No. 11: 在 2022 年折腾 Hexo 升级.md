---
title: "No. 11: 在 2022 年折腾 Hexo 升级"
slug: "hexo更新升级"
description: "NPM 依赖全过期，Hexo 停在 3.x，插件报错爬满屏。一个下午搞定升级。"
publishedAt: 2022-07-11
tags:
  - "个人博客"
  - "效率工具"
featured: false
draft: false
---

刚把博客主题折腾完，我的版本号强迫症又犯了。

当时博客里的 Hexo 已经停在 3.x 好几年，依赖全过期，插件互相打架，跑个 `hexo s` 满屏都是报错。拖了很久，终于趁一个下午把整条工具链升了一遍。步骤其实不多，但中间有一步漏了特别容易翻车。

## 全局工具升级

先清掉旧缓存，把全局的 npm 工具和 Hexo CLI 升到最新：

```shell
npm cache clean -f
npm install -g npm-check
npm install -g npm-upgrade
npm-check -g
npm update -g
npm install --global hexo
```

## 项目依赖更新

切进博客根目录，先看看有哪些包已经过期：

```shell
npm-check
```

接着跑 `npm-upgrade` 更新 `package.json` 里的版本号，它会自动检测最新版本，一路回车确认就行。

最关键的是下面这一步：把旧的 `node_modules` 整个删掉再重新装。

```shell
rm -rf node_modules
npm update --save
```

以前看不少人升 Hexo 报错，多半都是没删旧的 `node_modules`，新旧依赖混在一个目录里互相冲突。

## 本地预览和部署排查

装完跑一遍 `hexo clean && hexo g && hexo s`，打开本地预览确认页面和样式没崩。要是后面执行 `hexo d` 报错，通常是 `.deploy_git` 里还留着旧版本生成的静态缓存，直接把这个目录删掉再推就好了。

这篇笔记写于 2022 年，那会儿 Hexo 刚到 6.x。现在这个站已经完全迁到 Astro 了，留着它也算给当年折腾 Hexo 留个档。
