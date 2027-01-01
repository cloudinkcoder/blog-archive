## Blog (Archive)

### Command

首先需要安装 vitepress (尤其是第一次运行)

```shell
npm add -D vitepress
```

会在当前目录生成 `package.json` 文件

如果已有 `package.json` 文件, 那就直接运行

```shell
npm install
```

会在当前目录生成 `package-lock.json` 文件和 `node_modules` 文件夹

然后使用 `make` 或 `make dev` 命令即可在本地开发

```shell
# 本地开发 (热更新)
npm run docs:dev
# 构建静态站点到 docs/.vitepress/dist
npm run docs:build
# 本地预览构建结果
npm run docs:preview
```
