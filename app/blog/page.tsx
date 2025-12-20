import { getAllPosts } from "@/lib/blog";
import { format } from "date-fns";
import Link from "next/link";

const BlogPage = () => {
  const posts = getAllPosts();

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-12">Blog</h1>
      <div className="grid gap-4">
        {posts.map((post) => (
          <Link
            href={`/blog/${post.slug}`}
            key={post.slug}
            className="block group"
          >
            <div className="h-full rounded-md border border-border p-6 hover:bg-foreground/2 transition-colors flex flex-col gap-2">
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
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default BlogPage;
