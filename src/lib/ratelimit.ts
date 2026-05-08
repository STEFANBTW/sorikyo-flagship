export interface RateLimitResult {
  success: boolean;
  limit: number;
  remaining: number;
  reset: number;
}

const rateLimitStore = new Map<string, { count: number; resetTime: number }>();

/**
 * Basic in-memory rate limiter.
 * Note: In a serverless environment (like Vercel), this state resets on cold starts.
 * For production with high traffic, replace with Redis (e.g. Upstash).
 * 
 * @param ip Client IP address
 * @param limit Max requests allowed in the window
 * @param windowMs Time window in milliseconds
 * @returns RateLimitResult
 */
export function checkRateLimit(ip: string, limit: number, windowMs: number): RateLimitResult {
  const now = Date.now();
  let record = rateLimitStore.get(ip);

  // If no record or the window has expired, reset it
  if (!record || record.resetTime < now) {
    record = {
      count: 0,
      resetTime: now + windowMs,
    };
  }

  record.count += 1;
  rateLimitStore.set(ip, record);

  const success = record.count <= limit;
  const remaining = Math.max(0, limit - record.count);

  return {
    success,
    limit,
    remaining,
    reset: record.resetTime,
  };
}
