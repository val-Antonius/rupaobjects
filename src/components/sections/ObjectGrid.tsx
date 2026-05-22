"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useGSAP } from "@/lib/gsap";
import gsap from "gsap";
import { useCurtainReveal } from "@/hooks/useCurtainReveal";
import { ObjectItem } from "@/types";
import styles from "./ObjectGrid.module.css";

interface ObjectCardProps {
  object: ObjectItem;
  featured?: boolean;
  delay?: number;
}

/** Satu kartu karya — gambar + label nama + material + harga hover */
function ObjectCard({ object, featured, delay = 0 }: ObjectCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const labelsRef = useRef<HTMLDivElement>(null);

  useCurtainReveal(containerRef, imageRef);

  useGSAP(() => {
    if (!labelsRef.current) return;
    gsap.from(labelsRef.current.children, {
      x: -12,
      opacity: 0,
      duration: 0.8,
      stagger: 0.12,
      ease: "power2.out",
      delay: delay + 0.6,
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 80%",
      },
    });
  }, { scope: containerRef });

  return (
    <div
      ref={containerRef}
      className={`${styles.card} ${featured ? styles.featured : ""}`}
      data-cursor="view"
    >
      {/* Gambar */}
      <div className={styles.imageContainer}>
        <div ref={imageRef} className={styles.imageInner}>
          <Image
            src={object.src}
            alt={`${object.name} — ${object.material}`}
            fill
            className={styles.imagePlaceholder}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      </div>

      {/* Labels */}
      <div ref={labelsRef} className={styles.labels}>
        <p className={styles.name}>{object.name}</p>
        <p className={styles.material}>{object.material}</p>
        <p className={styles.price}>{object.price}</p>
      </div>
    </div>
  );
}

interface ObjectGridProps {
  objects: ObjectItem[];
}

/** Grid mosaic tiga kolom asimetris — karya ditampilkan seperti galeri seni */
export default function ObjectGrid({ objects }: ObjectGridProps) {
  return (
    <section id="koleksi" className={styles.section} aria-label="Karya Pilihan">
      <div className={styles.container}>
        <header className={styles.header}>
          <h2 className={styles.sectionTitle}>KARYA PILIHAN</h2>
          <p className={styles.sectionSubtitle}>
            <em>Diperbarui setiap minggu.</em>
          </p>
        </header>

        <div className={styles.grid}>
          {objects.map((obj, i) => (
            <ObjectCard
              key={obj.id}
              object={obj}
              featured={i === 0}
              delay={i * 0.08}
            />
          ))}
        </div>

        <div className={styles.footer}>
          <Link href="#" className={styles.seeAll}>
            Lihat Semua Koleksi →
          </Link>
        </div>
      </div>
    </section>
  );
}
