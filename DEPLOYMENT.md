# 🚀 Deployment Guide

This guide will help you deploy the 3AM Digital Labs Portfolio to GitHub Pages.

## 📋 Prerequisites

- GitHub account
- Git installed on your local machine
- Node.js (version 14 or higher)
- npm or yarn package manager

## 🔧 Step-by-Step Deployment

### 1. Create GitHub Repository

1. Go to [GitHub](https://github.com) and sign in
2. Click the "+" icon in the top right corner
3. Select "New repository"
4. Name your repository: `3AM-TM`
5. Add description: "3AM Digital Labs - Digital Transformation Portfolio"
6. Make it **Public** (required for free GitHub Pages)
7. Don't initialize with README (we already have one)
8. Click "Create repository"

### 2. Update Homepage URL

**Important**: Replace `yourusername` with your actual GitHub username in these files:

#### Update `package.json`:
```json
"homepage": "https://3AM-Company.github.io/3AM-TM"
```

#### Update `public/index.html`:
Replace all instances of `yourusername` with your GitHub username in the Open Graph and Twitter meta tags.

### 3. Initialize Git and Push to GitHub

```bash
# Initialize git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: 3AM Digital Labs Portfolio"

# Add remote origin
git remote add origin https://github.com/3AM-Company/3AM-TM.git

# Push to main branch
git push -u origin main
```

### 4. Install Dependencies and Deploy

```bash
# Install dependencies
npm install

# Install gh-pages for deployment
npm install --save-dev gh-pages

# Deploy to GitHub Pages
npm run deploy
```

### 5. Enable GitHub Pages

1. Go to your repository on GitHub
2. Click on "Settings" tab
3. Scroll down to "Pages" section
4. Under "Source", select "Deploy from a branch"
5. Select "gh-pages" branch
6. Select "/ (root)" folder
7. Click "Save"

### 6. Access Your Live Site

Your portfolio will be available at:
```
https://3AM-Company.github.io/3AM-TM
```

## 🔄 Updating the Site

After making changes to your code:

```bash
# Add changes
git add .

# Commit changes
git commit -m "Update portfolio content"

# Push to main branch
git push origin main

# Deploy updates
npm run deploy
```

## 🛠️ Alternative: GitHub Actions (Automatic Deployment)

The repository includes a GitHub Actions workflow that automatically deploys when you push to the main branch.

### Enable GitHub Actions:

1. Go to your repository on GitHub
2. Click on "Actions" tab
3. Click "I understand my workflows, go ahead and enable them"
4. The workflow will run automatically on every push to main

## 🔍 Troubleshooting

### Common Issues:

1. **404 Error**: Make sure the homepage URL in `package.json` matches your repository name
2. **Build Fails**: Check that all dependencies are installed with `npm install`
3. **Deploy Fails**: Ensure you have push permissions to the repository
4. **Site Not Loading**: Wait 5-10 minutes for GitHub Pages to propagate changes

### Check Deployment Status:

1. Go to your repository on GitHub
2. Click on "Actions" tab
3. Check the status of your latest workflow run

## 📱 Testing

After deployment, test your site on:
- Desktop browsers (Chrome, Firefox, Safari, Edge)
- Mobile devices
- Different screen sizes
- Touch interactions

## 🎯 Next Steps

1. **Custom Domain** (Optional): Add a custom domain in GitHub Pages settings
2. **Analytics**: Add Google Analytics or similar tracking
3. **SEO**: Optimize meta tags and content for search engines
4. **Performance**: Monitor and optimize loading times

## 📞 Support

If you encounter any issues:
1. Check the GitHub Actions logs
2. Verify all configuration steps
3. Ensure all dependencies are installed
4. Check the browser console for errors

---

**Happy Deploying! 🚀**
