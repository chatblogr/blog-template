const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").trim().replace(/\/+$/, "");

// Next handles Link and redirect. Apply the prefix to raw URLs only.
export function blogPath(url: string) {
  if (!basePath || !url.startsWith("/") || url.startsWith("//")) return url;
  const path = url.split(/[?#]/, 1)[0];
  return path === basePath || path.startsWith(basePath + "/") ? url : basePath + url;
}

export function blogUrl(domain?: string) {
  const origin = process.env.BLOG_ORIGIN || domain ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL : "");
  const root = origin.replace(/\/+$/, "");
  return (root.endsWith(basePath) ? root : root + basePath) || undefined;
}
