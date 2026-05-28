import { Handler } from "@netlify/functions";

const CLIENT_ID = process.env.DISCORD_CLIENT_ID || "1509582048275337217";
const CLIENT_SECRET = process.env.DISCORD_CLIENT_SECRET || "";

export const handler: Handler = async (event, context) => {
  const { code } = event.queryStringParameters || {};

  if (!code) {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: "Missing authorization code" }),
    };
  }

  const redirectUri = `${process.env.URL || "https://yoursite.netlify.app"}/.netlify/functions/discord-callback`;

  try {
    const tokenResponse = await fetch("https://discord.com/api/oauth2/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: CLIENT_ID,
        client_secret: CLIENT_SECRET,
        code: code,
        grant_type: "authorization_code",
        redirect_uri: redirectUri,
      }).toString(),
    });

    const tokenData = (await tokenResponse.json()) as any;

    if (!tokenData.access_token) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: "Failed to get access token" }),
      };
    }

    const userResponse = await fetch("https://discord.com/api/users/@me", {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    });

    const discordUser = (await userResponse.json()) as any;

    if (!discordUser.id) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: "Failed to get Discord user" }),
      };
    }

    const token = Buffer.from(discordUser.id).toString("base64");

    // Redirect to frontend with token
    const frontendUrl = new URL("/", process.env.URL || "https://yoursite.netlify.app");
    frontendUrl.searchParams.append("token", token);
    frontendUrl.searchParams.append("username", discordUser.username);
    frontendUrl.searchParams.append("discord", "true");
    frontendUrl.searchParams.append("discordId", discordUser.id);

    return {
      statusCode: 302,
      headers: {
        Location: frontendUrl.toString(),
      },
      body: "",
    };
  } catch (error) {
    console.error("Discord OAuth error:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "OAuth failed" }),
    };
  }
};
