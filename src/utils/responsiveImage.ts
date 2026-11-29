export interface ImageDimensions {
  width: number;
  height: number;
}

export const IMAGE_DIMENSIONS: Record<string, ImageDimensions> = {
  '/projects/arrow-ventures-desktop.webp': { width: 1440, height: 656 },
  '/projects/arrow-ventures-mobile.webp': { width: 422, height: 703 },
  '/projects/universal-tool-depot-desktop.webp': { width: 1440, height: 658 },
  '/projects/universal-tool-depot-mobile.webp': { width: 420, height: 755 },
  '/projects/thilaka-ayurveda-desktop.webp': { width: 1024, height: 466 },
  '/projects/thilaka-ayurveda-mobile.webp': { width: 426, height: 752 },
  '/projects/avenor-desktop.webp': { width: 1440, height: 660 },
  '/projects/avenor-mobile.webp': { width: 427, height: 758 },
  '/projects/zevora-desktop.webp': { width: 1440, height: 646 },
  '/projects/zevora-mobile.webp': { width: 425, height: 758 },
  '/projects/avenor-production-desktop.webp': { width: 1440, height: 860 },
  '/projects/smart-metro-tech-desktop.webp': { width: 1440, height: 860 },
  '/projects/smart-part-and-fly-desktop.webp': { width: 1440, height: 860 },
  '/projects/sunrise-ams-desktop.webp': { width: 1440, height: 860 },
  '/home-about-red.webp': { width: 960, height: 1200 },
  '/home-hospitality-red.webp': { width: 960, height: 1200 },
  '/home-mobility-red.webp': { width: 960, height: 1200 },
  '/8b9ee339-45ac-4bcf-bba0-513250b6f5da.webp': { width: 896, height: 1200 },
  '/ce031581-7827-446a-8384-35b957ad3432.webp': { width: 896, height: 1200 },
  '/7684d2df-3013-4b28-8e86-3033bcf76a4f.webp': { width: 960, height: 717 },
  '/99aa5152-cd01-4e6b-9d56-3aa927e5c512.webp': { width: 960, height: 536 },
  '/9397414e-1bd5-4ccc-9b3e-e1f38dd6593b.webp': { width: 960, height: 717 },
  '/6ea8e966-7a29-49e1-862c-e99361faf03f.webp': { width: 960, height: 717 }
};

export function getImageDimensions(
  src: string,
  fallback: ImageDimensions = { width: 1440, height: 860 }
): ImageDimensions {
  return IMAGE_DIMENSIONS[src] ?? fallback;
}

export function webpSrcSet(src: string, smWidth: number, lgWidth: number): string | undefined {
  if (!src.endsWith('.webp') || lgWidth <= smWidth) return undefined;
  return `${src.replace(/\.webp$/, '-sm.webp')} ${smWidth}w, ${src} ${lgWidth}w`;
}
