const BACKEND_ORIGIN = (process.env.OPENWA_BACKEND_URL || 'http://187.127.147.96:2785').replace(/\/+$/, '');
const UPSTASH_URL = process.env.UPSTASH_REDIS_REST_URL?.replace(/\/+$/, '');
const UPSTASH_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN;
const REDIS_KEY = 'openmessage:site_config';

function sanitizeText(value, maxLen = 200) {
  return typeof value === 'string' ? value.trim().slice(0, maxLen) : '';
}

function sanitizeUrl(value) {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.toString() : '';
  } catch {
    return '';
  }
}

function sanitizeConfig(raw) {
  const input = raw && typeof raw === 'object' ? raw : {};
  const socials = input.socials && typeof input.socials === 'object' ? input.socials : {};
  return {
    brandName: sanitizeText(input.brandName, 60) || 'OpenMessage',
    tagline: sanitizeText(input.tagline, 180),
    description: sanitizeText(input.description, 600),
    supportEmail: sanitizeText(input.supportEmail, 120),
    supportPhone: sanitizeText(input.supportPhone, 40),
    location: sanitizeText(input.location, 160),
    socials: {
      instagram: sanitizeUrl(socials.instagram),
      facebook: sanitizeUrl(socials.facebook),
      twitter: sanitizeUrl(socials.twitter),
      youtube: sanitizeUrl(socials.youtube),
      linkedin: sanitizeUrl(socials.linkedin),
      github: sanitizeUrl(socials.github),
      whatsapp: sanitizeUrl(socials.whatsapp),
      website: sanitizeUrl(socials.website),
    },
  };
}

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    },
  });
}

async function verifyAdminSession(request) {
  const headers = new Headers();
  const cookie = request.headers.get('cookie');
  const apiKey = request.headers.get('x-api-key');
  const requestedWith = request.headers.get('x-requested-with');
  if (cookie) headers.set('cookie', cookie);
  if (apiKey) headers.set('x-api-key', apiKey);
  if (requestedWith) headers.set('x-requested-with', requestedWith);

  const authRes = await fetch(`${BACKEND_ORIGIN}/api/auth/session`, {
    method: 'GET',
    headers,
    signal: AbortSignal.timeout(10000),
  });
  if (!authRes.ok) return { ok: false, status: 401, message: 'Admin sign-in required' };
  const data = await authRes.json().catch(() => null);
  if (!data || data.valid !== true || data.role !== 'admin') {
    return { ok: false, status: 403, message: 'Only admin accounts can update site settings' };
  }
  return { ok: true };
}

export default {
  async fetch(request) {
    const method = request.method.toUpperCase();
    const hasStore = Boolean(UPSTASH_URL && UPSTASH_TOKEN);

    if (method === 'GET') {
      if (!hasStore) {
        return jsonResponse({ configured: false, config: null });
      }
      try {
        const res = await fetch(`${UPSTASH_URL}/get/${encodeURIComponent(REDIS_KEY)}`, {
          headers: { Authorization: `Bearer ${UPSTASH_TOKEN}` },
          signal: AbortSignal.timeout(8000),
        });
        if (!res.ok) return jsonResponse({ configured: true, config: null });
        const body = await res.json().catch(() => null);
        const parsed = body && typeof body.result === 'string' ? JSON.parse(body.result) : null;
        return jsonResponse({ configured: true, config: parsed ? sanitizeConfig(parsed) : null });
      } catch {
        return jsonResponse({ configured: true, config: null });
      }
    }

    if (method === 'PUT') {
      try {
        const auth = await verifyAdminSession(request);
        if (!auth.ok) return jsonResponse({ error: auth.message }, auth.status);

        const body = await request.json().catch(() => null);
        if (!body || typeof body !== 'object') {
          return jsonResponse({ error: 'Invalid JSON payload' }, 400);
        }
        const config = sanitizeConfig(body);

        if (!hasStore) {
          return jsonResponse({
            globalSaved: false,
            config,
            message:
              'Saved locally in this browser. Connect UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN in Vercel to publish edits globally for every visitor.',
          });
        }

        const saveRes = await fetch(`${UPSTASH_URL}/set/${encodeURIComponent(REDIS_KEY)}`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${UPSTASH_TOKEN}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(JSON.stringify(config)),
          signal: AbortSignal.timeout(8000),
        });
        if (!saveRes.ok) {
          return jsonResponse({ error: 'Failed to save site configuration to Redis store' }, 502);
        }
        return jsonResponse({ globalSaved: true, config });
      } catch (err) {
        return jsonResponse({ error: err instanceof Error ? err.message : 'Failed to save configuration' }, 502);
      }
    }

    return jsonResponse({ error: 'Method not allowed' }, 405);
  },
};
