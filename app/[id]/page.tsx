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
  const url = customDomain ? customDomain + "/" + id : undefined;
  const image = (fallback: string) => {
    if (coverImage?.startsWith("/")) return (customDomain || "") + coverImage;
    return coverImage || (customDomain || "") + fallback;
  };
  return {
    title, description,
    authors: author ? [{ name: author }] : undefined,
    alternates: { canonical: url },
    openGraph: {
      title, description, url, type: "article",
      publishedTime: new Date(post.createdTime!).toISOString(),
      modifiedTime: new Date(post.updatedTime!).toISOString(),
      images: image("/images/facebook.png"),
    },
    twitter: { card: "summary", title, description, images: image("/images/twitter.png") },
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
    backHref={post.type === "ar" ? "/archived" : "/"} />;
}
