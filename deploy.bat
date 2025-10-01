@echo off
REM 3AM Digital Labs Portfolio Deployment Script for Windows
REM This script helps deploy the portfolio to GitHub Pages

echo 🚀 3AM Digital Labs Portfolio Deployment Script
echo ==============================================

REM Check if git is initialized
if not exist ".git" (
    echo ❌ Git repository not initialized. Please run 'git init' first.
    pause
    exit /b 1
)

REM Check if node_modules exists
if not exist "node_modules" (
    echo 📦 Installing dependencies...
    npm install
)

REM Check if gh-pages is installed
npm list gh-pages >nul 2>&1
if errorlevel 1 (
    echo 📦 Installing gh-pages...
    npm install --save-dev gh-pages
)

REM Build the project
echo 🔨 Building project...
npm run build

if errorlevel 1 (
    echo ❌ Build failed. Please check for errors.
    pause
    exit /b 1
)

REM Deploy to GitHub Pages
echo 🚀 Deploying to GitHub Pages...
npm run deploy

if errorlevel 1 (
    echo ❌ Deployment failed. Please check the error messages above.
    pause
    exit /b 1
) else (
    echo ✅ Deployment successful!
    echo 🌐 Your portfolio should be available at:
    echo    https://3AM-Company.github.io/3AM-TM
    echo.
    echo 📝 Don't forget to:
    echo    1. Ensure your repository is set up correctly
    echo    2. Enable GitHub Pages in your repository settings
    echo    3. Wait 5-10 minutes for changes to propagate
)

pause
