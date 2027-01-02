---
title: 在 Windows 上定制化安装
date: 2023-07-12
---

## 下载 ISO 文件

以下镜像站都可以下载到 TeX Live 的 ISO 文件

- [清华镜像站](https://mirrors.tuna.tsinghua.edu.cn/)
- [中科大镜像站](https://mirrors.ustc.edu.cn/)
- [阿里云镜像站](https://developer.aliyun.com/mirror/)

## 定制化安装

执行 `install-tl-windows.bat` 安装脚本进入配置选项界面

由于我们只使用中文和英文来写 LaTeX, 其他语言都不用装上去

中文需要选择 `Chinese` 和 `Chinese/Japanese/Korean (base)`, 如果没有选择 CJK, 也会出现各种报错的

英文选择 `US and UK English`

取消安装 `字体/宏包文档目录树` 和 `字体/宏包源码目录树`, 至于为什么, 请转阅[另外一篇文章](./texlive安装时的疑惑.md)

配置完安装选项, 开始安装, 耐心等待安装完成即可
