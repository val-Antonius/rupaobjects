"use client";

import { useRef } from "react";
import Image from "next/image";
import { useCurtainReveal } from "@/hooks/useCurtainReveal";
import styles from "./GalleryImage.module.css";

interface GalleryImageProps {
  src: string;
  alt: string;
  placeholderColor?: string;
  priority?: boolean;
}

export default function GalleryImage({ src, alt, placeholderColor, priority }: GalleryImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useCurtainReveal(containerRef, imageRef);

  return (
    <div 
      ref={containerRef} 
      className={styles.container} 
      style={{ backgroundColor: placeholderColor || "var(--color-bg-object)" }}
      data-cursor="view"
    >
      <div ref={imageRef} className={styles.imageInner}>
        <Image 
          src={src} 
          alt={alt} 
          fill 
          className={styles.image} 
          priority={priority}
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
      {/* TODO: Ganti src dengan foto karya final */}
    </div>
  );
}
