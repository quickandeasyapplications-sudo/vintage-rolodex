# GitHub Pages Deployment Guide for Vintage Rolodex Demo

This guide provides step-by-step instructions for deploying the Vintage Rolodex application to GitHub Pages.

## Prerequisites

Before you begin, ensure you have:

1. **GitHub Account**: A GitHub account where you can create repositories
2. **Git Installed**: Git command-line tool installed on your computer
3. **Node.js and pnpm**: Node.js (v18+) and pnpm package manager installed

## Deployment Steps

### Step 1: Create a GitHub Repository

1. Go to [GitHub](https://github.com) and log in to your account
2. Click the **"+"** icon in the top right corner and select **"New repository"**
3. Repository settings:
   - **Repository name**: `vintage-rolodex-demo` (or any name you prefer)
   - **Description**: "A nostalgic digital contact manager with vintage aesthetics"
   - **Visibility**: Public (required for free GitHub Pages)
   - **Do NOT** initialize with README, .gitignore, or license (we already have these)
4. Click **"Create repository"**

### Step 2: Extract and Navigate to Project

1. Extract the `vintage-rolodex.zip` file to a location on your computer
2. Open a terminal/command prompt and navigate to the extracted folder:
   ```bash
   cd path/to/vintage-rolodex
   ```

### Step 3: Update Configuration (If Needed)

If you used a different repository name than `vintage-rolodex-demo`, you need to update two files:

**File 1: `package.json`**
- Open `package.json`
- Find the line: `"homepage": "https://YOUR_USERNAME.github.io/vintage-rolodex-demo",`
- Replace `YOUR_USERNAME` with your GitHub username
- Replace `vintage-rolodex-demo` with your repository name if different

**File 2: `vite.config.js`**
- Open `vite.config.js`
- Find the line: `base: '/vintage-rolodex-demo/',`
- Replace `vintage-rolodex-demo` with your repository name if different

### Step 4: Install Dependencies

In the terminal, run:
```bash
pnpm install
```

If you don't have pnpm installed, install it first:
```bash
npm install -g pnpm
```

### Step 5: Initialize Git and Connect to GitHub

Run the following commands in sequence:

```bash
# Initialize git repository (if not already initialized)
git init

# Add all files to git
git add .

# Commit the files
git commit -m "Initial commit: Vintage Rolodex demo application"

# Add your GitHub repository as remote (replace with your actual repository URL)
git remote add origin https://github.com/YOUR_USERNAME/vintage-rolodex-demo.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**Replace `YOUR_USERNAME`** with your actual GitHub username in the remote URL.

### Step 6: Deploy to GitHub Pages

Once your code is pushed to GitHub, deploy to GitHub Pages:

```bash
pnpm run deploy
```

This command will:
1. Build the production version of the application
2. Create a `gh-pages` branch
3. Push the built files to the `gh-pages` branch

### Step 7: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click on **"Settings"** tab
3. Scroll down to **"Pages"** in the left sidebar
4. Under **"Source"**, ensure it's set to:
   - **Branch**: `gh-pages`
   - **Folder**: `/ (root)`
5. Click **"Save"** if you made any changes

### Step 8: Access Your Deployed Application

After a few minutes, your application will be live at:

```
https://YOUR_USERNAME.github.io/vintage-rolodex-demo/
```

Replace `YOUR_USERNAME` with your GitHub username and `vintage-rolodex-demo` with your repository name if different.

## Updating the Deployment

To update your deployed application after making changes:

1. Make your changes to the source code
2. Commit the changes:
   ```bash
   git add .
   git commit -m "Description of your changes"
   git push origin main
   ```
3. Redeploy to GitHub Pages:
   ```bash
   pnpm run deploy
   ```

## Troubleshooting

### Issue: "gh-pages not found" error

**Solution**: Ensure gh-pages is installed:
```bash
pnpm install gh-pages --save-dev
```

### Issue: Blank page or 404 errors

**Solution**: Check that the `base` path in `vite.config.js` matches your repository name:
```javascript
base: '/your-repo-name/',
```

### Issue: Assets not loading

**Solution**: Verify the `homepage` in `package.json` matches your GitHub Pages URL:
```json
"homepage": "https://your-username.github.io/your-repo-name"
```

### Issue: Permission denied when pushing to GitHub

**Solution**: You may need to authenticate with GitHub. Use one of these methods:
- **HTTPS**: Use a Personal Access Token instead of password
- **SSH**: Set up SSH keys for GitHub

## Custom Domain (Optional)

To use a custom domain:

1. In your repository, go to **Settings** > **Pages**
2. Under **"Custom domain"**, enter your domain name
3. Configure your domain's DNS settings to point to GitHub Pages
4. Add a `CNAME` file to the `public` folder with your domain name

## Demo Features

The deployed demo includes:

- **15 pre-filled contacts** with diverse information
- **Multiple tags**: Work, Tech, Business, Personal, Creative, etc.
- **Favorites**: 7 contacts marked as favorites
- **Full functionality**: Add, edit, delete, search, filter by tags
- **Import/Export**: CSV, JSON, and vCard formats
- **Vintage aesthetics**: Brass-gold styling, page-flip animations, sound effects

## Support

For issues or questions:
- Check the main `README.md` and `DOCUMENTATION.md` files
- Review the `DEPLOYMENT.md` for general deployment information
- Visit the GitHub repository issues page

---

**Congratulations!** Your Vintage Rolodex demo is now live on GitHub Pages and ready for users to interact with.

