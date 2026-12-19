import Image from "next/image";
import type { ImageAsset } from "@/lib/content/types";

type Props = {
  image: ImageAsset;
  priority?: boolean;
  sizes?: string;
  portrait?: boolean;
  className?: string;
  showCaption?: boolean;
};

export function ArticleImage({
  image,
  priority = false,
  sizes = "(max-width: 767px) 100vw, 66vw",
  portrait = false,
  className,
  showCaption = true,
}: Props) {
  const src = portrait && image.portraitSrc ? image.portraitSrc : image.src;
  const width = portrait && image.portraitWidth ? image.portraitWidth : image.width;
  const height = portrait && image.portraitHeight ? image.portraitHeight : image.height;
  const objectPosition = `${image.focalX ?? 50}% ${image.focalY ?? 50}%`;

  return (
    <figure className={className}>
      <Image
        src={src}
        alt={image.alt}
        width={width}
        height={height}
        priority={priority}
        sizes={sizes}
        unoptimized={src.endsWith(".svg")}
        style={{ width: "100%", height: "auto", objectFit: "cover", objectPosition }}
      />
      {showCaption && (image.caption || image.credit) && (
        <figcaption className="meta" style={{ marginTop: 8 }}>
          {image.caption}
          {image.caption && image.credit ? " · " : ""}
          {image.credit}
        </figcaption>
      )}
    </figure>
  );
}
