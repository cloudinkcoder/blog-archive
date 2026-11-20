---
title: GitHub 使用指南
description: GitHub 的使用指南, 包含 Actions、config 等各种方面
tag: Coding, 合集
last-updated-date: 2026-11-13
---

## GitHub 使用指南

这是一篇合集文章, 整理了很多之前我写过的文章, 从而构成了一整个合集

### Actions

- `pull_request`

在 YAML 文件中写了 `on: pull_request` (没有指定 `types`), GitHub Actions 默认会在以下 3 种活动类型发生时触发工作流:

- `opened` (**默认触发**. 创建新的 PR)
- `synchronize` (**默认触发**. 向 PR 的分支推送了新提交, 最常用的 CI 重新跑代码场景)
- `reopened` (**默认触发**. 重新打开之前已关闭的 PR)

一般还需要添加几个 types 来保证 Action 可以自动运行下去

- `edited`
