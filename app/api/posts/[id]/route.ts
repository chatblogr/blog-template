import { getPost, getSettings } from "@/lib/utils";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const post = await getPost((await params).id);
  if (!post) return Response.json({ error: "Post not found" }, { status: 404 });
  const { blogName, customDomain } = await getSettings();
  return Response.json({ ...post, blogName, customDomain });
}
