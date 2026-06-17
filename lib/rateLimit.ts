type RateBucket = {
  timestamps: number[];
};

const WINDOW_MS = 60_000;
const MAX_REQUESTS = 3;

const globalForRateLimit = globalThis as typeof globalThis & {
  __birthdayCapsuleRateLimit?: Map<string, RateBucket>;
};

const buckets =
  globalForRateLimit.__birthdayCapsuleRateLimit ||
  new Map<string, RateBucket>();

globalForRateLimit.__birthdayCapsuleRateLimit = buckets;

export function checkMessageRateLimit(ip: string) {
  const now = Date.now();
  const bucket = buckets.get(ip) || { timestamps: [] };
  bucket.timestamps = bucket.timestamps.filter((time) => now - time < WINDOW_MS);

  if (bucket.timestamps.length >= MAX_REQUESTS) {
    buckets.set(ip, bucket);
    return false;
  }

  bucket.timestamps.push(now);
  buckets.set(ip, bucket);
  return true;
}
