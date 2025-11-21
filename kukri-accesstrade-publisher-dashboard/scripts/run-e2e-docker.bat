@echo off
REM Script to run E2E tests in Docker on Windows

echo =====================================
echo   E2E Tests - Docker Environment
echo =====================================

REM Check if .env.test exists
if not exist .env.test (
    echo Error: .env.test file not found!
    echo Please create .env.test from .env.test.docker.example:
    echo   copy .env.test.docker.example .env.test
    echo   REM Then edit .env.test with your actual test credentials
    exit /b 1
)

echo Starting Docker Compose services...
docker-compose -f docker-compose.e2e.yml up -d --build angular-id angular-vn angular-th

echo Waiting for Angular servers to be healthy...
echo This may take 1-2 minutes for first-time startup...
timeout /t 60 /nobreak

echo Running Playwright tests...
docker-compose -f docker-compose.e2e.yml run --rm playwright npm run test:e2e

set TEST_EXIT_CODE=%ERRORLEVEL%

echo.
if %TEST_EXIT_CODE% EQU 0 (
    echo =====================================
    echo   All tests passed!
    echo =====================================
) else (
    echo =====================================
    echo   Tests failed!
    echo =====================================
    echo View test report:
    echo   npm run test:e2e:report
)

echo.
echo Stop containers with:
echo   docker-compose -f docker-compose.e2e.yml down

exit /b %TEST_EXIT_CODE%
