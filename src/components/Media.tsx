import { figures } from "@/components/figures";
import { parseImage } from "@/lib/images";
import { cn } from "@/lib/utils";

interface MediaProps {
  /** "/figures/<name>" or a picture with its size, "/work/x.webp#1600x1000". */
  src: string;
  alt?: string;
  /** On a card: a fixed 16:10 frame, and the small version of a figure. */
  card?: boolean;
  /** The picture's share of the screen, for srcset. */
  sizes?: string;
  className?: string;
}

/** A framed picture: a figure drawn in code, or a screenshot. */
const Media = ({ src, alt = "", card = false, sizes = "(min-width: 1024px) 60rem, 100vw", className }: MediaProps) => {
  const Figure = figures[src];
  if (Figure) {
    return card ? (
      // Hidden from screen readers: the text beside it says the same thing.
      <div aria-hidden="true" className={cn("frame frame-figure", className)}>
        <div>
          <Figure compact />
        </div>
      </div>
    ) : (
      <div className={cn("frame p-5 sm:p-10", className)}>
        <Figure />
      </div>
    );
  }
  const image = parseImage(src);
  const small = !image.srcSet;
  return (
    <div className={cn("frame", card && "aspect-[16/10]", className)}>
      <img
        {...image}
        alt={alt}
        sizes={image.srcSet ? sizes : undefined}
        loading="lazy"
        className={cn("w-full", card ? "h-full object-cover object-top" : "h-auto", small && "[image-rendering:pixelated]")}
      />
    </div>
  );
};

export default Media;
