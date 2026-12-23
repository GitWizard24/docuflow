const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    // API: Live internet & backend health check
    if (path === "/health" && request.method === "GET") {
      return jsonResponse({
        ok: true,
        service: "DocuFlow Studio",
        version: "2.1.0",
        timestamp: new Date().toISOString(),
      });
    }

    // API: Error logger (saves to KV if DOCUFLOW_LOGS is bound)
    if (path === "/logs/error" && request.method === "POST") {
      try {
        const body = await request.json();
        const logId = `err:${Date.now()}:${Math.random().toString(36).slice(2, 7)}`;
        const entry = {
          id: logId,
          code: body.code || "DF-503",
          tag: body.tag || "API_UNAVAILABLE",
          tool: body.tool || "unknown",
          message: body.message || "",
          timestamp: body.timestamp || new Date().toISOString(),
        };
        if (env.DOCUFLOW_LOGS) {
          await env.DOCUFLOW_LOGS.put(logId, JSON.stringify(entry), {
            expirationTtl: 60 * 60 * 24 * 30,
          });
        }
        return jsonResponse({ ok: true, logged: true, code: entry.code }, 201);
      } catch {
        return jsonResponse({ ok: false, code: "DF-400", message: "Invalid log payload" }, 400);
      }
    }

    // API: Online conversion placeholder
    if (path === "/convert" && request.method === "POST") {
      return jsonResponse(
        {
          ok: false,
          code: "DF-204",
          tag: "SERVER_UNSUPPORTED",
          clientMessage: "This conversion requires a container backend (e.g., FastAPI + FFmpeg + LibreOffice).",
        },
        501
      );
    }

    // Static assets: serves /index.html at /, plus /app.js, /styles.css, /manifest.json, /sw.js
    const assetResponse = await env.ASSETS.fetch(request);
    if (assetResponse.status !== 404) {
      return assetResponse;
    }

    // Fallback to index.html for client-side routes (like /pdf-tools or /convert-image)
    const indexUrl = new URL("/index.html", url.origin);
    return env.ASSETS.fetch(new Request(indexUrl, request));
  },
};

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json", ...CORS_HEADERS },
  });
}