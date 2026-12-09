---
title: "No. 15: macOS 开发环境初始化指南"
slug: "macos-系统配置软件"
description: "换 Mac 新机时按这份清单走一遍，半小时恢复一套可用的开发环境。"
publishedAt: 2026-03-30
tags:
  - "效率工具"
featured: true
draft: false
---

每次换 Mac，最磨人的都不是适应新系统，而是把散落在各处的小工具和环境一点点装回来。

这里记一份我自己的 Mac 初始化清单，从系统设置到开发工具再到日常软件，能走 Homebrew 的基本都用命令解决，下次换机照着跑一遍就行。

## 系统配置

如果外接的不是 Retina 显示器，字体会发虚，先把 HiDPI 打开：

```bash
bash -c "$(curl -fsSL https://raw.githubusercontent.com/xzhih/one-key-hidpi/master/hidpi.sh)"
```

## Homebrew 包管理器

先把 Homebrew 装上，后面大部分命令行工具和软件都靠它管：

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

Apple Silicon 的 Mac 默认装在 `/opt/homebrew`，装完记得把路径写进 PATH：

```bash
echo 'eval "$(/opt/homebrew/bin/brew shellenv)"' >> ~/.zprofile
eval "$(/opt/homebrew/bin/brew shellenv)"
```

平时用得最多的就这几条命令：

```bash
brew install <包名>            # 命令行工具
brew install --cask <应用名>   # 图形应用
brew upgrade                  # 升级全部
brew cleanup                  # 清理旧版本
```

## 命令行工具

先装几个日常离不开的基础工具：

```bash
brew install git gh git-filter-repo ripgrep pandoc gnupg
```

接着装常用的语言运行时：

```bash
brew install node oven-sh/bun/bun go uv
```

这里顺带记两条自己的习惯：

- Python 统一用 `uv` 管，`uv python install 3.12` 装指定版本，`uv venv` 建虚拟环境，系统自带的 python3 就不去动它了。
- `npm` 随 Node 自带，`pnpm` 用来省磁盘空间，`bun` 留给追求速度的场景。

本地如果用到 MongoDB，也一起装了顺手起服务：

```bash
brew tap mongodb/brew
brew install mongodb-community mongodb-database-tools mongosh
brew services start mongodb-community
```

## 编辑器和终端

写代码、记笔记和终端我都走 cask 一次装齐：

```bash
brew install --cask zed typora obsidian
brew install --cask ghostty
brew install --cask font-jetbrains-mono-nerd-font
```

终端字体记得设成 JetBrainsMono Nerd Font，不然里面的图标会乱码。

## AI 开发工具

现在写东西和折腾项目都离不了这几个工具：

```bash
brew install --cask claude-code codex
brew install gemini-cli
brew install --cask cherry-studio
```

几个 CLI 第一次运行都会自动引导登录或填 API Key，跟着提示走就行。

## 日常应用

剩下的图形软件大多还是按需去官网或 App Store 装：

- 通讯：微信 / QQ / 企业微信 / 飞书 / 钉钉 / Telegram / Discord
- 办公：Microsoft Office / Notion
- 网盘：OneDrive / 百度网盘
- 素材：Eagle

## 常见问题

遇到 Homebrew 下载慢，切到清华镜像源再 `update` 就顺多了。

要是碰到 `/opt/homebrew` 权限报错，重新把目录归属给当前用户即可：

```bash
sudo chown -R $(whoami) /opt/homebrew
```

留着这份清单主要是省得下次换机再满世界找命令，如果你刚好也在配新 Mac，直接挑用得上的复制就行。
