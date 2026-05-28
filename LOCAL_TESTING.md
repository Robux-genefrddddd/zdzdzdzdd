# Local Testing Before Deploying

Test your app locally before pushing to Netlify to catch any issues early.

## Prerequisites

```bash
# Install dependencies
pnpm install

# Build everything
pnpm build
```

## Option 1: Test with Express Server (Easiest)

This runs the React app locally with the Express server.

```bash
pnpm dev
```

Then visit: http://localhost:8080

Test:
- ✓ App loads
- ✓ Buttons work
- ✓ Try `/api/ping` in browser console: `fetch('/api/ping').then(r => r.json()).then(console.log)`
- ✓ Discord login button (will fail until you set env vars, but should not error)

## Option 2: Test Netlify Functions Locally

Install and test with actual Netlify Functions:

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Run dev server with Netlify Functions
netlify dev
```

Then visit: http://localhost:8888

This simulates the real Netlify environment more closely.

## Option 3: Build & Test Production Build

```bash
# Build for production
pnpm build
pnpm build:functions

# Serve the built files locally
npx http-server dist/spa
```

Then visit: http://localhost:8080

## What to Test

### 1. Page Loads ✓
- Does the home page load without errors?
- Are there any console errors (F12 → Console)?

### 2. API Endpoints ✓
Open browser console and run:
```javascript
fetch('/api/ping').then(r => r.json()).then(console.log)
```

Should output: `{message: "ping pong"}`

### 3. Navigation ✓
- Can you navigate between pages?
- Do back/forward buttons work?

### 4. Forms ✓
- Can you fill out the form?
- Does form validation work?
- Can you submit (might fail without database)?

### 5. Discord Auth (if env vars are set) ✓
- Click "Se connecter avec Discord"
- You should be redirected to Discord's authorization page
- After authorizing, should come back to your site

## Setting Environment Variables for Local Testing

### Discord OAuth Testing

1. Create a `.env.local` file in your project root:
```
DISCORD_CLIENT_ID=your_client_id
DISCORD_CLIENT_SECRET=your_client_secret
```

2. Add a redirect URI in Discord Developer Portal:
   - URL: `http://localhost:8080/.netlify/functions/discord-callback`
   - (or `http://localhost:8888/.netlify/functions/discord-callback` if using `netlify dev`)

3. Restart dev server

## Troubleshooting Local Issues

### "Cannot find module" errors
```bash
pnpm install
```

### "Port already in use"
```bash
# Kill process on port 8080
kill $(lsof -t -i:8080)

# Or use different port
PORT=3000 pnpm dev
```

### API returns 404
Check that:
1. The API endpoint exists in the corresponding function
2. Function files are in `netlify/functions/`
3. Build includes functions: `pnpm build:functions`

### Discord auth doesn't work
- Verify `DISCORD_CLIENT_ID` and `DISCORD_CLIENT_SECRET` in `.env.local`
- Verify redirect URI is registered in Discord settings
- Check browser console for error messages

## Before Pushing to GitHub

Checklist:
- [ ] No console errors in F12
- [ ] Home page loads
- [ ] `/api/ping` returns correct response
- [ ] Forms don't crash
- [ ] Navigation works
- [ ] No build warnings (warnings are OK, errors are not)

## TypeScript Type Checking

Verify everything type-checks:
```bash
pnpm typecheck
```

Should complete without errors.

## Build Verification

Verify the build completes without critical errors:
```bash
pnpm build
```

Check that:
- ✓ React build completes (`dist/spa/` created)
- ✓ Functions compile successfully (no errors shown)

## File Size Check

After building:
```bash
du -sh dist/spa
du -sh netlify/functions
```

Should be reasonable sizes:
- React app: typically 100-300 KB
- Functions: tiny (a few KB each)

## Ready to Deploy?

If all above checks pass:

1. Commit your changes: `git add . && git commit -m "Ready for Netlify"`
2. Push to GitHub: `git push`
3. Follow DEPLOYMENT.md

---

**Tip**: Always test locally first before deploying to Netlify!
