import { NotesList, NoteTags } from "@/components/notes-list";
import { siteConfig } from "@/config/site";
import { getAllNotes, getNoteTags } from "@/lib/notes";
import type { Metadata } from "next";

const description = "Notes on software, research, and projects by Koh Sakano.";

export const metadata: Metadata = {
  title: `Notes | ${siteConfig.name}`,
  description,
  alternates: {
    canonical: "/notes",
    types: { "application/rss+xml": "/notes/feed.xml" },
  },
  openGraph: {
    type: "website",
    url: "/notes",
    siteName: siteConfig.name,
    title: "Notes",
    description,
  },
};

const NotesPage = () => {
  const notes = getAllNotes();
  const tags = getNoteTags(notes);

  return (
    <div className="container mx-auto px-4 sm:px-6 md:px-8 space-y-8 py-12 sm:py-16 md:py-24">
      <header className="flex items-baseline justify-between gap-4">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight">
          Notes
        </h1>
        <a
          href="/notes/feed.xml"
          className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
        >
          RSS
        </a>
      </header>

      {tags.length > 0 && (
        <nav aria-label="Note tags" className="border-y border-border py-4">
          <NoteTags tags={tags} />
        </nav>
      )}

      <NotesList notes={notes} />
    </div>
  );
};

export default NotesPage;
