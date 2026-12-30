.DEFAULT_GOAL := dev
.PHONY: all dev build preview

all: build preview

# 本地开发 (热更新)
dev:
	npm run docs:dev

# 构建静态站点到 docs/.vitepress/dist
build:
	npm run docs:build

# 本地预览构建结果
preview:
	npm run docs:preview
