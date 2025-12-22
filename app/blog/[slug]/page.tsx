import { MDXContent } from "@/components/mdx-content";
import { Reveal } from "@/components/ui/reveal";
import { getPostBySlug, getPostSlugs } from "@/lib/blog";
import type { BlogPost } from "@/types";
import { format } from "date-fns";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ slug: string }>;
};

export const generateStaticParams = () => {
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
      title: `${post.title} | kohbanye.com`,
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
    <article className="container mx-auto px-4 sm:px-6 md:px-8 space-y-16 py-6 sm:py-10 md:py-12">
      <Link
        href="/blog"
        className="inline-flex items-center text-sm text-muted hover:text-foreground mb-8 transition-colors"
      >
        ← Back to Blog
      </Link>

      <Reveal>
        <h1 className="text-3xl md:text-4xl font-bold mb-6">{post.title}</h1>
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
      </Reveal>

      <Reveal className="prose dark:prose-invert max-w-none">
        <MDXContent source={post.content} />
      </Reveal>
    </article>
  );
};

export default BlogPostPage;
