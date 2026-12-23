import { renderShareImage, shareImageSize } from "@/components/share-image";
import { siteConfig } from "@/config/site";

export const alt = "Notes by Koh Sakano";
export const size = shareImageSize;
export const contentType = "image/png";

const OpenGraphImage = () => {
  return renderShareImage({ title: "Notes", label: siteConfig.name });
};

export default OpenGraphImage;
