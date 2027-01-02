---
title: 在 Windows 上图形化界面无脑全量安装
tag: texlive, windows
date: 2021-09-21
---

## 安装 TeX Live

### 下载 ISO 文件

1. [清华大学开源软件镜像站](https://mirrors.tuna.tsinghua.edu.cn/)
2. 进入目录: `CTAN` -> `TeX Live` -> `Images`
3. 下载 `texlive.iso` 文件

也可以直接通过以下链接直接下载 `texlive.iso` 文件:

- [清华镜像 texlive.iso 下载链接](https://mirrors.tuna.tsinghua.edu.cn/CTAN/systems/texlive/Images/texlive.iso)

### 正式安装 TeX Live

1. 下载后双击 `texlive.iso` 即可直接打开 ISO 文件
2. 运行 `install-tl-windows.bat` (适用于 Windows 系统的安装脚本)

此时进入安装选项的配置

1. 从 `Installation root` 选项里修改 texlive 的安装路径, (如果有 D 盘, 最好安装路径改为 D 盘). **务必记住这个安装路径**
2. 点击安装并等待

如果卡住了, 看到最后一行的最后显示 `be patient` (耐心点), 还是继续等待吧. 一直等到最后一行显示 `Installed on platform windows at <刚刚修改过的安装路径>`, 这样才算安装完成

全程大概需要花上差不多一个多小时
