import { MDXContent } from "@/components/mdx-content";
import { Reveal } from "@/components/ui/reveal";
import { getNoteBySlug, getNoteSlugs } from "@/lib/notes";
import type { Note } from "@/types";
import { format } from "date-fns";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ slug: string }>;
};

export const generateStaticParams = () => {
  const slugs = getNoteSlugs();
  return slugs.map((slug) => ({
    slug: slug.replace(/\.mdx$/, ""),
  }));
};

export const generateMetadata = async ({ params }: Props) => {
  const { slug } = await params;
  try {
    const note = getNoteBySlug(slug);
    return {
      title: `${note.title} | kohbanye.com`,
      description: note.description,
    };
  } catch {
    return {
      title: "Note Not Found",
    };
  }
};

const NotePage = async ({ params }: Props) => {
  const { slug } = await params;

  let note: Note | undefined;
  try {
    note = getNoteBySlug(slug);
  } catch {
    notFound();
  }

  return (
    <article className="container mx-auto px-4 sm:px-6 md:px-8 space-y-16 py-6 sm:py-10 md:py-12">
      <Link
        href="/notes"
        className="inline-flex items-center text-sm text-muted hover:text-foreground mb-8 transition-colors"
      >
        ← Back to Notes
      </Link>

      <Reveal>
        <h1 className="text-3xl md:text-4xl font-bold mb-6">{note.title}</h1>
        <div className="flex items-center gap-4 text-muted">
          <time dateTime={note.date}>
            {format(new Date(note.date), "MMMM d, yyyy")}
          </time>
          <div className="flex gap-2">
            {note.tags.map((tag) => (
              <span key={tag} className="text-muted-foreground">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal className="prose dark:prose-invert max-w-none">
        <MDXContent source={note.content} />
      </Reveal>
    </article>
  );
};

export default NotePage;
