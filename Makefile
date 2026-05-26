.PHONY: help install setup test test-watch generate generate-light clean

help: ## Show this help
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-15s\033[0m %s\n", $$1, $$2}'

install: ## Install dependencies
	@npm install

setup: install ## Install dependencies and Playwright Chromium
	@npx playwright install chromium

test: ## Run tests
	@npx vitest run

test-watch: ## Run tests in watch mode
	@npx vitest

generate: ## Generate OGP image (usage: make generate title="タイトル" out=out/ogp.png)
	node generate-ogp.mjs "$(title)" $(if $(out),$(out),out/ogp.png) \
		$(if $(subtitle),--subtitle "$(subtitle)",) \
		$(if $(tags),--tags "$(tags)",) \
		$(if $(blog),--blog-name "$(blog)",) \
		$(if $(title_size),--title-size $(title_size),)

generate-light: ## Generate OGP image in lightweight mode
	node generate-ogp.mjs "$(title)" $(if $(out),$(out),out/ogp-light.png) \
		--lightweight \
		$(if $(subtitle),--subtitle "$(subtitle)",) \
		$(if $(tags),--tags "$(tags)",) \
		$(if $(blog),--blog-name "$(blog)",) \
		$(if $(title_size),--title-size $(title_size),)

title := Example Title
subtitle := Example Subtitle
tags := tag1,tag2,tag3
blog := Example Blog
title_size := 48
gen-example: clean ## Generate example OGP image
	@make generate title="$(title)" subtitle="$(subtitle)" tags="$(tags)" blog="$(blog)" title_size="$(title_size)"
	@make generate-light title="$(title)" subtitle="$(subtitle)" tags="$(tags)" blog="$(blog)" title_size="$(title_size)"

clean: ## Remove generated images
	@rm -v out/*.png 2>/dev/null || true
