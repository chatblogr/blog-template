import { Layout } from "@/components/Layout";
import { PostIndex } from "@/components/PostList";
import { BlogPost } from "@/types";

export function SectionPage({
  blogName,
  title,
  posts,
  description,
}: {
  blogName: string;
  title: string;
  posts: BlogPost[];
  description?: string;
}) {
  return (
    <Layout blogName={blogName} description={description}>
      <PostIndex title={title} posts={posts} />
    </Layout>
  );
}
