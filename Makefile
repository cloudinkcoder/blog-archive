.DEFAULT_GOAL := dev
.PHONY: all dev

all: dev

dev:
	npm run docs:dev
