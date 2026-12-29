"use client";

import { Layout } from "@/components/Layout";
import { useParams } from "next/navigation";
import { PostContent } from "@/components/PostContent";
import { CommentsSection } from "@/components/CommentsSection";

export function PostPage({
  blogName,
  blogDescription,
  content,
  description,
  author,
  coverImage,
  title,
  createdAt,
  backHref = "/",
}: {
  blogName: string;
  blogDescription?: string;
  content: string;
  description?: string;
  author?: string;
  coverImage?: string;
  title: string;
  createdAt?: number | string | { _seconds: number; _nanoseconds: number };
  backHref?: string;
}) {
  const params = useParams();
  const postId = params?.id as string;

  return (
    <Layout blogName={blogName} description={blogDescription} backHref={backHref}>
      <div className="mx-auto w-full max-w-3xl">
        <PostContent author={author} coverImage={coverImage} content={content} title={title} description={description} createdAt={createdAt} />
        {postId && <CommentsSection postId={postId} />}
      </div>
    </Layout>
  );
}
