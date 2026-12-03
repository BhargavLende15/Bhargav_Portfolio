export function getSiteUrl(): URL {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();

  if (!raw) {
    return new URL("http://localhost:3000");
  }

  try {
    return new URL(raw);
  } catch {
    return new URL("http://localhost:3000");
  }
}
