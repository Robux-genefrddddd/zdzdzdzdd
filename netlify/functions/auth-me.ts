import { Handler } from "@netlify/functions";

export const handler: Handler = async (event) => {
  if (event.httpMethod !== "GET") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  try {
    const authHeader = event.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return {
        statusCode: 401,
        body: JSON.stringify({
          success: false,
          message: "Non autorisé.",
        }),
      };
    }

    const token = authHeader.split(" ")[1];

    try {
      const username = Buffer.from(token, "base64").toString("utf-8");
      return {
        statusCode: 200,
        body: JSON.stringify({
          success: true,
          user: { username },
        }),
      };
    } catch {
      return {
        statusCode: 401,
        body: JSON.stringify({
          success: false,
          message: "Session expirée ou invalide.",
        }),
      };
    }
  } catch (err) {
    console.error(err);
    return {
      statusCode: 500,
      body: JSON.stringify({
        success: false,
        message: "Erreur serveur.",
      }),
    };
  }
};
