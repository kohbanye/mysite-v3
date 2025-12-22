import type { Note } from "@/types";
import matter from "gray-matter";
import fs from "node:fs";
import path from "node:path";

const notesDirectory = path.join(process.cwd(), "content/notes");

export const getNoteSlugs = () => {
  return fs.readdirSync(notesDirectory);
};

export const getNoteBySlug = (slug: string): Note => {
  const realSlug = slug.replace(/\.mdx$/, "");
  const fullPath = path.join(notesDirectory, `${realSlug}.mdx`);
  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);

  return {
    slug: realSlug,
    title: data.title,
    date: data.date,
    description: data.description,
    tags: data.tags,
    content,
  };
};

export const getAllNotes = (): Note[] => {
  const slugs = getNoteSlugs();
  const notes = slugs
    .map((slug) => getNoteBySlug(slug))
    // sort notes by date in descending order
    .sort((note1, note2) => (note1.date > note2.date ? -1 : 1));
  return notes;
};
