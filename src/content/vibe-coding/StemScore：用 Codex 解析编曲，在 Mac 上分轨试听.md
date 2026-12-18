---
title: "StemScore：用 Codex 解析编曲，在 Mac 上分轨试听"
slug: "stemscore"
shortTitle: "StemScore"
description: "把本地歌曲拖进 StemScore，在 Mac 上分离人声、伴奏和乐器。配上 Codex 的听辨标注，还能按段落循环，对比同一段里的不同乐器。"
summary: "给歌曲分轨，循环听副歌里的底鼓和贝斯。"
publishedAt: 2026-12-18
topics:
  - "macOS"
  - "音频处理"
  - "Vibe Coding"
cover: "/images/vibe-coding/stemscore/cover.webp"
logo: "/images/vibe-coding/stemscore/logo.webp"
order: 7
featured: true
draft: false
---

我拿周杰伦的《夜曲》做了个演示。在 Codex 里用 GPT-6.3 Astra 听原曲，标出 10 个段落，再用 StemScore 在本机分出 16 条可以组合试听的录音。换一首歌，能分出的乐器和轨数也会变。

## 把副歌里的贝斯和底鼓放在一起听

这张图停在 1 分 26 秒。点“底鼓 + 贝斯”，就能从当前位置只听这两轨。想从副歌开头听，可以展开“配器活跃度”，找到“副歌上”这一列。

![《夜曲》停在副歌上，配器活跃度按 10 个段落排列，下方展开人声、吉他、鼓组和其他器乐，共有 16 条录音](/images/vibe-coding/stemscore/nocturne-mix.webp)

先点这一列里的“贝斯”，从 1 分 9.8 秒开始独听。点“循环本段”，把“点击单元格”切到“加入当前组合”，再点同一列的“底鼓”。两件乐器就会在这 21 秒多的副歌里一起循环。

只想听其中几拍，直接在波形上横着拖一下。换成原曲、伴奏，或是展开“人声”单听主唱，选中的几拍都会保留。颜色越亮，表示这条录音在这段的电平越高。混响和串音也算在里面。

## 没有听辨标注也能用

把歌拖进“器乐分轨”，处理完会自动打开 `分轨试听.html`。没有标注时，活跃度表按时间显示，照样能独听、组合和拖选循环。主唱和和声分不清时，播放器会保留一条完整人声。

需要段落和推荐组合时，先在 Codex 会话里单独完成听辨。比如原曲叫 `练习.wav`，就把标注存成 `练习.wav.听辨.json`，放在原曲旁边。StemScore 会核对原文件的 SHA-256，防止把另一个版本的时间点套进来。应用不会自行上传歌曲或调用 GPT。

试听页内嵌了录音，换台电脑听只需复制这个 HTML 文件。要继续混音，可以导入同一目录下的 FLAC 分轨。用主唱、和声人声和其余人声单独调音时，记得先静音 `06 人声.flac`，免得人声叠两遍。

## 当前状态

StemScore 的源码和文档采用 MIT 许可证。上面的演示来自 `main` 分支，听辨标注、配器活跃度、循环播放和人声细分都是 v1.0.0 之后的[未发布更新](https://github.com/kakarrot-dev/stemscore/blob/cde6cfadd0a0d2c3e62850d1a1b637d24c7c9a40/Changelog.md#未发布)。已有的试听页不会自动更新，需要重新构建应用并处理原曲。

从源码构建需要 Apple Silicon Mac 和 macOS 14.2 或更高版本，首次安装要联网下载依赖和约 1.4 GB 的模型。支持最长 20 分钟的本地未加密 WAV、FLAC、MP3、M4A 和 AIFF 文件。分轨和播放都在本机完成。

[查看 GitHub 仓库](https://github.com/kakarrot-dev/stemscore) · [在本机构建](https://github.com/kakarrot-dev/stemscore#在本机构建) · [听辨标注格式](https://github.com/kakarrot-dev/stemscore#用-codex-听辨编曲)

[阅读复盘《我用 Codex 和 StemScore 拆开了〈夜曲〉》](/writing/stemscore-kick-and-bass/)
