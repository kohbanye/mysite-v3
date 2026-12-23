import { renderNoteShareImage, shareImageSize } from "@/components/share-image";
import { getNoteBySlug } from "@/lib/notes";
import { notFound } from "next/navigation";

export const alt = "Article preview from Koh Sakano's Notes";
export const size = shareImageSize;
export const contentType = "image/png";

const OpenGraphImage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  const note = getNoteBySlug(slug);
  if (!note) notFound();

  return renderNoteShareImage(note.ogTitle || note.title);
};

export default OpenGraphImage;
