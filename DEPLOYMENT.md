# Deployment Guide - Logic Flow Mapper

## Quick Start

### Local Development
```bash
# Install dependencies
npm install

# Start dev server (auto-opens browser)
npm run dev

# URL: http://localhost:3000
```

### Production Build
```bash
# Build optimized bundle
npm run build

# Preview production build
npm run preview

# Output: dist/ folder ready for deployment
```

---

## Deployment Platforms

### Option 1: Vercel (Recommended)
**Best for:** Fastest deployment with serverless functions

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy from project root
vercel

# Or connect GitHub repo in Vercel dashboard
```

**Environment:** 
- Automatically detects Vite
- Builds on every push
- Auto domain: logic-flow-mapper.vercel.app

### Option 2: Netlify
**Best for:** Continuous deployment from Git

1. Push to GitHub
2. Go to https://netlify.com
3. Click "New site from Git"
4. Select repository
5. Build command: `npm run build`
6. Publish directory: `dist`
7. Deploy!

### Option 3: GitHub Pages
**Best for:** Free static hosting

```bash
# Build
npm run build

# Copy dist contents to docs/
# Commit and push
# Enable GitHub Pages in settings
```

### Option 4: Traditional Hosting
**Best for:** Full control

```bash
# Build locally
npm run build

# Upload dist/ folder to hosting via FTP/SSH
# Configure server to serve index.html for SPA routes
```

---

## Vercel Deployment (Step-by-Step)

### Method A: Git Integration (Recommended)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/logic-flow-mapper
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Visit https://vercel.com/dashboard
   - Click "New Project"
   - Select your GitHub repo
   - Vercel auto-detects settings
   - Click "Deploy"

3. **Wait for Build** (~2-3 minutes)
   - Vercel builds your app
   - Runs `npm run build`
   - Deploys to Vercel CDN
   - Live URL appears

4. **Configure Domain**
   - Click "Domains" in project settings
   - Add custom domain or use default

### Method B: Vercel CLI

```bash
# 1. Install CLI
npm install -g vercel

# 2. Login
vercel login

# 3. Deploy
vercel

# 4. Follow prompts:
# - Link to existing project? (no for first time)
# - Set project name: logic-flow-mapper
# - Framework preset: Vite
# - Build command: npm run build
# - Output directory: dist

# 5. Get URL from output
```

---

## Performance Optimization

### Build Optimization
```bash
npm run build
# Outputs:
# dist/index.html          ~2 KB
# dist/index-HASH.js       ~80 KB (gzipped: ~25 KB)
# dist/index-HASH.css      ~15 KB (gzipped: ~4 KB)
```

### Tree-Shaking
- Unused code removed automatically
- Zustand: ~2 KB
- Lucide icons: Only used icons bundled
- React: Production build (~42 KB)

### Code Splitting
```javascript
// Future optimization:
const ValidationPanel = lazy(() => 
  import('./components/ValidationPanel')
);
```

---

## Environment Variables (if needed)

Create `.env.local`:
```
VITE_API_URL=https://api.example.com
VITE_APP_VERSION=1.0.0
```

Access in code:
```typescript
const apiUrl = import.meta.env.VITE_API_URL;
```

---

## CI/CD Pipeline Example

### GitHub Actions Workflow
Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm install
      - run: npm run build
      - uses: vercel/action@v4
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

---

## Monitoring & Analytics

### Add Google Analytics
```typescript
// src/main.tsx
import ReactGA from 'react-ga4';

ReactGA.initialize('GA_MEASUREMENT_ID');

// Track page views automatically
```

### Error Tracking
```typescript
// Integrate Sentry
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "YOUR_SENTRY_DSN",
  environment: import.meta.env.MODE,
});
```

---

## Troubleshooting

### Build Fails
```bash
# Clear node_modules
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Port Already in Use
```bash
# Change port in vite.config.ts
server: {
  port: 3001,
  open: true,
}
```

### TypeScript Errors
```bash
# Check types
npx tsc --noEmit

# Fix issues
npm run lint -- --fix
```

### Slow Performance
```bash
# Check bundle size
npm run build
# Use: npm install -g http-server
# http-server dist/

# Analyze with: Webpack Bundle Analyzer
```

---

## Production Checklist

- [ ] Environment variables configured
- [ ] Error handling for edge cases
- [ ] Analytics integrated
- [ ] SEO meta tags added
- [ ] Favicon configured
- [ ] 404 page handling
- [ ] Performance benchmarks met
- [ ] Security headers configured
- [ ] CORS policies set
- [ ] Caching strategy implemented

---

## Support & Debugging

### Local Debug Build
```bash
# Debug with source maps
npm run dev

# Open DevTools (F12)
# Sources tab shows original TypeScript code
```

### Production Debug
```bash
# Keep source maps in production (optional)
// vite.config.ts
build: {
  sourcemap: true,  // Include source maps
}
```

---

**Your app is now ready to deploy! 🚀**

Choose your platform above and follow the steps. In 5-10 minutes, your Logic Flow Mapper will be live on the internet!
