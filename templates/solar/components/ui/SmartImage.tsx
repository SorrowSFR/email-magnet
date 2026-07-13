import Image from "next/image";
import { img } from "@/lib/images";
import { cn } from "@/lib/utils";

/**
 * Thin wrapper over next/image that resolves an image by its manifest id
 * (from public/images.json), so swapping placeholders for real renders is a
 * single flag flip in lib/images.ts.
 */
export default function SmartImage({
  id,
  className,
  imgClassName,
  priority = false,
  sizes = "100vw",
  fill = false,
  rounded = true,
}: {
  id: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  sizes?: string;
  fill?: boolean;
  rounded?: boolean;
}) {
  const { src, width, height, alt } = img(id);

  if (fill) {
    return (
      <div className={cn("relative overflow-hidden", rounded && "rounded-4xl", className)}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={cn("object-cover", imgClassName)}
        />
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      priority={priority}
      className={cn("h-auto w-full object-cover", rounded && "rounded-4xl", imgClassName)}
    />
  );
}
