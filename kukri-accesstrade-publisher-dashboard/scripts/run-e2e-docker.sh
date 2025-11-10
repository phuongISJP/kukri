#!/bin/bash

# Script to run E2E tests in Docker
# Usage: ./scripts/run-e2e-docker.sh [options]
# Options:
#   --build      : Force rebuild Docker images
#   --headed     : Run tests in headed mode (will fail in Docker, for local only)
#   --debug      : Run tests in debug mode
#   --ui         : Run tests with Playwright UI (will fail in Docker)
#   --project    : Run specific project (e.g., chromium-id)
#   --cleanup    : Clean up containers and volumes after tests

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${GREEN}=====================================${NC}"
echo -e "${GREEN}  E2E Tests - Docker Environment${NC}"
echo -e "${GREEN}=====================================${NC}"

# Check if .env.test exists
if [ ! -f .env.test ]; then
    echo -e "${RED}Error: .env.test file not found!${NC}"
    echo -e "${YELLOW}Please create .env.test from .env.test.docker.example:${NC}"
    echo -e "  cp .env.test.docker.example .env.test"
    echo -e "  # Then edit .env.test with your actual test credentials"
    exit 1
fi

# Parse arguments
BUILD_FLAG=""
TEST_COMMAND="test:e2e"
CLEANUP=false
PROJECT=""

while [[ $# -gt 0 ]]; do
    case $1 in
        --build)
            BUILD_FLAG="--build"
            shift
            ;;
        --headed)
            echo -e "${YELLOW}Warning: --headed mode not supported in Docker${NC}"
            shift
            ;;
        --debug)
            TEST_COMMAND="test:e2e:debug"
            shift
            ;;
        --ui)
            echo -e "${YELLOW}Warning: --ui mode not supported in Docker${NC}"
            shift
            ;;
        --project)
            PROJECT="$2"
            shift 2
            ;;
        --cleanup)
            CLEANUP=true
            shift
            ;;
        *)
            echo -e "${RED}Unknown option: $1${NC}"
            exit 1
            ;;
    esac
done

# Build command
if [ -n "$PROJECT" ]; then
    TEST_CMD="playwright test --project=$PROJECT"
else
    TEST_CMD="npm run $TEST_COMMAND"
fi

echo -e "${GREEN}Starting Docker Compose services...${NC}"
docker-compose -f docker-compose.e2e.yml up -d $BUILD_FLAG angular-id angular-vn angular-th

echo -e "${GREEN}Waiting for Angular servers to be healthy...${NC}"
echo -e "${YELLOW}This may take 1-2 minutes for first-time startup...${NC}"

# Wait for services to be healthy
MAX_WAIT=180
WAITED=0
while [ $WAITED -lt $MAX_WAIT ]; do
    if docker-compose -f docker-compose.e2e.yml ps | grep -q "healthy"; then
        HEALTHY_COUNT=$(docker-compose -f docker-compose.e2e.yml ps | grep -c "healthy" || true)
        if [ "$HEALTHY_COUNT" -eq 3 ]; then
            echo -e "${GREEN}All Angular servers are healthy!${NC}"
            break
        fi
    fi
    echo -n "."
    sleep 5
    WAITED=$((WAITED + 5))
done

if [ $WAITED -ge $MAX_WAIT ]; then
    echo -e "${RED}Timeout waiting for services to be healthy${NC}"
    docker-compose -f docker-compose.e2e.yml logs
    docker-compose -f docker-compose.e2e.yml down
    exit 1
fi

echo -e "${GREEN}Running Playwright tests...${NC}"
docker-compose -f docker-compose.e2e.yml run --rm playwright $TEST_CMD

TEST_EXIT_CODE=$?

echo -e "${GREEN}Copying test results from container...${NC}"
# Results are already mounted via volumes, so they're automatically available

if [ $CLEANUP = true ]; then
    echo -e "${GREEN}Cleaning up Docker containers and volumes...${NC}"
    docker-compose -f docker-compose.e2e.yml down -v
else
    echo -e "${YELLOW}Keeping containers running. Stop them with:${NC}"
    echo -e "  docker-compose -f docker-compose.e2e.yml down"
fi

if [ $TEST_EXIT_CODE -eq 0 ]; then
    echo -e "${GREEN}=====================================${NC}"
    echo -e "${GREEN}  ✓ All tests passed!${NC}"
    echo -e "${GREEN}=====================================${NC}"
else
    echo -e "${RED}=====================================${NC}"
    echo -e "${RED}  ✗ Tests failed!${NC}"
    echo -e "${RED}=====================================${NC}"
    echo -e "${YELLOW}View test report:${NC}"
    echo -e "  npm run test:e2e:report"
fi

exit $TEST_EXIT_CODE
