import { MDXContent } from "@/components/mdx-content";
import { NoteTags } from "@/components/notes-list";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/config/site";
import { getNoteBySlug, getNoteSlugs, notePath } from "@/lib/notes";
import { format, parseISO } from "date-fns";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ slug: string }>;
};

export const generateStaticParams = () => {
  return getNoteSlugs().map((slug) => ({ slug }));
};

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const { slug } = await params;
  const note = getNoteBySlug(slug);
  if (!note) notFound();

  const url = notePath(note.slug);
  return {
    title: `${note.title} | kohbanye.com`,
    description: note.description,
    alternates: {
      canonical: url,
      types: { "application/rss+xml": "/notes/feed.xml" },
    },
    openGraph: {
      type: "article",
      siteName: siteConfig.name,
      title: note.title,
      description: note.description,
      url,
      publishedTime: note.date,
      tags: note.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: note.title,
      description: note.description,
    },
  };
};

const NotePage = async ({ params }: Props) => {
  const { slug } = await params;
  const note = getNoteBySlug(slug);
  if (!note) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 sm:px-6 md:px-8 space-y-8 py-8 sm:py-12">
      <Link
        href="/notes"
        className="inline-flex items-center text-sm text-muted hover:text-foreground transition-colors"
      >
        ← Back to Notes
      </Link>

      <header>
        <h1 className="text-3xl md:text-4xl font-bold mb-4">{note.title}</h1>
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2 text-muted">
          <time className="text-sm" dateTime={note.date}>
            {format(parseISO(note.date), "MMMM d, yyyy")}
          </time>
          <NoteTags tags={note.tags} />
        </div>
      </header>

      <Reveal className="prose dark:prose-invert max-w-none">
        <MDXContent source={note.content} />
      </Reveal>
    </article>
  );
};

export default NotePage;
