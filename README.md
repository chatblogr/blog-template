This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Hosting under /blog

Set these environment variables in the blog’s Vercel project before building
(or in .env.local for development):

```dotenv
NEXT_PUBLIC_BASE_PATH=/blog
BLOG_ORIGIN=https://site.com
```

The path is compiled into the app. Redeploy after changing it. Leave it unset
for root hosting. BLOG_ORIGIN is optional and overrides the configured domain
for canonical, social and sitemap URLs. Use the public origin without a path.

On the main site, proxy /blog/ and its descendants to the same paths on the
blog deployment, including /blog/_next/, /blog/api/ and images. Preserve the
prefix and query string. Send /blog to /blog/ to match trailing-slash routing.
For local testing open http://localhost:3000/blog/.

Markdown links and images starting with / are blog-relative. Use absolute URLs
to link outside the blog. The main site's robots.txt can advertise the sitemap
at https://site.com/blog/sitemap.xml.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Repository posts

The server reads `public/posts/<slug>.md` directly. Each file starts with
YAML frontmatter between two lines of three dashes. Use a slug matching the
filename, title, description, author, coverImage, optional `archived: true`,
createdTime and updatedTime (ISO 8601). The rest of the file is Markdown.
Cover paths such as `/posts/images/example.webp` resolve under `public/`.
The site reads the Markdown even if index.json is missing or stale.

Push to the deployed branch and redeploy to publish changes. Files under
public are publicly accessible, including archived posts. Keep slugs stable
to preserve comment URLs. CHATBLOGR_PAT is used for settings and comment
integration. BLOG_NAME supplies a fallback title when settings are unavailable.
