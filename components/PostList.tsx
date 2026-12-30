import { blogPath } from "@/lib/blog-path";
import Image from "next/image";
import { FileText } from "lucide-react";
import Link from "next/link";
import { BlogPost } from "@/types";

function toDate(value?: number) {
  if (!value) return null;
  const ms = value < 1e12 ? value * 1000 : value;
  const date = new Date(ms);
  return Number.isNaN(date.getTime()) ? null : date;
}

function formatDate(value?: number) {
  const date = toDate(value);
  if (!date) return null;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

function excerpt(description?: string) {
  if (!description) return "";
  return description
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/!\[[^\]]*]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)]\([^)]*\)/g, "$1")
    .replace(/[`*_>#~]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function PostList({ posts }: { posts: BlogPost[] }) {
  return (
    <ol>
      {posts.map((post) => {
        const date = toDate(post.createdTime);
        const summary = excerpt(post.description);
        return (
          <li key={post.slug} className="border-b border-[#e6dfd2]">
            <Link href={`/${post.slug}`} className="group flex items-start gap-4 py-6 sm:gap-6 sm:py-8">
              <div
                aria-hidden="true"
                className="relative mt-1 flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#efe6d8] text-stone-400 sm:h-32 sm:w-44"
              >
                {post.coverImage ? (
                  <Image src={blogPath(post.coverImage)} alt="" fill unoptimized className="object-cover" />
                ) : (
                  <FileText className="size-7 sm:size-10" strokeWidth={1.25} />
                )}
              </div>
              <div className="min-w-0 flex-1 [overflow-wrap:anywhere]">
                {date && (
                  <time
                    dateTime={date.toISOString()}
                    className="text-sm font-medium uppercase tracking-[0.16em] text-stone-400"
                  >
                    {formatDate(post.createdTime)}
                  </time>
                )}
                <h2 className="mt-2 text-xl font-semibold tracking-tight text-stone-950 transition-colors group-hover:text-indigo-700 sm:text-3xl">
                  {post.title}
                </h2>
                {summary && (
                  <p className="mt-3 line-clamp-2 max-w-2xl text-base sm:text-lg leading-relaxed text-stone-600">
                    {summary}
                  </p>
                )}
              </div>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

export function PostIndex({
  title,
  posts,
}: {
  title: string;
  posts: BlogPost[];
}) {
  return (
    <div className="mx-auto w-full max-w-3xl px-6 pb-12">
      <h1 className={title === "Recents" ? "sr-only" : "pt-8 text-3xl font-semibold tracking-tight text-stone-950 sm:text-4xl"}>
        {title}
      </h1>
      {posts.length === 0 ? (
        <p className="pt-8 text-lg text-stone-500">No posts yet.</p>
      ) : (
        <PostList posts={posts} />
      )}
    </div>
  );
}
