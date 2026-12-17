import { renderShareImage, shareImageSize } from "@/components/share-image";
import { siteConfig } from "@/config/site";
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

  return renderShareImage({
    title: note.title,
    label: `${siteConfig.name} / Notes`,
    date: note.date,
  });
};

export default OpenGraphImage;
