import { renderShareImage, shareImageSize } from "@/components/share-image";
import { siteConfig } from "@/config/site";

export const alt = "Koh Sakano — Portfolio and Notes";
export const size = shareImageSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderShareImage({
    title: siteConfig.name,
    label: "Portfolio and Notes",
  });
}
