import { MDXContent } from "@/components/mdx-content";
import { getPostBySlug, getPostSlugs } from "@/lib/blog";
import type { BlogPost } from "@/types";
import { format } from "date-fns";
import Link from "next/link";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ slug: string }>;
}

export const generateStaticParams = async () => {
  const slugs = getPostSlugs();
  return slugs.map((slug) => ({
    slug: slug.replace(/\.mdx$/, ""),
  }));
};

export const generateMetadata = async ({ params }: Props) => {
  const { slug } = await params;
  try {
    const post = getPostBySlug(slug);
    return {
      title: `${post.title} | My Portfolio`,
      description: post.description,
    };
  } catch {
    return {
      title: "Post Not Found",
    };
  }
};

const BlogPostPage = async ({ params }: Props) => {
  const { slug } = await params;

  let post: BlogPost | undefined;
  try {
    post = getPostBySlug(slug);
  } catch {
    notFound();
  }

  return (
    <article className="max-w-3xl mx-auto px-4 py-12">
      <Link
        href="/blog"
        className="inline-flex items-center text-sm text-muted hover:text-foreground mb-8 transition-colors"
      >
        ← Back to Blog
      </Link>

      <header className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">{post.title}</h1>
        <div className="flex items-center gap-4 text-muted">
          <time dateTime={post.date}>
            {format(new Date(post.date), "MMMM d, yyyy")}
          </time>
          <div className="flex gap-2">
            {post.tags.map((tag) => (
              <span key={tag} className="text-muted-foreground">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </header>

      <div className="prose prose-lg dark:prose-invert max-w-none">
        <MDXContent source={post.content} />
      </div>
    </article>
  );
};

export default BlogPostPage;
