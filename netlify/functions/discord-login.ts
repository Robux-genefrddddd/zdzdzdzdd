import { Handler } from "@netlify/functions";

const CLIENT_ID = process.env.DISCORD_CLIENT_ID || "1509582048275337217";

export const handler: Handler = async (event, context) => {
  const scope = "identify";
  const redirectUri = `${process.env.URL || "https://yoursite.netlify.app"}/.netlify/functions/discord-callback`;

  const authUrl = new URL("https://discord.com/oauth2/authorize");
  authUrl.searchParams.append("client_id", CLIENT_ID);
  authUrl.searchParams.append("redirect_uri", redirectUri);
  authUrl.searchParams.append("response_type", "code");
  authUrl.searchParams.append("scope", scope);

  return {
    statusCode: 200,
    body: JSON.stringify({ authUrl: authUrl.toString() }),
  };
};
