export function Reviews() {
  const raw = process.env.NEXT_PUBLIC_GOOGLE_REVIEWS_URL;
  let url: string | undefined;
  try {
    const parsed = new URL(raw || "");
    if (
      parsed.protocol === "https:" &&
      [
        "google.com",
        "www.google.com",
        "maps.google.com",
        "g.page",
        "maps.app.goo.gl",
      ].includes(parsed.hostname)
    )
      url = parsed.href;
  } catch {}
  if (!url) return null;
  return (
    <a className="text-link" href={url} target="_blank" rel="noopener noreferrer">
      Read our Google reviews
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
