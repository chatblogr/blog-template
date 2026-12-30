import { blogPath, blogUrl } from "@/lib/blog-path";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { PostPage } from "@/components/PostPage";
import { getBlog, getPost, getSettings } from "@/lib/utils";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const post = await getPost(id);
  if (!post) return {};
  const { customDomain } = await getSettings();
  const { title, description, author, coverImage } = post;
  const base = blogUrl(customDomain);
  const url = base ? base + "/" + id + "/" : undefined;
  const cover = coverImage?.startsWith("/")
    ? (base && /^https?:/.test(base) ? new URL(base).origin : "") + blogPath(coverImage)
    : coverImage;
  return {
    title, description,
    authors: author ? [{ name: author }] : undefined,
    alternates: { canonical: url },
    openGraph: {
      title, description, url, type: "article",
      publishedTime: new Date(post.createdTime!).toISOString(),
      modifiedTime: new Date(post.updatedTime!).toISOString(),
      images: cover || (base || "") + "/images/facebook.png",
    },
    twitter: {
      card: cover ? "summary_large_image" : "summary",
      title, description,
      images: cover || (base || "") + "/images/twitter.png",
    },
  };
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  const post = await getPost(id);
  if (!post) {
    const target = (await getBlog()).posts.find(p => p.redirects?.includes(id));
    if (target) redirect("/" + target.slug);
    notFound();
  }
  const settings = await getSettings();
  return <PostPage {...post} blogName={settings.blogName} blogDescription={settings.description}
    backHref={post.archived ? "/archived" : "/"} />;
}
