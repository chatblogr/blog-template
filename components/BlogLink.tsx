import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { blogPath } from "@/lib/blog-path";

type BlogLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href"> & { href: string };

export function BlogLink({ href, ...props }: BlogLinkProps) {
  // Client navigation to a proxied base path can return a 404 for the root page.
  if (href === "/" && blogPath("/") !== "/") {
    return <a href={blogPath("/")} {...props} />;
  }
  return <Link href={href} {...props} />;
}
