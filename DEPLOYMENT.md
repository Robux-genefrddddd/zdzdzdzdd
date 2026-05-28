# Deployment Instructions

## Prerequisites

- GitHub account with your repository
- Netlify account (free tier available)
- Discord application for OAuth (created at discord.com/developers)

## Step 1: Prepare Discord OAuth

1. Go to [Discord Developer Portal](https://discord.com/developers/applications)
2. Create or select your application
3. Go to **OAuth2 → General**
   - Copy your `CLIENT ID` and `CLIENT SECRET`
   - Note these down for later

## Step 2: Deploy to Netlify

### Option A: Using Netlify UI (Recommended)

1. Go to [netlify.com](https://netlify.com)
2. Click **"Add new site"** → **"Import an existing project"**
3. Choose **GitHub** as provider
4. Select your repository
5. Click **Deploy site**

**Note**: Netlify should auto-detect settings from `netlify.toml`

### Option B: Using Netlify CLI

```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod
```

## Step 3: Configure Environment Variables

1. Go to your Netlify site dashboard
2. Click **Settings** → **Build & deploy** → **Environment**
3. Add new variables:
   - `DISCORD_CLIENT_ID` = (your Discord client ID)
   - `DISCORD_CLIENT_SECRET` = (your Discord client secret)
   - `PING_MESSAGE` = (optional, default is "ping")

4. Click **Save**

## Step 4: Update Discord OAuth Redirect URI

1. Go to [Discord Developer Portal](https://discord.com/developers/applications)
2. Select your application
3. Go to **OAuth2 → General**
4. Add a new Redirect URL: `https://your-site.netlify.app/.netlify/functions/discord-callback`
   - Replace `your-site` with your actual Netlify domain
5. Click **Save Changes**

## Step 5: Trigger a New Deploy

After updating environment variables, trigger a new deploy:

1. In Netlify dashboard, go to **Deploys**
2. Click **Trigger deploy** → **Clear cache and redeploy**

This ensures the new environment variables are used.

## Verification

1. Visit your site: `https://your-site.netlify.app`
2. Try the Discord login button
3. You should be redirected to Discord authorization
4. After authorization, you should be redirected back to your site

## Troubleshooting

### "Page Not Found" on other routes
- This is normal - the `_redirects` file in `public/` handles routing
- Make sure `public/_redirects` is being deployed

### Discord auth fails
- Verify environment variables are set in Netlify
- Verify the redirect URI matches exactly in Discord settings
- Check browser console for error messages

### Functions return 500 errors
- Check Netlify function logs in dashboard: **Functions** → **View logs**
- Verify environment variables are accessible
- Check the specific function code for issues

## Data Persistence

⚠️ **Important**: The current functions don't persist data to a database. You need to:

1. Choose a database service (Supabase, MongoDB, Firebase, etc.)
2. Update `netlify/functions/*.ts` files to use the database
3. Add database credentials as environment variables

See `NETLIFY_SETUP.md` for detailed instructions.

## Next Deploys

After the initial setup:

```bash
# Make changes locally
git add .
git commit -m "Your changes"
git push

# Your site automatically redeploys on Netlify when you push to main branch
```

You can watch the deploy progress in your Netlify dashboard.
