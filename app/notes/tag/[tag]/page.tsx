import { NotesList } from "@/components/notes-list";
import { siteConfig } from "@/config/site";
import { getAllNotes, getNoteTags, noteTagPath } from "@/lib/notes";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";

type Props = { params: Promise<{ tag: string }> };

export const generateStaticParams = () => {
  return getNoteTags(getAllNotes()).map((tag) => ({ tag }));
};

const getTagPage = cache((param: string) => {
  const notes = getAllNotes();
  const tags = getNoteTags(notes);
  // Match encoded params as well as decoded ones from static paths.
  const tag = tags.includes(param)
    ? param
    : tags.find((candidate) => encodeURIComponent(candidate) === param);
  if (!tag) notFound();

  return { tag, notes: notes.filter((note) => note.tags.includes(tag)) };
});

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const { tag } = getTagPage((await params).tag);
  const title = `#${tag} | Notes`;
  const description = `Notes tagged with ${tag} by ${siteConfig.name}.`;
  const url = noteTagPath(tag);

  return {
    title: `${title} | ${siteConfig.name}`,
    description,
    alternates: {
      canonical: url,
      types: { "application/rss+xml": "/notes/feed.xml" },
    },
    openGraph: {
      type: "website",
      url,
      siteName: siteConfig.name,
      title,
      description,
      images: [{ url: "/notes/opengraph-image", alt: "Notes by Koh Sakano" }],
    },
  };
};

const TagPage = async ({ params }: Props) => {
  const { tag, notes } = getTagPage((await params).tag);

  return (
    <div className="container mx-auto px-4 sm:px-6 md:px-8 space-y-8 py-12 sm:py-16 md:py-24">
      <header className="space-y-4">
        <Link
          href="/notes"
          className="text-sm text-muted hover:text-foreground transition-colors"
        >
          ← All Notes
        </Link>
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight break-words">
          #{tag}
        </h1>
      </header>

      <NotesList notes={notes} />
    </div>
  );
};

export default TagPage;
