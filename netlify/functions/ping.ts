import { Handler } from "@netlify/functions";

export const handler: Handler = async (event) => {
  const ping = process.env.PING_MESSAGE ?? "ping";
  return {
    statusCode: 200,
    body: JSON.stringify({ message: ping }),
  };
};
