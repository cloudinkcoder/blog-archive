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

- `opened` (创建新的 PR)
- `synchronize` (向 PR 的分支推送了新提交, 最常用的 CI 重新跑代码场景)
- `reopened` (重新打开之前已关闭的 PR)
