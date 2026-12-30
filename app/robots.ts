import { blogUrl } from "@/lib/blog-path";
import { MetadataRoute } from 'next';
import { getSettings } from '@/lib/utils';

export const dynamic = "force-dynamic";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const blog = await getSettings();
  const baseUrl = blogUrl(blog.customDomain);

  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: baseUrl ? `${baseUrl}/sitemap.xml` : undefined,
  };
}