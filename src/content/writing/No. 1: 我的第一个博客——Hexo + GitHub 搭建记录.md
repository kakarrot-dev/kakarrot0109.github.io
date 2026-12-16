---
title: "No. 1: 我的第一个博客——Hexo + GitHub 搭建记录"
slug: "hexogithub轻量级博客搭建"
description: "2013 年，我从 WordPress 投向 Hexo。一个连 CSS 都不会写的人，用命令行搭出了自己的第一个博客。"
publishedAt: 2013-12-31
tags:
  - "个人博客"
  - "效率工具"
featured: false
draft: false
---

2013 年那会儿，我不懂前端也不会后端，只会在 WordPress 后台发文章。

但 WordPress 用久了实在太沉，后台臃肿、插件装了一堆，光挑主题就能纠结半天。我就想要个清爽点的地方，安安静静写点东西。

后来搜到了 Hexo，一个台湾开发者做的静态博客框架：本地写 Markdown，命令行生成页面，再免费部署到 GitHub Pages 上，轻量，一切都在自己手里。这个博客就是从这儿开始的。

## 从零把站跑起来

整个流程现在看挺简单，但对当时的我来说，每敲一条命令都像进了新世界。

先在 GitHub 上建一个同名仓库，名字必须叫 `username.github.io`，GitHub Pages 会直接把里面的文件当网站发布出来。

接着装 Hexo。那时候直接跑 `npm install -g hexo-cli`，再用 `hexo init` 把目录初始化出来：

```shell
hexo init WebSite
cd WebSite
npm install
hexo g    # 生成静态页面
hexo s    # 本地预览
```

浏览器打开 `localhost:4000` 看到默认页面的那一刻，还挺有成就感的，终于觉得有个完全属于自己的站在跑了。

最后装上 `hexo-deployer-git`，配好 GitHub 用户名和邮箱，以后写完文章敲一条命令就能把静态文件推上去。

## 绑定自己的域名

那时候在阿里云买个域名一年也就几十块钱。下面是当年的两条解析记录。现在的博客用 Astro，源码在 [kakarrot-dev.github.io](https://github.com/kakarrot-dev/kakarrot-dev.github.io)。

| 记录类型 | 主机记录 | 记录值 |
|---------|---------|--------|
| CNAME | WWW | kakarrot0109.github.io |
| CNAME | @ | kakarrot0109.github.io |

再在博客的 `source/` 目录下新建一个 `CNAME` 文件，里面写上 `kakarrot.com`。等 DNS 生效，浏览器一刷新，自己的域名就指到了博客上。

## 当年顺手养成的几个习惯

当时搭这个站纯粹图个新鲜好玩，回头看，那次折腾反而帮我顺手养成了三个一直用到现在的习惯：

- 写 Markdown 成了肌肉记忆，后来工作里写文档、写 PRD，打开编辑器顺手就是 Markdown。
- 因为部署靠 GitHub，被迫认真学了 `git`，提交、切分支、回滚都是从这儿入门的。
- 不再怵命令行了，以前只会双击图标开软件，后来慢慢习惯直接敲命令干活。

这些放到今天都是最基础的基本功，2013 年的我完全没想到它们后面会派上这么大用场。一晃十多年过去，当年这个 Hexo 博客也一步步长成了现在的 Astro 站。
