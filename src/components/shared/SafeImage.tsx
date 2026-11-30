"use client";
import Image, { ImageProps } from "next/image";
import { useEffect, useState } from "react";
import placeholder from "@/assets/image/placeholder.svg";

type SafeImageProps = ImageProps & { fallbackSrc?: ImageProps["src"] };

/**
 * next/image that swaps to a placeholder when the file cannot be loaded
 * (deleted upload, private bucket), so a broken-image icon is never shown.
 */
const SafeImage = ({ src, fallbackSrc = placeholder, alt, ...props }: SafeImageProps) => {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);

  return (
    <Image
      {...props}
      alt={alt}
      src={failed || !src ? fallbackSrc : src}
      onError={() => setFailed(true)}
    />
  );
};

export default SafeImage;
