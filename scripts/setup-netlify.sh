#!/bin/bash

# Netlify Functions Setup Script

echo "🚀 Setting up Netlify Functions deployment..."
echo ""

# Check if pnpm is installed
if ! command -v pnpm &> /dev/null; then
    echo "❌ pnpm is not installed. Please install it first:"
    echo "   npm install -g pnpm"
    exit 1
fi

# Install dependencies
echo "📦 Installing dependencies..."
pnpm install

# Build the project
echo "🔨 Building project..."
pnpm build

# Verify Netlify CLI
if ! command -v netlify &> /dev/null; then
    echo ""
    echo "⚠️  Netlify CLI is not installed."
    echo "   To deploy, install it with: npm install -g netlify-cli"
    echo "   Then run: netlify login && netlify deploy --prod"
else
    echo "✅ Netlify CLI is installed"
fi

echo ""
echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Read DEPLOYMENT.md for detailed instructions"
echo "2. Create Discord OAuth credentials at discord.com/developers"
echo "3. Deploy with: netlify deploy --prod"
echo "4. Set environment variables in Netlify dashboard"
echo "5. Update Discord redirect URI"
echo ""
echo "For more help, see:"
echo "  - NETLIFY_SETUP.md (technical setup)"
echo "  - DEPLOYMENT.md (step-by-step deployment)"
