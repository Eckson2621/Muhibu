const corsHeaders = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET,POST,OPTIONS",
  "access-control-allow-headers": "authorization,content-type",
  "access-control-max-age": "86400",
};

const json = (data, status = 200, extraHeaders = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      ...corsHeaders,
      ...extraHeaders,
    },
  });

const fail = (message, status = 400) => json({ ok: false, error: message }, status);

const readJson = async (request, maxBytes = 8192) => {
  const raw = await request.text();
  if (raw.length > maxBytes) throw new Error("request_too_large");
  try {
    return JSON.parse(raw || "{}");
  } catch {
    throw new Error("invalid_json");
  }
};

const supabaseRequest = async (env, path, options = {}) => {
  const base = env.SUPABASE_URL.replace(/\/$/, "");
  return fetch(base + path, {
    ...options,
    headers: {
      apikey: env.SUPABASE_SERVICE_ROLE_KEY,
      authorization: "Bearer " + env.SUPABASE_SERVICE_ROLE_KEY,
      "content-type": "application/json",
      ...(options.headers || {}),
    },
  });
};

const authenticatedUser = async (request, env) => {
  const authorization = request.headers.get("authorization") || "";
  if (!authorization.startsWith("Bearer ")) return null;
  const token = authorization.slice(7).trim();
  if (!token) return null;

  const response = await fetch(env.SUPABASE_URL.replace(/\/$/, "") + "/auth/v1/user", {
    headers: {
      apikey: env.SUPABASE_SERVICE_ROLE_KEY,
      authorization: "Bearer " + token,
    },
  });
  if (!response.ok) return null;
  const user = await response.json();
  return user && user.id ? user : null;
};

const requireBackend = (env) =>
  Boolean(env.SUPABASE_URL && env.SUPABASE_SERVICE_ROLE_KEY);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    if (request.method === "GET" && url.pathname === "/health") {
      return json({
        ok: true,
        service: "EAM-WIFI New API",
        status: "running",
        timestamp: new Date().toISOString(),
      });
    }

    if (!requireBackend(env)) {
      return fail("backend_not_configured", 503);
    }

    if (request.method === "GET" && url.pathname === "/health/supabase") {
      try {
        const response = await supabaseRequest(
          env,
          "/rest/v1/voucher_packages?select=code&limit=1",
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
        return json({ ok: false, service: "supabase", status: "connection_error" }, 502);
      }
    }

    if (request.method === "GET" && url.pathname === "/api/packages") {
      try {
        const response = await supabaseRequest(
          env,
          "/rest/v1/voucher_packages?select=id,code,name,price_tzs,time_mode,included_seconds,validity_seconds&active=eq.true&order=sort_order.asc",
        );
        if (!response.ok) return fail("packages_unavailable", 502);
        return json({ ok: true, packages: await response.json() });
      } catch {
        return fail("packages_unavailable", 502);
      }
    }

    if (request.method === "POST" && url.pathname === "/api/businesses") {
      const user = await authenticatedUser(request, env);
      if (!user) return fail("authentication_required", 401);

      let body;
      try {
        body = await readJson(request);
      } catch (error) {
        return fail(error.message, error.message === "request_too_large" ? 413 : 400);
      }

      const name = typeof body.name === "string" ? body.name.trim() : "";
      const phone = typeof body.phone === "string" ? body.phone.trim() : null;
      const location = typeof body.location === "string" ? body.location.trim() : null;
      const businessType = body.business_type || "wifi";

      if (name.length < 2 || name.length > 120) return fail("invalid_business_name");
      if (phone && phone.length > 24) return fail("invalid_phone");
      if (location && location.length > 240) return fail("invalid_location");
      if (!["wifi", "hotspot", "other"].includes(businessType)) {
        return fail("invalid_business_type");
      }

      try {
        const response = await supabaseRequest(env, "/rest/v1/businesses?select=id,name,business_type,phone,location,status,created_at", {
          method: "POST",
          headers: { prefer: "return=representation" },
          body: JSON.stringify({
            name,
            business_type: businessType,
            phone,
            location,
            owner_user_id: user.id,
            status: "pending",
          }),
        });
        if (!response.ok) {
          return json({ ok: false, error: "business_registration_failed", upstream_status: response.status }, 502);
        }
        const rows = await response.json();
        if (!Array.isArray(rows) || !rows[0]) return fail("business_registration_failed", 502);
        return json({ ok: true, business: rows[0], message: "Business submitted for approval." }, 201);
      } catch {
        return fail("business_registration_failed", 502);
      }
    }

    if (request.method === "GET" && url.pathname === "/api/businesses") {
      const user = await authenticatedUser(request, env);
      if (!user) return fail("authentication_required", 401);
      try {
        const response = await supabaseRequest(
          env,
          "/rest/v1/businesses?select=id,name,business_type,phone,location,status,created_at&owner_user_id=eq." +
            encodeURIComponent(user.id) + "&order=created_at.desc",
        );
        if (!response.ok) return fail("business_list_unavailable", 502);
        return json({ ok: true, businesses: await response.json() });
      } catch {
        return fail("business_list_unavailable", 502);
      }
    }

    return json({
      ok: false,
      error: "not_found",
      available: ["/health", "/health/supabase", "/api/packages", "/api/businesses"],
    }, 404);
  },
};
