import type { Note } from "@/types";
import matter from "gray-matter";
import fs from "node:fs";
import path from "node:path";

const notesDirectory = path.join(process.cwd(), "content/notes");

export const getNoteSlugs = () => {
  return fs
    .readdirSync(notesDirectory, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".mdx"))
    .map((entry) => entry.name.slice(0, -4));
};

export const getNoteBySlug = (slug: string): Note | undefined => {
  if (
    !slug ||
    slug.includes("/") ||
    slug.includes("\\") ||
    slug.includes("\0")
  ) {
    return undefined;
  }

  const fullPath = path.join(notesDirectory, `${slug}.mdx`);
  let fileContents: string;
  try {
    fileContents = fs.readFileSync(fullPath, "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return undefined;
    throw error;
  }

  const { data, content } = matter(fileContents);

  return {
    slug,
    title: data.title,
    ogTitle: typeof data.ogTitle === "string" ? data.ogTitle.trim() : undefined,
    date:
      data.date instanceof Date
        ? data.date.toISOString().slice(0, 10)
        : data.date,
    description: data.description,
    tags: data.tags,
    content,
  };
};

export const getAllNotes = (): Note[] => {
  return getNoteSlugs()
    .map((slug) => getNoteBySlug(slug))
    .filter((note): note is Note => note !== undefined)
    .sort(
      (a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug),
    );
};

export const getNoteTags = (notes: Note[]) => {
  return [...new Set(notes.flatMap((note) => note.tags))].sort((a, b) =>
    a.localeCompare(b),
  );
};

export const notePath = (slug: string) => `/notes/${encodeURIComponent(slug)}`;
export const noteTagPath = (tag: string) =>
  `/notes/tag/${encodeURIComponent(tag)}`;
