/**
 * Pictures are written with their size, "/work/x.webp#1600x1000", so the page
 * can reserve the space before they load. Anything wider than 800 px has an
 * 800 px copy next to it ("x-800.webp") for cards and phones.
 */
export function parseImage(address: string) {
  const [src, size = ""] = address.split("#");
  const [width, height] = size.split("x").map(Number);
  if (!width || !height) return { src };
  return {
    src,
    width,
    height,
    srcSet: width > 800 ? `${src.replace(/(\.\w+)$/, "-800$1")} 800w, ${src} ${width}w` : undefined,
  };
}
