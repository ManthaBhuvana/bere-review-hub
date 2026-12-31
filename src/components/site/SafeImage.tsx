import { useEffect, useRef, useState, type ImgHTMLAttributes, type ReactNode } from "react";

/**
 * An image whose address comes from the Editorial Desk. If the file is missing
 * or unreadable, `fallback` (by default nothing) is shown instead of the
 * browser's broken-picture box.
 */
export function SafeImage({
  fallback = null,
  children,
  ...img
}: Omit<ImgHTMLAttributes<HTMLImageElement>, "children"> & {
  fallback?: ReactNode;
  /** Wraps the picture (frame, caption…), so the frame disappears with it. */
  children?: (image: ReactNode) => ReactNode;
}) {
  const ref = useRef<HTMLImageElement>(null);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  // The picture may already have failed before the page's code started.
  useEffect(() => {
    const el = ref.current;
    if (el?.complete && el.naturalWidth === 0 && el.currentSrc) setFailedSrc(img.src ?? null);
  }, [img.src]);

  if (!img.src || failedSrc === img.src) return <>{fallback}</>;
  const image = <img {...img} ref={ref} onError={() => setFailedSrc(img.src ?? null)} />;
  return <>{children ? children(image) : image}</>;
}
