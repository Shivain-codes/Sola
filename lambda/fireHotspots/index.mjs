// Sola — fireHotspots Lambda (Function URL / API Gateway). Node 20 runtime.
//
// Keeps the NASA FIRMS MAP_KEY on the server. Anything prefixed VITE_ is
// inlined into the public JavaScript bundle, so a key set that way is readable
// by every visitor. The browser calls this instead and gets the same CSV that
// FIRMS returns, so web/src/lib/haze.ts parses it unchanged.
//
//   GET ?lat=1.35&lon=103.82   ->  text/csv  (VIIRS SNPP NRT, last 24h)
//
// Env: FIRMS_MAP_KEY (required), ALLOWED_ORIGIN (optional, default "*").

const FIRMS_URL = "https://firms.modaps.eosdis.nasa.gov/api/area/csv";
/** Same 10° x 10° search box the browser used to build. */
const BOX_HALF_DEG = 5;
const TIMEOUT_MS = 10_000;
const ORIGIN = process.env.ALLOWED_ORIGIN || "*";

const BASE = {
  "Access-Control-Allow-Origin": ORIGIN,
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Max-Age": "86400",
};

export const handler = async (event) => {
  const method =
    event?.requestContext?.http?.method ?? event?.httpMethod ?? "GET";
  if (method === "OPTIONS") return { statusCode: 200, headers: BASE, body: "" };
  if (method !== "GET") return json(405, { error: "Method not allowed" });

  const key = process.env.FIRMS_MAP_KEY;
  if (!key) return json(503, { error: "Fire data is not configured." });

  const qs = event?.queryStringParameters ?? {};
  const lat = num(qs.lat);
  const lon = num(qs.lon);
  if (lat == null || lon == null || Math.abs(lat) > 90 || Math.abs(lon) > 180) {
    return json(400, { error: "Invalid coordinates." });
  }

  // FIRMS rejects boxes past the poles/antimeridian; clamp instead of failing.
  const w = Math.max(-180, lon - BOX_HALF_DEG);
  const s = Math.max(-90, lat - BOX_HALF_DEG);
  const e = Math.min(180, lon + BOX_HALF_DEG);
  const n = Math.min(90, lat + BOX_HALF_DEG);
  const url =
    `${FIRMS_URL}/${encodeURIComponent(key)}/VIIRS_SNPP_NRT/` +
    `${w},${s},${e},${n}/1`;

  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, { signal: ctl.signal });
    if (!res.ok) {
      // Log the status only: the URL contains the key.
      console.error("FIRMS responded", res.status);
      return json(502, { error: "Fire data provider error." });
    }
    return {
      statusCode: 200,
      headers: {
        ...BASE,
        "Content-Type": "text/csv; charset=utf-8",
        // Fires move slowly; 10 min of caching also protects the FIRMS quota.
        "Cache-Control": "public, max-age=600",
      },
      body: await res.text(),
    };
  } catch (err) {
    console.error("FIRMS fetch failed:", err?.name ?? "error");
    return json(502, { error: "Fire data provider unreachable." });
  } finally {
    clearTimeout(timer);
  }
};

function num(v) {
  if (typeof v !== "string" || v.trim() === "") return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

function json(statusCode, body) {
  return {
    statusCode,
    headers: { ...BASE, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  };
}
