---
title: "No. 14: GitHub Pages 自定义域名被劫持与恢复记录"
slug: "hexo博客域名被攻击记录"
description: "域名被篡改成赌博网站，一次完整的 GitHub Pages 域名劫持事件复盘——从发现、定位到恢复和预防。"
publishedAt: 2025-12-29
tags:
  - "个人博客"
  - "AI 工程"
featured: false
draft: false
---

那天下班前随手点开自己博客，页面一出来我直接愣住了，满屏都是赌场配色。

`kakarrot.com` 跳到了一个叫 DADU128 Slot 的页面，刷新两次还是它。当时第一反应是完了，域名是不是被人偷了。冷静下来查了一圈，发现事情没我想的那么绝望，但坑确实踩实了。

## DNS 没挂，问题出在 GitHub Pages

下文保留了事发时的用户名和 DNS 记录。现在的站点仓库是 [kakarrot-dev.github.io](https://github.com/kakarrot-dev/kakarrot-dev.github.io)。

我先查了一遍 DNS 解析：

- 本地跑 `dig kakarrot.com`，返回了一个陌生的错误 IP `198.18.0.73`。
- 换 Google DNS 跑 `dig @8.8.8.8`，指向的还是正常的 GitHub Pages IP。

这说明域名解析本身没被改，问题多半出在 GitHub Pages 那头。

打开博客仓库的 Settings → Pages，一眼看到两个异常：仓库不知道什么时候被设成了私有（GitHub Pages 免费版只托管公开仓库，私有仓库直接不提供服务），而且自定义域名那栏显示已被占用，提示说如果我拥有这个域名，得先验证所有权才能重新绑定。

到这基本确定了，域名是被别的 GitHub 账号抢绑了。

## 为什么会被别人“认领”

这严格来说不算 DNS 劫持，而是专门冲着 GitHub Pages 域名验证机制去的套路：

1. 攻击者扫到某个域名的 DNS 指着 GitHub Pages（比如 CNAME 到 `*.github.io`）。
2. 这个域名之前从未在 GitHub 账号里做过所有权验证。
3. 攻击者在自己账号的仓库里填上这个自定义域名。
4. GitHub Pages 收到请求后按 Host 头去匹配绑定了该域名的仓库，流量就直接导给了攻击者。

只要域名没做过所有权验证，又恰好跟原仓库解绑了，任何人都能顺手把它“认领”走。

## 四步把域名抢回来

先把仓库改回公开。进仓库的 Settings → General → Danger Zone → Change visibility → Make public。不公开的话，GitHub Pages 根本不会服务这个仓库。

接着去验证域名所有权，这也是我之前漏掉的最关键一步。打开 GitHub 账户设置 `https://github.com/settings/pages`，点 Add a domain，系统会给一条 TXT 验证记录，长这样：

```
主机记录: _github-pages-challenge-kakarrot0109
记录值: a034b75ef658207bb454fc2edb01ff
```

去阿里云 DNS 后台把这条 TXT 记录加上，等生效后回来点 Verify，域名就会从攻击者账号里释放出来。

第三步是把 DNS 记录理干净。根域名不能直接配 CNAME，所以改用 4 条 A 记录，再给 `www` 配 CNAME：

| 主机记录 | 类型 | 记录值 |
|---------|------|--------|
| @ | A | 185.199.108.153 |
| @ | A | 185.199.109.153 |
| @ | A | 185.199.110.153 |
| @ | A | 185.199.111.153 |
| www | CNAME | kakarrot0109.github.io |

最后回到仓库的 Settings → Pages，重新填上自定义域名点 Save，等 DNS check 通过后把 Enforce HTTPS 勾上，博客就恢复正常了。

## 后面怎么防

其实就几件顺手的小事：

- 绑定域名后第一时间去 `https://github.com/settings/pages` 里 Add a domain 做完验证，配一次就一劳永逸。
- 如果没买 GitHub Pro，仓库别顺手切成私有。
- Enforce HTTPS 记得开着。
- 平时偶尔自己点开博客看一眼，别等别人来提醒。

经过这一遭，我现在每次动完 DNS 配置，都会顺手去 GitHub 后台看一眼域名验证状态，省得哪天又莫名其妙替别人挂广告。
