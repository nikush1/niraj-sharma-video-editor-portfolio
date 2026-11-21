// Small in-memory rate limiter for the contact form.
// It stops one visitor (or bot) from sending many enquiries in a row. On Vercel each
// server instance keeps its own memory, so for stronger protection also add a
// rate-limit rule in Vercel Firewall for POST /api/contact.
const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS = 5;
const hits = new Map();

export function clientKey(request) {
  const forwarded = request.headers.get('x-forwarded-for');
  return forwarded?.split(',')[0].trim() || request.headers.get('x-real-ip') || '';
}

// Returns true when this key has gone over the limit.
export function isRateLimited(key, now = Date.now()) {
  if (!key) return false;
  const recent = (hits.get(key) || []).filter(time => now - time < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    for (const [k, times] of hits) if (!times.some(time => now - time < WINDOW_MS)) hits.delete(k);
  }
  return recent.length > MAX_REQUESTS;
}
