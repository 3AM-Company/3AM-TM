#!/bin/bash

# 3AM Digital Labs Portfolio Deployment Script
# This script helps deploy the portfolio to GitHub Pages

echo "🚀 3AM Digital Labs Portfolio Deployment Script"
echo "=============================================="

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "❌ Git repository not initialized. Please run 'git init' first."
    exit 1
fi

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Check if gh-pages is installed
if ! npm list gh-pages > /dev/null 2>&1; then
    echo "📦 Installing gh-pages..."
    npm install --save-dev gh-pages
fi

# Build the project
echo "🔨 Building project..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build failed. Please check for errors."
    exit 1
fi

# Deploy to GitHub Pages
echo "🚀 Deploying to GitHub Pages..."
npm run deploy

if [ $? -eq 0 ]; then
    echo "✅ Deployment successful!"
    echo "🌐 Your portfolio should be available at:"
    echo "   https://3AM-Company.github.io/3AM-TM"
    echo ""
    echo "📝 Don't forget to:"
    echo "   1. Ensure your repository is set up correctly"
    echo "   2. Enable GitHub Pages in your repository settings"
    echo "   3. Wait 5-10 minutes for changes to propagate"
else
    echo "❌ Deployment failed. Please check the error messages above."
    exit 1
fi
