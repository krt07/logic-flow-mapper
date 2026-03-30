# 🚀 Quick Start Guide

## 5-Minute Setup

### Step 1: Install Dependencies
```bash
cd e:\newtask\logic-flow-mapper
npm install
```

### Step 2: Start Dev Server
```bash
npm run dev
```

**Browser opens automatically at** `http://localhost:3000`

### Step 3: Create Your First Logic

1. Click the **"New Logic"** button
2. Type condition: `user.age > 18`
3. Press Enter or click outside the field
4. Click **"+ Add If-Then"** button
5. Add child condition: `isPremium === true`
6. Notice the **green checkmark** ✓ - validation passed!

---

## Testing Cycle Detection

### Prevent a Cycle
1. Create two nodes: Node A (parent) and Node B (child)
2. Click **"Link"** on Node B
3. Try to link back to Node A
4. ⚠️ **System prevents it** with error message
5. Validation shows red indicator

---

## Build for Production

```bash
npm run build
```

This creates optimized files in `dist/` folder (~100 KB total, gzipped ~30 KB)

---

## Deploy to Web

### Option 1: Vercel (Easiest)
```bash
npm install -g vercel
vercel
# Follow prompts → Live in 2 minutes!
```

### Option 2: Netlify
- Push to GitHub
- Connect repo to Netlify
- Auto-deploys on every push

### Option 3: GitHub Pages
- Run `npm run build`
- Upload `dist/` to GitHub Pages
- Static hosting ready

---

## File Structure Quick Reference

| File | Purpose |
|------|---------|
| `src/types.ts` | Data structure definitions |
| `src/cycleDetector.ts` | DFS cycle detection |
| `src/store.ts` | State management |
| `src/App.tsx` | Main UI layout |
| `src/components/NodeEditor.tsx` | Node editor (recursive) |
| `src/components/ValidationPanel.tsx` | Validation display |
| `README.md` | Full documentation |
| `ARCHITECTURE.md` | Design decisions |
| `DEPLOYMENT.md` | Deployment guide |

---

## Common Commands

```bash
npm run dev          # Start dev server
npm run build        # Production build
npm run preview      # Preview production build
npm run lint         # Check code quality
```

---

## Key Features

✅ **Create nested conditions** - Click "+ Add If-Then"  
✅ **Link nodes** - Connect any two nodes  
✅ **Cycle detection** - Automatic prevention  
✅ **Real-time validation** - Green/red indicators  
✅ **Performance** - Handles 5000+ nodes  
✅ **TypeScript** - Full type safety  

---

## Troubleshooting

**Port 3000 already in use?**
```bash
# Change port in vite.config.ts
server: { port: 3001 }
```

**Module not found?**
```bash
rm -rf node_modules package-lock.json
npm install
```

**TypeScript errors?**
```bash
npx tsc --noEmit  # Check types
```

---

## Next Steps

1. Read [README.md](README.md) for full documentation
2. Check [ARCHITECTURE.md](ARCHITECTURE.md) for design details
3. See [EXAMPLES.md](EXAMPLES.md) for usage patterns
4. Follow [DEPLOYMENT.md](DEPLOYMENT.md) to go live

---

**Your app is ready to use! 🎉**

Questions? Check the documentation files above.
