import { cache } from "react";
import { listPosts, readPost } from "./posts";

type Settings = {
  blogName: string;
  description?: string;
  customDomain?: string;
  analyticsId?: string;
  adsenseId?: string;
};

export const getSettings = cache(async (): Promise<Settings> => {
  const fallback = { blogName: process.env.BLOG_NAME || "Blog" };
  const token = process.env.CHATBLOGR_PAT;
  if (!token) return fallback;
  const origin = process.env.BYPASS_API_BASE_URL || "https://chatblogr.com";
  try {
    const res = await fetch(origin + "/api/bypass/blog?settings=1", {
      headers: { Authorization: "Bearer " + token },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) throw new Error("Settings returned " + res.status);
    const { blogName, description, customDomain, analyticsId, adsenseId } = await res.json();
    return { blogName: blogName || fallback.blogName, description, customDomain, analyticsId, adsenseId };
  } catch (error) {
    console.warn("Using local blog settings", error);
    return fallback;
  }
});

export const getBlog = cache(async () => {
  const [settings, posts] = await Promise.all([getSettings(), listPosts()]);
  return { ...settings, posts };
});

export const getPost = cache(async (id: string) => {
  const post = await readPost(id);
  if (!post) return null;
  return { ...post.summary, createdAt: post.summary.createdTime, content: post.content };
});
