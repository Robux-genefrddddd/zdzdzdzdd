import { Handler } from "@netlify/functions";

interface AdminUser {
  id: string;
  discordId: string;
  username: string;
  role: "owner" | "admin";
  addedAt: string;
}

interface Gift {
  id: string;
  name: string;
  description: string;
  category: string;
}

interface Config {
  gifts: Gift[];
  admins: AdminUser[];
}

let config: Config = {
  gifts: [
    {
      id: "gift-1",
      name: "Robux",
      description: "Monnaie virtuelle Roblox",
      category: "Jeux",
    },
    {
      id: "gift-2",
      name: "Nitro Discord",
      description: "Abonnement Discord premium",
      category: "Streaming",
    },
    {
      id: "gift-3",
      name: "Carte cadeau",
      description: "Carte cadeau multi-usage",
      category: "General",
    },
  ],
  admins: [
    {
      id: "1464371903941578863",
      discordId: "1464371903941578863",
      username: "Owner",
      role: "owner",
      addedAt: new Date().toISOString(),
    },
  ],
};

export const handler: Handler = async (event) => {
  // Handle CORS options preflight
  if (event.httpMethod === "OPTIONS") {
    return {
      statusCode: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "Content-Type, Authorization",
        "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
      },
      body: "",
    };
  }

  const authHeader = event.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return {
      statusCode: 401,
      headers: { 
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
      body: JSON.stringify({ error: "Unauthorized" }),
    };
  }

  const token = authHeader.split(" ")[1];
  let decoded = "";
  try {
    decoded = Buffer.from(token, "base64").toString("utf-8").trim();
  } catch (e) {
    return {
      statusCode: 401,
      headers: { 
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
      body: JSON.stringify({ error: "Invalid token" }),
    };
  }

  const trimmedId = decoded.toLowerCase();
  const admin = config.admins.find(
    (a) => a.discordId.toLowerCase() === trimmedId || a.username.toLowerCase() === trimmedId
  );

  if (!admin) {
    console.error(`Admin check failed for: "${decoded}"`);
    return {
      statusCode: 403,
      headers: { 
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
      body: JSON.stringify({ error: "Not an admin" }),
    };
  }

  const fullPath = event.path || "";
  const path = fullPath.replace(/^\/api\/admin/, "").replace(/^\/\.netlify\/functions\/admin/, "");

  try {
    // 1. GET /api/admin/config
    if (path === "/config" && event.httpMethod === "GET") {
      return {
        statusCode: 200,
        headers: { 
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
        },
        body: JSON.stringify(config),
      };
    }

    // 2. POST /api/admin/gift
    if (path === "/gift" && event.httpMethod === "POST") {
      const body = JSON.parse(event.body || "{}");
      const { name, description, category } = body;
      const newGift: Gift = {
        id: `gift-${Date.now()}`,
        name: name || "",
        description: description || "",
        category: category || "",
      };
      config.gifts.push(newGift);
      return {
        statusCode: 200,
        headers: { 
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
        },
        body: JSON.stringify({ success: true, gift: newGift }),
      };
    }

    // 3. PUT /api/admin/gift/:id
    if (path.startsWith("/gift/") && event.httpMethod === "PUT") {
      const giftId = path.split("/")[2];
      const body = JSON.parse(event.body || "{}");
      const { name, description, category } = body;
      const index = config.gifts.findIndex((g) => g.id === giftId);
      if (index === -1) {
        return {
          statusCode: 404,
          headers: { 
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*",
          },
          body: JSON.stringify({ error: "Gift not found" }),
        };
      }
      config.gifts[index] = {
        ...config.gifts[index],
        name: name || config.gifts[index].name,
        description: description || config.gifts[index].description,
        category: category || config.gifts[index].category,
      };
      return {
        statusCode: 200,
        headers: { 
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
        },
        body: JSON.stringify({ success: true, gift: config.gifts[index] }),
      };
    }

    // 4. DELETE /api/admin/gift/:id
    if (path.startsWith("/gift/") && event.httpMethod === "DELETE") {
      const giftId = path.split("/")[2];
      config.gifts = config.gifts.filter((g) => g.id !== giftId);
      return {
        statusCode: 200,
        headers: { 
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
        },
        body: JSON.stringify({ success: true }),
      };
    }

    // 5. POST /api/admin/admin
    if (path === "/admin" && event.httpMethod === "POST") {
      if (admin.role !== "owner") {
        return {
          statusCode: 403,
          headers: { 
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*",
          },
          body: JSON.stringify({ error: "Only owner can add admins" }),
        };
      }
      const body = JSON.parse(event.body || "{}");
      const { discordId: newAdminId, username: newAdminUser } = body;
      if (!newAdminId || !newAdminUser) {
        return {
          statusCode: 400,
          headers: { 
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*",
          },
          body: JSON.stringify({ error: "Missing admin details" }),
        };
      }
      if (config.admins.some((a) => a.discordId === newAdminId)) {
        return {
          statusCode: 400,
          headers: { 
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*",
          },
          body: JSON.stringify({ error: "Admin already exists" }),
        };
      }
      const newAdmin: AdminUser = {
        id: newAdminId,
        discordId: newAdminId,
        username: newAdminUser,
        role: "admin",
        addedAt: new Date().toISOString(),
      };
      config.admins.push(newAdmin);
      return {
        statusCode: 200,
        headers: { 
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
        },
        body: JSON.stringify({ success: true, admin: newAdmin }),
      };
    }

    return {
      statusCode: 404,
      headers: { 
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
      body: JSON.stringify({ error: "Route not found" }),
    };
  } catch (error) {
    console.error("Admin function error:", error);
    return {
      statusCode: 500,
      headers: { 
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
      body: JSON.stringify({ error: "Internal server error" }),
    };
  }
};
