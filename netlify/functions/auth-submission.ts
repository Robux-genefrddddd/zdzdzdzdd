import { Handler } from "@netlify/functions";

export const handler: Handler = async (event) => {
  if (event.httpMethod === "GET") {
    return handleGet(event);
  } else if (event.httpMethod === "POST") {
    return handlePost(event);
  }

  return { statusCode: 405, body: "Method Not Allowed" };
};

function handleGet(event: any) {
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
      // Note: Query your database for submissions
      return {
        statusCode: 200,
        body: JSON.stringify({
          success: true,
          submission: null,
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
}

function handlePost(event: any) {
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
    const body = JSON.parse(event.body || "{}");
    const { answers } = body;

    if (!answers || Object.keys(answers).length === 0) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          success: false,
          message: "Données de formulaire manquantes.",
        }),
      };
    }

    try {
      const username = Buffer.from(token, "base64").toString("utf-8");

      const newSubmission = {
        username,
        answers,
        submittedAt: new Date().toISOString(),
        status: "En attente",
      };

      // Note: Save to your database

      return {
        statusCode: 200,
        body: JSON.stringify({
          success: true,
          message: "Demande enregistrée avec succès !",
          submission: newSubmission,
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
        message: "Erreur serveur lors de la soumission.",
      }),
    };
  }
}
