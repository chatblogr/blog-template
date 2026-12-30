import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { parse } from "yaml";
import type { BlogPost } from "@/types";

const directory = path.join(process.cwd(), "public", "posts");
const validSlug = /^[a-zA-Z0-9_-]+$/;

export function parsePost(slug: string, source: string) {
  const header = /^---\r?\n([\s\S]*?)^---(?:\r?\n|$)/m.exec(source);
  if (!header || header.index !== 0) throw new Error("Missing frontmatter");
  const data = parse(header[1], { maxAliasCount: 0 });
  const createdTime = Date.parse(data?.createdTime);
  const updatedTime = Date.parse(data?.updatedTime ?? data?.createdTime);
  if (data?.slug !== slug || typeof data.title !== "string" || !data.title.trim()
      || !Number.isFinite(createdTime) || !Number.isFinite(updatedTime)) {
    throw new Error("Check slug, title and timestamps");
  }
  const cover = typeof data.coverImage === "string" ? data.coverImage.trim() : "";
  const summary: BlogPost = {
    slug,
    chatId: typeof data.chatId === "string" ? data.chatId : slug,
    title: data.title,
    description: typeof data.description === "string" ? data.description : "",
    author: typeof data.author === "string" ? data.author : "",
    coverImage: /^(?:\/(?!\/)|https?:\/\/)/i.test(cover) ? cover : "",
    archived: data.archived === true || (data.archived === undefined && data.type === "ar"),
    type: data.type === "kb" ? "kb" : "ex",
    redirects: Array.isArray(data.redirects)
      ? data.redirects.filter((id: unknown) => typeof id === "string" && validSlug.test(id)) : [],
    createdTime,
    updatedTime,
  };
  return { summary, content: source.slice(header[0].length) };
}

export async function readPost(slug: string) {
  if (!validSlug.test(slug)) return null;
  try {
    return parsePost(slug, await readFile(path.join(directory, slug + ".md"), "utf8"));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") {
      console.error("Cannot read post", slug, error);
    }
    return null;
  }
}

async function summaries() {
  const entries = await readdir(directory, { withFileTypes: true }).catch(error => {
    if (error.code === "ENOENT") return [];
    throw error;
  });
  const posts: BlogPost[] = [];
  for (const file of entries) {
    if (!file.isFile() || !file.name.endsWith(".md")) continue;
    const post = await readPost(file.name.slice(0, -3));
    if (post) posts.push(post.summary);
  }
  return posts.sort((a, b) => (b.createdTime ?? 0) - (a.createdTime ?? 0));
}

// Deployed files are immutable for the lifetime of the server instance.
let snapshot: Promise<BlogPost[]> | undefined;
export function listPosts() {
  if (process.env.NODE_ENV !== "production") return summaries();
  return snapshot ??= summaries().catch(error => {
    snapshot = undefined;
    throw error;
  });
}
