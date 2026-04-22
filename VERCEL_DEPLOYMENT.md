# 🚀 Deploying SmartHire AI to Vercel

This guide will walk you through deploying the SmartHire AI application to Vercel.

## Prerequisites

Before deploying, make sure you have:
- A [Vercel account](https://vercel.com/signup) (free)
- A [GitHub account](https://github.com) with the project repository
- Git installed on your machine

## Deployment Steps

### Option 1: Using Vercel Dashboard (Recommended for Beginners)

1. **Push your code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: SmartHire AI app"
   git remote add origin https://github.com/YOUR_USERNAME/smarthire-ai.git
   git branch -M main
   git push -u origin main
   ```

2. **Go to [Vercel.com](https://vercel.com)**
   - Sign in with your GitHub account
   - Click "New Project"

3. **Import your repository**
   - Select the `smarthire-ai-simple` repository
   - Click "Import"

4. **Configure the project**
   - **Project Name**: `smarthire-ai` (or your preferred name)
   - **Framework**: `Other`
   - **Root Directory**: `./` (default)
   - Click "Deploy"

5. **Wait for deployment**
   - Vercel will automatically build and deploy your app
   - You'll get a live URL when complete!

### Option 2: Using Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy the project**
   ```bash
   cd c:\Users\NAGASAI\OneDrive\Desktop\bike\smarthire-ai-simple
   vercel
   ```

4. **Answer the setup questions**
   - Set scope to your Vercel account
   - Link to existing project: `N`
   - Project name: `smarthire-ai`
   - Confirm settings: `Y`

5. **Your app is live!**
   - You'll receive a deployment URL
   - Visit it to see your live application

## Environment Variables (If Needed)

If you need to add environment variables:

1. Go to your project settings on Vercel
2. Click "Environment Variables"
3. Add your variables
4. Redeploy

## What's Deployed

The deployment includes:
- ✅ Frontend (HTML, CSS, JavaScript)
- ✅ Backend API (Node.js/Express)
- ✅ All three tools:
  - 📝 Resume Builder
  - 🤖 Resume Improver
  - 🎯 Job Matcher

## Accessing Your App

Once deployed, you can access your app at:
- **Main URL**: `https://your-project-name.vercel.app`
- All features work exactly as in localhost!

## Troubleshooting

### App shows 404 errors
- Check that `vercel.json` is in the root directory
- Ensure all routes are properly configured

### API calls fail
- Make sure the API calls use relative URLs (already configured)
- Check browser console for errors
- Verify backend routes are working

### Deployment fails
- Check build logs in Vercel dashboard
- Ensure `package.json` is in root directory
- Verify all dependencies are installed locally first

## Updates and Redeployment

To update your live app:

1. Make changes locally
2. Commit and push to GitHub
   ```bash
   git add .
   git commit -m "Your message"
   git push
   ```
3. Vercel automatically redeploys on push!

## Support

For more help:
- [Vercel Docs](https://vercel.com/docs)
- [Express on Vercel](https://vercel.com/docs/frameworks/express)

Happy deploying! 🎉
