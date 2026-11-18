import React, { ImgHTMLAttributes, useCallback, useEffect, useRef, useState } from "react";
import { hasVariants, variantSrcSet, variantUrl, VariantSize } from "lib/imageVariants";

export interface VariantImageProps
  extends Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "srcSet" | "onLoad"> {
  /** Original image URL as returned by the API. */
  src: string;
  /** Which backend variants to offer in srcset. Empty array = original only. */
  variantSizes: readonly VariantSize[];
  /** Variant used as the plain `src`. Defaults to the first of variantSizes. */
  defaultSize?: VariantSize;
  /** Called once the image (variant or original) has loaded. */
  onLoaded?: () => void;
  /** Hint for the browser to fetch this image early (LCP image). */
  highPriority?: boolean;
}

/**
 * <img> that loads a resized WebP variant from the CDN and falls back to the
 * original URL if the variant is missing (the CDN answers 403 for missing files).
 *
 * The image can fail before React hydrates, when no onError handler is attached
 * yet. The mount effect checks `complete && naturalWidth === 0` to catch that case.
 */
const VariantImage: React.FC<VariantImageProps> = ({
  src,
  variantSizes,
  defaultSize,
  onLoaded,
  onError,
  highPriority,
  loading,
  decoding = "async",
  ...rest
}) => {
  const imgRef = useRef<HTMLImageElement>(null);
  // Remember which src failed, so a new src (e.g. gallery change) tries variants again.
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const useVariants = failedSrc !== src && hasVariants(src) && variantSizes.length > 0;
  const currentSrc = useVariants ? variantUrl(src, defaultSize ?? variantSizes[0]) : src;
  const srcSet = useVariants ? variantSrcSet(src, variantSizes) : undefined;

  const handleFailure = useCallback(
    (event?: React.SyntheticEvent<HTMLImageElement, Event>) => {
      if (useVariants) setFailedSrc(src);
      else if (event && onError) onError(event);
    },
    [useVariants, src, onError]
  );

  // Catch loads/errors that happened before hydration.
  useEffect(() => {
    const img = imgRef.current;
    if (!img || !img.complete) return;
    if (img.naturalWidth === 0) handleFailure();
    else onLoaded?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentSrc]);

  return (
    <img
      ref={imgRef}
      {...rest}
      src={currentSrc}
      srcSet={srcSet}
      loading={highPriority ? "eager" : loading ?? "lazy"}
      decoding={decoding}
      // React 18.2 doesn't know fetchPriority; the lowercase attribute passes through.
      {...(highPriority ? { fetchpriority: "high" } : {})}
      onLoad={() => onLoaded?.()}
      onError={handleFailure}
    />
  );
};

export default VariantImage;
