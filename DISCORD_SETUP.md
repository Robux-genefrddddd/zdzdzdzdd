# Discord OAuth Setup for Netlify

## Step 1: Create Discord Application

1. Go to [Discord Developer Portal](https://discord.com/developers/applications)
2. Click **"New Application"** button
3. Enter your app name (e.g., "Robux Giveaway")
4. Click **"Create"**

## Step 2: Get Your Credentials

1. In your application dashboard, go to **"General Information"** tab
2. You'll see:
   - **APPLICATION ID** (also called CLIENT ID)
   - **PUBLIC KEY**

Copy the APPLICATION ID somewhere safe.

3. Click **"Reset Secret"** button
   - ⚠️ This will generate a new CLIENT SECRET
   - Copy this secret immediately (you can only see it once!)

Your credentials:
- `DISCORD_CLIENT_ID` = (APPLICATION ID)
- `DISCORD_CLIENT_SECRET` = (the secret you just copied)

## Step 3: Configure OAuth2

1. Still in the Developer Portal, go to **"OAuth2"** → **"General"** tab
2. Under **"Redirects"**, click **"Add Redirect"**
3. Enter: `https://YOUR_NETLIFY_DOMAIN.netlify.app/.netlify/functions/discord-callback`
   - Replace `YOUR_NETLIFY_DOMAIN` with your actual Netlify site name
   - Example: `https://my-giveaway-app.netlify.app/.netlify/functions/discord-callback`
4. Click **"Save Changes"**

## Step 4: Add Credentials to Netlify

1. Go to your Netlify site dashboard
2. Click **Settings** → **Build & deploy** → **Environment**
3. Add two new environment variables:
   - **Key**: `DISCORD_CLIENT_ID` / **Value**: (your APPLICATION ID)
   - **Key**: `DISCORD_CLIENT_SECRET` / **Value**: (your secret)
4. Click **Save**

## Step 5: Redeploy

1. In Netlify, go to **Deploys**
2. Click **"Trigger deploy"** → **"Clear cache and redeploy"**

This ensures the new environment variables are used.

## Step 6: Test

1. Visit your site: `https://YOUR_NETLIFY_DOMAIN.netlify.app`
2. Click the **"Se connecter avec Discord"** button
3. You should be redirected to Discord's authorization page
4. After authorizing, you should be redirected back to your site

## ✅ Verification Checklist

- [ ] Created Discord application
- [ ] Copied APPLICATION ID (CLIENT ID)
- [ ] Copied CLIENT SECRET
- [ ] Added redirect URI to Discord settings
- [ ] Set DISCORD_CLIENT_ID in Netlify
- [ ] Set DISCORD_CLIENT_SECRET in Netlify
- [ ] Triggered redeploy on Netlify
- [ ] Discord login button works on your live site

## 🔒 Security Notes

- **Never** commit your CLIENT_SECRET to git
- **Never** share your CLIENT_SECRET with anyone
- Only use environment variables to store secrets
- If you accidentally expose your secret:
  1. Go to Discord Developer Portal
  2. Click **Reset Secret**
  3. Update the secret in Netlify immediately

## Troubleshooting

### "Invalid OAuth application"
- Check that DISCORD_CLIENT_ID is correct
- Verify it's set in Netlify environment variables
- Redeploy after changing variables

### "Invalid redirect URI"
- Verify the redirect URI in Discord settings matches exactly:
  - Protocol: `https://` (not http)
  - Domain: must be your actual Netlify domain
  - Path: `/.netlify/functions/discord-callback`
  - No trailing slash

### "Authorization failed"
- Check browser console for error messages
- Check Netlify function logs: **Functions** → **View logs**
- Verify CLIENT_SECRET is correct and current

## Environment Variable Format

When setting variables in Netlify, do NOT include quotes:

✅ Correct:
```
DISCORD_CLIENT_ID = 1234567890
DISCORD_CLIENT_SECRET = abc123def456
```

❌ Incorrect:
```
DISCORD_CLIENT_ID = "1234567890"
DISCORD_CLIENT_SECRET = "abc123def456"
```
