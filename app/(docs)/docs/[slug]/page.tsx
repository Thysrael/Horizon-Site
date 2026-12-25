import { notFound } from "next/navigation";
import { getDocBySlug, getAllDocs } from "@/lib/mdx";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypePrism from "rehype-prism-plus";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import Link from "next/link";

interface DocPageProps {
  params: Promise<{ slug: string }>;
}

const HORIZON_BLOB_BASE_URL =
  "https://github.com/Thysrael/Horizon/blob/main";

function resolveDocHref(href?: string): string | undefined {
  if (!href || /^(?:[a-z][\w+.-]*:|[/#?])/i.test(href)) {
    return href;
  }

  // Product guides live side by side in Horizon's docs/ directory.
  const { pathname, search, hash } = new URL(href, "https://docs.horizon.local/docs/");
  if (/^\/docs\/[^/]+\.md$/.test(pathname)) {
    return `${pathname.slice(0, -3)}${search}${hash}`;
  }

  return href.startsWith("../") ? `${HORIZON_BLOB_BASE_URL}${pathname}${search}${hash}` : href;
}

export async function generateStaticParams() {
  const docs = getAllDocs();
  return docs.map((doc) => ({
    slug: doc.slug,
  }));
}

export async function generateMetadata({ params }: DocPageProps) {
  const { slug } = await params;
  const doc = getDocBySlug(slug);

  if (!doc) {
    return { title: "Not Found" };
  }

  return {
    title: `${doc.frontmatter.title} - Horizon Docs`,
  };
}

export default async function DocPage({ params }: DocPageProps) {
  const { slug } = await params;
  const doc = getDocBySlug(slug);

  if (!doc) {
    notFound();
  }

  return (
    <MDXRemote
      source={doc.content}
      components={{
        a: ({ href, children, ...props }) => {
          const resolvedHref = resolveDocHref(href);

          if (!resolvedHref) {
            return <a {...props}>{children}</a>;
          }

          if (resolvedHref.startsWith("/docs/")) {
            return (
              <Link
                href={resolvedHref}
                className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 underline"
              >
                {children}
              </Link>
            );
          }

          const isExternal = /^https?:/i.test(resolvedHref);

          return (
            <a
              {...props}
              href={resolvedHref}
              className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 underline"
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noreferrer" : undefined}
            >
              {children}
            </a>
          );
        },
      }}
      options={{
        parseFrontmatter: false,
        mdxOptions: {
          remarkPlugins: [remarkGfm],
          rehypePlugins: [rehypeSlug, rehypePrism],
        },
      }}
    />
  );
}
