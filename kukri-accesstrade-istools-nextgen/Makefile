# Makefile for Docker commands

.PHONY: help build build-dev up up-dev down down-dev clean logs logs-dev test test-e2e

# Default target
help: ## Show this help message
	@echo 'Usage: make [target]'
	@echo ''
	@echo 'Available targets:'
	@awk 'BEGIN {FS = ":.*?## "} /^[a-zA-Z_-]+:.*?## / {printf "  %-20s %s\n", $$1, $$2}' $(MAKEFILE_LIST)

# ===========================================
# PRODUCTION COMMANDS
# ===========================================

build: ## Build the production Docker image with BuildKit
	DOCKER_BUILDKIT=1 docker-compose build

up: ## Start production services
	docker-compose up -d

down: ## Stop production services
	docker-compose down

logs: ## Show production logs
	docker-compose logs -f

clean: ## Clean up Docker resources
	docker-compose down -v
	docker system prune -f

# ===========================================
# DEVELOPMENT COMMANDS
# ===========================================

build-dev: ## Build the development Docker image with BuildKit
	DOCKER_BUILDKIT=1 docker-compose -f docker-compose.dev.yml build

up-dev: ## Start development services
	docker-compose -f docker-compose.dev.yml up -d

up-dev-with-db: ## Start development with database
	docker-compose -f docker-compose.dev.yml --profile with-db up -d

up-dev-with-redis: ## Start development with Redis
	docker-compose -f docker-compose.dev.yml --profile with-redis up -d

up-dev-all: ## Start development with all optional services
	docker-compose -f docker-compose.dev.yml --profile with-db --profile with-redis up -d

down-dev: ## Stop development services
	docker-compose -f docker-compose.dev.yml down

logs-dev: ## Show development logs
	docker-compose -f docker-compose.dev.yml logs -f

# ===========================================
# MONITORING COMMANDS
# ===========================================

up-monitoring: ## Start with monitoring stack
	docker-compose --profile monitoring up -d

up-full: ## Start with nginx and monitoring
	docker-compose --profile with-nginx --profile monitoring up -d

# ===========================================
# TESTING COMMANDS
# ===========================================

test: ## Run unit tests in Docker
	docker-compose exec app npm test

test-e2e: ## Run E2E tests in Docker
	docker-compose exec app npm run test:e2e

test-coverage: ## Run test coverage in Docker
	docker-compose exec app npm run test:coverage

# ===========================================
# UTILITY COMMANDS
# ===========================================

shell: ## Open shell in production container
	docker-compose exec app sh

shell-dev: ## Open shell in development container
	docker-compose -f docker-compose.dev.yml exec app-dev sh

rebuild: ## Rebuild production container without cache
	DOCKER_BUILDKIT=1 docker-compose build --no-cache

rebuild-dev: ## Rebuild development container without cache
	DOCKER_BUILDKIT=1 docker-compose -f docker-compose.dev.yml build --no-cache

status: ## Show status of all services
	docker-compose ps

# ===========================================
# SETUP COMMANDS
# ===========================================

init: ## Initialize project for Docker
	cp .env.docker .env
	@echo 'Environment file created. Please update .env with your actual values.'

setup-dev: ## Setup development environment
	cp .env.example .env.local
	@echo 'Development environment file created from example.'