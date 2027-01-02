---
title: 在 WSL2 上挂载 ISO 使用 GUI 定制化安装
date: 2024-04-04
---

使用 LaTeX 也有一段时间了, 但是文档篇幅变长以后, LaTeX 编译速度就非常慢

在 TeX Stack Exchange 看到是说, LaTeX 在编译时需要频繁调用字体, 而在 Windows 调用字体速度太慢, 所以可以考虑切换到 Linux 系统来编译 LaTeX 文件

这篇文章记载, 如何利用 Windows10 里的 WSL2 安装 TeX Live

去镜像站下载 texlive 的 ISO 文件放在 D 盘根目录

在安装 Linux 发行版后就可以开始安装 TeX Live 了

1. 从 WSL2 进入 Windows10 的 D 盘: `cd /mnt/d`
2. `md5sum texlive.iso` 主要是验证这个文件是不是完整的 (一般情况都没问题, 这一步不是很必要)
3. 安装图像化界面必备的 `perl-tk` 组件, 中途需要 y 继续: `sudo apt install -y perl-tk tk`
4. 在 `/mnt` 目录新建一个目录 `iso`: `sudo mkdir -p /mnt/iso`
5. 在 Windows10 把 texlive 挂载起来, 一般为 E 盘
6. 挂载虚拟 E 盘到 `/mnt/iso` 目录: `sudo mount -t drvfs E: /mnt/iso`
7. 挂载后验证是否挂载成功 (如果显示文件内容即成功): `sudo ls -l /mnt/iso`
8. 进入挂载好的目录: `cd /mnt/iso`
9. 通过图形化界面启动 texlive 的安装程序: `sudo ./install-tl -gui`

接下来是 texlive 熟悉的安装界面, 推荐安装到 `/home` 目录下

等待安装完成后

1. 先退出挂载好的 `iso` 目录 再取消挂载: `cd ..`, 要不然无法关闭正在运行的任务
2. 取消挂载: `sudo umount /mnt/iso`
3. 在 Windows10 此电脑里将 E 盘弹出
