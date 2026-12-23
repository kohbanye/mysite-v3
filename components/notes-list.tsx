import { Reveal } from "@/components/ui/reveal";
import { notePath, noteTagPath } from "@/lib/notes";
import type { Note } from "@/types";
import { format, parseISO } from "date-fns";
import Link from "next/link";

export const NoteTags = ({ tags }: { tags: string[] }) => {
  return (
    <ul className="flex flex-wrap gap-x-3 gap-y-2 text-sm text-muted-foreground">
      {tags.map((tag) => (
        <li key={tag}>
          <Link
            href={noteTagPath(tag)}
            className="hover:text-foreground hover:underline underline-offset-4"
          >
            #{tag}
          </Link>
        </li>
      ))}
    </ul>
  );
};

export const NotesList = ({ notes }: { notes: Note[] }) => {
  if (!notes.length) {
    return <p className="text-muted-foreground">No notes published yet.</p>;
  }

  return (
    <div className="grid gap-4">
      {notes.map((note) => (
        <Reveal key={note.slug}>
          <article className="rounded-md border border-border p-6 flex flex-col gap-2">
            <time
              className="text-sm text-muted-foreground"
              dateTime={note.date}
            >
              {format(parseISO(note.date), "MMMM d, yyyy")}
            </time>
            <h2 className="text-xl font-semibold leading-tight">
              <Link
                href={notePath(note.slug)}
                className="hover:underline underline-offset-4"
              >
                {note.title}
              </Link>
            </h2>
            <p className="text-muted-foreground text-sm">{note.description}</p>
            <NoteTags tags={note.tags} />
          </article>
        </Reveal>
      ))}
    </div>
  );
};
