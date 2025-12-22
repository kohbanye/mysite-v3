import { Reveal } from "@/components/ui/reveal";
import { getAllPosts } from "@/lib/blog";
import { format } from "date-fns";
import Link from "next/link";

const BlogPage = () => {
  const posts = getAllPosts();

  return (
    <div className="container mx-auto px-4 sm:px-6 md:px-8 space-y-16 py-12 sm:py-16 md:py-24">
      <section>
        <Reveal className="max-w-3xl flex flex-col gap-4">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight">
            Blog
          </h1>
        </Reveal>
      </section>
      <div className="grid gap-4">
        {posts.map((post) => (
          <Reveal key={post.slug}>
            <Link href={`/blog/${post.slug}`} className="block group">
              <article className="h-full rounded-md border border-border p-6 hover:bg-foreground/2 transition-colors flex flex-col gap-2">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <time
                      className="text-sm text-muted-foreground"
                      dateTime={post.date}
                    >
                      {format(new Date(post.date), "MMMM d, yyyy")}
                    </time>
                  </div>
                  <h2 className="text-xl font-semibold leading-tight decoration-1 underline-offset-4">
                    {post.title}
                  </h2>
                </div>
                <p className="text-muted-foreground text-sm line-clamp-2">
                  {post.description}
                </p>
                <div className="flex gap-2 flex-wrap mt-auto pt-2">
                  {post.tags.map((tag) => (
                    <span key={tag} className="text-sm text-muted-foreground">
                      #{tag}
                    </span>
                  ))}
                </div>
              </article>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
};

export default BlogPage;
