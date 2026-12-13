const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
  });

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "GET" && url.pathname === "/health") {
      return json({
        ok: true,
        service: "EAM-WIFI New API",
        status: "running",
        timestamp: new Date().toISOString(),
      });
    }

    if (request.method === "GET" && url.pathname === "/health/supabase") {
      if (!env.SUPABASE_URL || !env.SUPABASE_SERVICE_ROLE_KEY) {
        return json({
          ok: false,
          service: "supabase",
          status: "not_configured",
          message: "Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY as Worker secrets.",
        }, 503);
      }

      const base = env.SUPABASE_URL.replace(/\/$/, "");
      try {
        const response = await fetch(
          base + "/rest/v1/voucher_packages?select=code&limit=1",
          {
            headers: {
              apikey: env.SUPABASE_SERVICE_ROLE_KEY,
              authorization: "Bearer " + env.SUPABASE_SERVICE_ROLE_KEY,
            },
          },
        );

        if (!response.ok) {
          return json({
            ok: false,
            service: "supabase",
            status: "connection_error",
            upstream_status: response.status,
          }, 502);
        }

        return json({
          ok: true,
          service: "supabase",
          status: "connected",
          checked_at: new Date().toISOString(),
        });
      } catch {
        return json({
          ok: false,
          service: "supabase",
          status: "connection_error",
          message: "Could not reach Supabase.",
        }, 502);
      }
    }

    return json({
      ok: false,
      error: "not_found",
      available: ["/health", "/health/supabase"],
    }, 404);
  },
};
