const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

type Bucket = {
  timestamps: number[];
};

const buckets = new Map<string, Bucket>();
const fingerprints = new Map<string, number>();

function prune(map: Map<string, number>, now: number) {
  if (map.size < 500) {
    return;
  }

  for (const [key, seenAt] of map) {
    if (now - seenAt > WINDOW_MS) {
      map.delete(key);
    }
  }
}

export function rateLimit(key: string): { ok: true } | { ok: false; retryAfter: number } {
  const now = Date.now();
  const bucket = buckets.get(key) ?? { timestamps: [] };
  bucket.timestamps = bucket.timestamps.filter((timestamp) => now - timestamp < WINDOW_MS);

  if (bucket.timestamps.length >= MAX_REQUESTS) {
    buckets.set(key, bucket);
    const retryAfter = Math.max(
      1,
      Math.ceil((WINDOW_MS - (now - bucket.timestamps[0])) / 1000),
    );

    return { ok: false, retryAfter };
  }

  bucket.timestamps.push(now);
  buckets.set(key, bucket);
  return { ok: true };
}

export function isDuplicate(fingerprint: string): boolean {
  const now = Date.now();
  prune(fingerprints, now);
  const seenAt = fingerprints.get(fingerprint);

  if (seenAt && now - seenAt < WINDOW_MS) {
    return true;
  }

  fingerprints.set(fingerprint, now);
  return false;
}

export function clearDuplicate(fingerprint: string): void {
  fingerprints.delete(fingerprint);
}
