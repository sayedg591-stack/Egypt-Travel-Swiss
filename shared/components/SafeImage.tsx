"use client";

import { useEffect, useRef, useState } from "react";
import Image, { ImageProps } from "next/image";
import NoImagePlaceholder, {
  NoImageSize,
  NoImageVariant,
} from "./NoImagePlaceholder";

const INVALID_SRC_TOKENS = new Set(["null", "undefined", "#", "none", "n/a"]);

function normalizeImageSrc(src?: string | null): string {
  if (!src || typeof src !== "string") return "";
  const trimmed = src.trim();
  if (!trimmed || INVALID_SRC_TOKENS.has(trimmed.toLowerCase())) return "";
  return trimmed;
}

export interface SafeImageProps extends Omit<ImageProps, "src"> {
  src?: string | null;
  placeholderLabel?: string;
  placeholderVariant?: NoImageVariant;
  placeholderSize?: NoImageSize;
  placeholderClassName?: string;
}

export default function SafeImage({
  src,
  alt,
  fill,
  unoptimized,
  onError,
  placeholderLabel = "No Image",
  placeholderVariant = "light",
  placeholderSize = "md",
  placeholderClassName = "",
  ...rest
}: SafeImageProps) {
  const validSrc = normalizeImageSrc(src);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const isRemoteUrl =
    validSrc.startsWith("http://") || validSrc.startsWith("https://");

  useEffect(() => {
    const img = imgRef.current;
    if (validSrc && img && img.complete && img.naturalWidth === 0) {
      setFailedSrc(validSrc);
    }
  }, [validSrc]);

  if (!validSrc || failedSrc === validSrc) {
    const positionClass = fill ? "absolute inset-0" : "w-full h-full";
    return (
      <NoImagePlaceholder
        label={placeholderLabel}
        variant={placeholderVariant}
        size={placeholderSize}
        className={`${positionClass} ${placeholderClassName}`.trim()}
      />
    );
  }

  return (
    <Image
      {...rest}
      ref={imgRef}
      fill={fill}
      src={validSrc}
      alt={alt}
      unoptimized={unoptimized ?? isRemoteUrl}
      onError={(event) => {
        setFailedSrc(validSrc);
        onError?.(event);
      }}
    />
  );
}
