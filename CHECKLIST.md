# ✅ Netlify Deployment Checklist

## Pre-Deployment

- [ ] Code is committed to GitHub
- [ ] Read `DEPLOYMENT.md`
- [ ] Discord application created (from `DISCORD_SETUP.md`)

## Netlify Deployment (5 min)

- [ ] Create Netlify account at [netlify.com](https://netlify.com)
- [ ] Click "Add new site" → "Import an existing project"
- [ ] Select your GitHub repository
- [ ] Verify build settings:
  - Build command: `pnpm build && pnpm run build:functions`
  - Publish directory: `dist/spa`
  - Functions directory: `netlify/functions`
- [ ] Click "Deploy site"
- [ ] Wait for deployment to complete ✓
- [ ] Note your Netlify domain (e.g., `my-site.netlify.app`)

## Discord Configuration (5 min)

- [ ] Go to [Discord Developer Portal](https://discord.com/developers)
- [ ] Create or open your application
- [ ] Copy `CLIENT ID` (APPLICATION ID)
- [ ] Click "Reset Secret" and copy `CLIENT SECRET`
- [ ] Go to **OAuth2** → **General**
- [ ] Add Redirect URI: `https://YOUR_NETLIFY_DOMAIN.netlify.app/.netlify/functions/discord-callback`
- [ ] Click "Save Changes"

## Netlify Environment Variables (3 min)

- [ ] Go to your site dashboard
- [ ] Click **Settings** → **Build & deploy** → **Environment**
- [ ] Add environment variables:
  - [ ] `DISCORD_CLIENT_ID` = (your CLIENT ID)
  - [ ] `DISCORD_CLIENT_SECRET` = (your CLIENT SECRET)
- [ ] Click "Save"
- [ ] Go to **Deploys** tab
- [ ] Click **"Trigger deploy"** → **"Clear cache and redeploy"**
- [ ] Wait for new deployment to complete

## Testing (5 min)

- [ ] Visit your live site: `https://YOUR_NETLIFY_DOMAIN.netlify.app`
- [ ] Check page loads correctly
- [ ] Check that `/api/ping` works:
  - Open browser console (F12)
  - Run: `fetch('/api/ping').then(r => r.json()).then(console.log)`
  - Should see: `{message: "ping pong"}`
- [ ] Click "Se connecter avec Discord" button
- [ ] You are redirected to Discord authorization
- [ ] After authorization, redirected back to your site
- [ ] Form works (can submit answers)

## Post-Deployment

- [ ] Set up database (Supabase recommended) - see `NETLIFY_SETUP.md`
- [ ] Update functions to use database instead of placeholders
- [ ] Add database credentials as environment variables
- [ ] Test data persistence
- [ ] Monitor function logs for errors

## Optional: Performance

- [ ] Check Netlify Analytics: **Analytics** tab
- [ ] Check function performance: **Functions** → **View logs**
- [ ] Monitor browser DevTools for slow requests

## Troubleshooting

| Problem | Solution |
|---------|----------|
| Blank page | Check function logs in Netlify → Functions |
| 404 on other routes | Verify `public/_redirects` was deployed |
| Discord auth fails | Check CLIENT_ID/SECRET in environment, verify redirect URI |
| Functions return 500 | Check function logs, verify environment variables |
| Changes not showing | Clear Netlify cache: Deploys → Clear cache and redeploy |

## Deployment URLs

Your deployed site will be at one of these:

- Default: `https://random-name-12345.netlify.app`
- Custom (if you set one): `https://your-custom-domain.netlify.app`
- Custom domain: `https://your-domain.com`

## Useful Netlify Links

- Your site: https://app.netlify.com
- Site settings: https://app.netlify.com/sites/YOUR_SITE_NAME/settings
- Function logs: https://app.netlify.com/sites/YOUR_SITE_NAME/functions
- Deployments: https://app.netlify.com/sites/YOUR_SITE_NAME/deploys

## Time Estimate

| Step | Time |
|------|------|
| Netlify deployment | 5 min |
| Discord setup | 5 min |
| Environment variables | 3 min |
| Testing | 5 min |
| **Total** | **18 minutes** |

## Status

Once you've checked everything above:
- ✅ Your site is live on Netlify
- ✅ Discord OAuth works
- ✅ API endpoints respond

You're ready to set up a database for data persistence!

---

**Next**: Read `NETLIFY_SETUP.md` to set up your database
