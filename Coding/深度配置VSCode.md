---
title: 深度配置 VSCode
description: VSCode settings.json 配置详情
tag: Coding, Editor, VSCode
last-updated-date: 2026-11-13
---

## VSCode 设置

### 基本设置

- 字体相关设置

代码字体和英文字体, 我自己选的是微软的**等宽字体 Consolas** (其实是因为这个字体当时默认设置的, 用久了就懒得再换了), 并且**开启连字功能** (初学者不推荐开启此功能, 详情转[这里](#为什么初学者不推荐开启连字功能)), 中文字体选的是**微软雅黑** (Windows 系统自带的字体)

```json
"editor.fontFamily": "Consolas, 'Microsoft YaHei UI', monospace",
"editor.fontLigatures": true,
```

**切记: 不要用宋体, 线条太细小**

由于我是常用笔记本电脑进行编程, 字体大小设置得稍微偏大点, 也就选了 16pt 字号大小的

```json
"editor.fontSize": 16,
```

终端字体大小设置为 15pt

```json
"terminal.integrated.fontSize": 15,
```

鼠标滚轮控制字体大小

```json
"editor.mouseWheelZoom": true,
```

- 终端相关设置

- 代码相关设置

当**输入、粘贴、保存**代码时, **自动格式化代码**

```json
"editor.formatOnType": true,
"editor.formatOnPaste": true,
"editor.formatOnSave": true,
```

根据编辑器的视窗宽度**自动换行**

```json
"editor.wordWrap": "on",
```

Tab 的缩进量为 2 个空格单位

```json
"editor.tabSize": 2,
```

- 插件相关设置

插件自动检查更新

```json
"extensions.autoCheckUpdates": true,
```

自动更新已启用的插件

```json
"extensions.autoUpdate": "on",
```

### 懒人专属

如果想直接使用, 那就直接 copy 以下全部代码即可

```json
// Font
"editor.fontFamily": "Consolas, 'Microsoft YaHei UI', monospace",
"editor.fontLigatures": true,
"editor.fontSize": 16,
"terminal.integrated.fontSize": 15,
// About Coding
"editor.formatOnType": true,
"editor.formatOnPaste": true,
"editor.formatOnSave": true,
"editor.wordWrap": "on",
// Extensions
"extensions.autoCheckUpdates": true,
"extensions.autoUpdate": "on",
```

## FAQs

### 为什么初学者不推荐开启连字功能?

主要是因为连字会隐藏代码的真实字符构成, 容易导致语法误解、调试困难和复制粘贴出错
