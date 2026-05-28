# Migration to Netlify Functions

This project has been refactored to use Netlify Functions instead of a persistent Express server. This allows the application to work on Netlify's serverless infrastructure.

## What Changed

### Old Architecture
- Express server running 24/7
- API routes at `/api/*`
- File-based data storage

### New Architecture
- Netlify Functions (serverless)
- API routes still at `/api/*` but routed to Netlify Functions via `_redirects`
- Functions are compiled from TypeScript to JavaScript during build

## Setup on Netlify

### 1. Connect Repository
1. Go to [netlify.com](https://netlify.com)
2. Click "Add new site" → "Import an existing project"
3. Select your GitHub repository

### 2. Configure Build Settings
When asked, use these settings:
- **Build command**: `pnpm build && pnpm run build:functions`
- **Publish directory**: `dist/spa`
- **Functions directory**: `netlify/functions`

Or it should auto-detect from `netlify.toml`

### 3. Environment Variables
Add these to your Netlify site settings (Settings → Build & deploy → Environment):

```
DISCORD_CLIENT_ID=your_discord_client_id
DISCORD_CLIENT_SECRET=your_discord_client_secret
PING_MESSAGE=custom_ping_message (optional)
```

### 4. Update Discord OAuth Redirect URI
In your Discord Developer Portal:
1. Go to your application settings
2. Update OAuth2 → Redirects to: `https://your-netlify-domain.netlify.app/.netlify/functions/discord-callback`

## Important Notes

### Data Persistence
⚠️ **Netlify Functions do not have persistent file storage**

The current functions use placeholder implementations that don't actually persist data. You need to:

1. **Use a Database** - Connect to a database service:
   - Supabase (PostgreSQL)
   - MongoDB Atlas
   - Firebase Firestore
   - AWS DynamoDB
   - Prisma with any supported database

2. **Update Functions** - Modify the `netlify/functions/*.ts` files to:
   - Connect to your database
   - Replace file-based operations with database queries

Example with Supabase:
```typescript
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_KEY!
);

// In your function:
const { data, error } = await supabase
  .from("submissions")
  .select("*")
  .eq("username", username);
```

### Cold Starts
Netlify Functions may experience "cold starts" (slight delay on first invocation). This is normal.

### Build Time
Functions are compiled during the build process. The `build:functions` script uses TypeScript compiler to convert `.ts` files to `.js`.

## Local Development

For local development, you can still use the Express server or test Netlify Functions locally:

```bash
# Using Netlify CLI (if installed)
netlify dev

# Or standard development
pnpm dev
```

## Troubleshooting

### 404 on API calls
- Check that `netlify.toml` has correct `functions` directory
- Verify function names match the redirects in `_redirects`
- Check that functions are being compiled in the build logs

### Environment variables not working
- Verify they're set in Netlify dashboard
- Check function code uses `process.env.VARIABLE_NAME`
- Redeploy after adding/changing variables

### Discord OAuth fails
- Verify `DISCORD_CLIENT_ID` and `DISCORD_CLIENT_SECRET` are correct
- Check redirect URI matches exactly in Discord settings
- Ensure the function `discord-callback` is receiving the code parameter

## Next Steps

1. ✅ Functions are deployed on Netlify
2. ⚠️ **TODO**: Set up a database for data persistence
3. ⚠️ **TODO**: Update function files to use the database
4. ⚠️ **TODO**: Set environment variables in Netlify
5. ⚠️ **TODO**: Update Discord OAuth redirect URI
