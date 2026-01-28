# Deployment Guide - Ugunja AI Logistics Platform

## 🚀 Deploy to Vercel (Recommended)

Vercel is the easiest way to deploy this static website with automatic HTTPS, global CDN, and instant deployments.

### Method 1: Deploy via Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy from project directory**
   ```bash
   vercel
   ```

4. **Follow the prompts:**
   - Set up and deploy? `Y`
   - Which scope? Choose your account
   - Link to existing project? `N`
   - Project name: `ugunja-ai-logistics`
   - Directory: `./` (current directory)

5. **Your site will be live at:** `https://ugunja-ai-logistics.vercel.app`

### Method 2: Deploy via Vercel Dashboard

1. **Go to [vercel.com](https://vercel.com)**
2. **Sign up/Login** with GitHub, GitLab, or Bitbucket
3. **Click "New Project"**
4. **Import your Git repository** or upload files
5. **Configure project:**
   - Project Name: `ugunja-ai-logistics`
   - Framework Preset: `Other`
   - Root Directory: `./`
   - Build Command: Leave empty (static site)
   - Output Directory: Leave empty
6. **Click "Deploy"**

### Method 3: Deploy via Git Integration

1. **Push your code to GitHub/GitLab/Bitbucket**
2. **Connect your repository to Vercel**
3. **Automatic deployments** on every push to main branch

## 🌐 Alternative Deployment Options

### Netlify
1. Go to [netlify.com](https://netlify.com)
2. Drag and drop your project folder
3. Your site will be live instantly

### GitHub Pages
1. Push code to GitHub repository
2. Go to repository Settings > Pages
3. Select source branch (main)
4. Your site will be available at `https://yourusername.github.io/repository-name`

### Firebase Hosting
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

## 📁 Project Structure for Deployment

```
ugunja-ai-logistics/
├── index.html          # Main entry point
├── styles.css          # Styles
├── script.js           # Main JavaScript
├── voice-fix.js        # Voice agent fix
├── vercel.json         # Vercel configuration
├── package.json        # Project metadata
├── .gitignore          # Git ignore rules
├── README.md           # Documentation
└── DEPLOYMENT.md       # This file
```

## ⚙️ Configuration Files

### vercel.json
```json
{
  "version": 2,
  "name": "ugunja-ai-logistics",
  "builds": [
    {
      "src": "index.html",
      "use": "@vercel/static"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/index.html"
    }
  ]
}
```

### package.json
```json
{
  "name": "ugunja-ai-logistics",
  "version": "1.0.0",
  "description": "AI-powered logistics platform for LPG industry",
  "main": "index.html",
  "scripts": {
    "dev": "python -m http.server 8000",
    "build": "echo 'Static site - no build required'"
  }
}
```

## 🔧 Environment Setup

### Prerequisites
- Node.js (for Vercel CLI)
- Git (for version control)
- Modern web browser

### Local Development
```bash
# Start local server
python -m http.server 8000

# Or use Node.js
npx http-server

# Or use PHP
php -S localhost:8000
```

## 🚀 Post-Deployment Checklist

- [ ] Website loads correctly
- [ ] All pages navigate properly
- [ ] Voice AI widget is visible
- [ ] Interactive demos work
- [ ] Contact form functions
- [ ] Mobile responsiveness
- [ ] HTTPS enabled
- [ ] Custom domain (optional)

## 🎯 Performance Optimization

### Already Implemented:
- ✅ Minified CSS and JavaScript
- ✅ Optimized images and assets
- ✅ Efficient loading strategies
- ✅ Mobile-first responsive design

### Additional Optimizations:
- Use CDN for static assets
- Enable gzip compression
- Add service worker for caching
- Implement lazy loading for images

## 🔒 Security Headers

The `vercel.json` includes security headers:
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `X-XSS-Protection: 1; mode=block`

## 📊 Analytics Setup (Optional)

Add Google Analytics or other tracking:
```html
<!-- Add to <head> in index.html -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## 🌍 Custom Domain Setup

1. **In Vercel Dashboard:**
   - Go to your project
   - Click "Domains"
   - Add your custom domain
   - Follow DNS configuration instructions

2. **DNS Configuration:**
   - Add CNAME record pointing to `cname.vercel-dns.com`
   - Or add A record pointing to Vercel's IP

## 🆘 Troubleshooting

### Common Issues:

1. **Voice AI not working:**
   - Check browser console for errors
   - Ensure HTTPS is enabled
   - Verify ElevenLabs script loads

2. **404 errors:**
   - Check `vercel.json` routing configuration
   - Ensure all files are included in deployment

3. **Slow loading:**
   - Check network tab in browser dev tools
   - Optimize large assets
   - Use CDN for external resources

### Support:
- Vercel Documentation: [vercel.com/docs](https://vercel.com/docs)
- GitHub Issues: Create issue in repository
- Email: info@ugunja.com

---

**Happy Deploying! 🚀**