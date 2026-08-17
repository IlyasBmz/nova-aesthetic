import Image from "next/image";
import { useLocale } from "next-intl";
import { unsplashUrl } from "@/lib/data/images";
import { cn } from "@/lib/utils";
import type { ImageAsset } from "@/types/content";

export function ClinicImage({
  image,
  width,
  height,
  sizes,
  priority,
  zoom = false,
  className,
  imgClassName,
}: {
  image: ImageAsset;
  width: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
  zoom?: boolean;
  className?: string;
  imgClassName?: string;
}) {
  const locale = useLocale() as "en" | "fr";
  const src = image.src
    ? image.src
    : unsplashUrl(image.photoId!, { w: width * 2, h: height ? height * 2 : undefined });

  const img = (
    <Image
      src={src}
      alt={image.alt[locale]}
      width={width}
      height={height ?? Math.round(width * 1.2)}
      sizes={sizes}
      priority={priority}
      className={cn("h-full w-full object-cover", imgClassName)}
    />
  );

  if (zoom) {
    return <div className={cn("img-zoom", className)}>{img}</div>;
  }

  return <div className={className}>{img}</div>;
}
