// Shared helpers for sending events to Meta's Conversions API from the
// Vercel functions in api/. Kept outside api/ so Vercel doesn't turn it into
// an endpoint of its own.
//
// Vercel env: META_CAPI_TOKEN (Secret). Optional META_TEST_EVENT_CODE routes
// events to Events Manager → Test events while checking the setup.

const PIXEL_ID = process.env.VITE_META_PIXEL_ID || "1278679466701518";
const GRAPH_URL = `https://graph.facebook.com/v26.0/${PIXEL_ID}/events`;

// Meta's cookie formats ("fb.1.<time>.<random>" and "fb.1.<time>.<fbclid>",
// which can carry more after it), and the store's external ID
// (src/lib/pixel.js). Loose on purpose — any real value passes — but never a
// character that could break a cookie header.
const FBP = /^fb\.\d\.\d{10,13}\.[^\s;,]{1,100}$/;
const FBC = /^fb\.\d\.\d{10,13}\.[^\s;,]{1,1000}$/;
const EID = /^[a-f0-9]{64}$/;
const EID_COOKIE = "fanaar_eid";

export function cookie(req, name) {
  const m = String(req.headers.cookie || "").match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`));
  if (!m) return undefined;
  try {
    return decodeURIComponent(m[1]);
  } catch {
    return undefined;
  }
}

// The ad click in the page's own address (?fbclid=), for an event that
// arrives without the _fbc cookie — e.g. when the browser couldn't keep it.
function clickFromUrl(pageUrl) {
  try {
    const fbclid = new URL(pageUrl).searchParams.get("fbclid");
    return fbclid && /^[\w-]{1,500}$/.test(fbclid) ? `fb.1.${Date.now()}.${fbclid}` : undefined;
  } catch {
    return undefined;
  }
}

// What every website event carries: the shopper's IP and browser, Meta's
// first-party cookies (set by the pixel, or by src/lib/pixel.js when the
// pixel is blocked) and the browser's external ID. `url` is the page the
// event happened on; `eid` the external ID the browser sent.
export function browserUserData(req, { url, eid } = {}) {
  const xff = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim();
  const fbp = cookie(req, "_fbp");
  const fbc = cookie(req, "_fbc");
  const id = EID.test(String(eid || "")) ? String(eid) : cookie(req, EID_COOKIE);
  const data = {
    client_ip_address: req.headers["x-real-ip"] || xff || undefined,
    client_user_agent: req.headers["user-agent"] || undefined,
    fbp: FBP.test(fbp || "") ? fbp : undefined,
    fbc: FBC.test(fbc || "") ? fbc : clickFromUrl(url),
    external_id: EID.test(id || "") ? [id] : undefined,
  };
  Object.keys(data).forEach((k) => data[k] === undefined && delete data[k]);
  return data;
}

// Re-save Meta's cookies and the external ID from our own server. Safari cuts
// cookies that page scripts set to 7 days (24 hours after an ad click), but
// keeps ones a site's own server sets — so a shopper who clicked an ad and
// comes back days later still carries the click and the same ID.
export function keepCookies(req, res, { fbp, fbc, external_id } = {}) {
  const host = String(req.headers.host || "").split(":")[0];
  const domain = /(^|\.)shopfanaar\.com$/.test(host) ? "; Domain=.shopfanaar.com" : "";
  const out = [];
  const set = (name, value, maxAge) => out.push(`${name}=${value}; Max-Age=${maxAge}; Path=/; SameSite=Lax; Secure${domain}`);
  if (FBP.test(fbp || "")) set("_fbp", fbp, 7776000); // 90 days, as Meta sets them
  if (FBC.test(fbc || "")) set("_fbc", fbc, 7776000);
  const id = external_id?.[0];
  if (EID.test(id || "")) set(EID_COOKIE, id, 15552000); // 180 days
  if (out.length) res.setHeader("Set-Cookie", out);
}

// The page the event happened on — only ever one of our own pages.
export function sourceUrl(req, given) {
  try {
    const u = new URL(given);
    if (u.protocol === "https:" && /(^|\.)shopfanaar\.com$/.test(u.hostname)) return u.href;
  } catch {
    /* fall through */
  }
  return req.headers.referer || "https://www.shopfanaar.com/";
}

export function parseBody(req) {
  const body = req.body || {};
  if (typeof body !== "string") return body;
  try {
    return JSON.parse(body);
  } catch {
    return {};
  }
}

// Resolves { ok, events_received } or { ok: false, message, trace }.
export async function sendToMeta(event) {
  try {
    const res = await fetch(GRAPH_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        data: [event],
        access_token: process.env.META_CAPI_TOKEN,
        ...(process.env.META_TEST_EVENT_CODE ? { test_event_code: process.env.META_TEST_EVENT_CODE } : {}),
      }),
    });
    const result = await res.json().catch(() => ({}));
    if (res.ok) return { ok: true, events_received: result.events_received ?? 0 };
    const message = result.error?.error_user_msg || result.error?.message || "Meta rejected the event";
    return { ok: false, message, trace: result.error?.fbtrace_id || "" };
  } catch (err) {
    return { ok: false, message: err.message };
  }
}
