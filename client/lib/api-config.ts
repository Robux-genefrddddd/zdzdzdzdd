// Map old Express routes to Netlify Functions
const API_ROUTES: Record<string, string> = {
  "/api/ping": "/.netlify/functions/ping",
  "/api/auth/discord/login": "/.netlify/functions/discord-login",
  "/api/auth/discord/callback": "/.netlify/functions/discord-callback",
  "/api/auth/register": "/.netlify/functions/auth-register",
  "/api/auth/login": "/.netlify/functions/auth-login",
  "/api/auth/me": "/.netlify/functions/auth-me",
  "/api/auth/submission": "/.netlify/functions/auth-submission-get",
};

export function getAPIPath(path: string): string {
  // Check if we have a mapping for this path
  if (path in API_ROUTES) {
    return API_ROUTES[path];
  }

  // Handle POST submission as a special case
  if (path === "/api/auth/submission") {
    return "/.netlify/functions/auth-submission-post";
  }

  // Default fallback for other routes
  return path;
}

export async function fetchAPI(
  path: string,
  options: RequestInit = {}
): Promise<Response> {
  const apiPath = getAPIPath(path);
  return fetch(apiPath, options);
}
