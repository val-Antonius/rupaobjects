"use client";

import { useRef } from "react";
import Image from "next/image";
import { usePinnedSection } from "@/hooks/usePinnedSection";
import { CraftsmanItem } from "@/types";
import styles from "./CraftsmanSection.module.css";

interface CraftsmanSectionProps {
  craftsmen: CraftsmanItem[];
}

/**
 * CraftsmanSection — Section yang di-pin dengan ScrollTrigger.
 * Profil pengrajin berganti dengan fade seiring scroll.
 * Di mobile, pin dinonaktifkan dan profil ditampilkan vertikal.
 */
export default function CraftsmanSection({ craftsmen }: CraftsmanSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { activeIndex } = usePinnedSection(sectionRef, craftsmen.length);

  return (
    <section
      id="tentang"
      ref={sectionRef}
      className={styles.section}
      aria-label="Tentang Pengrajin"
    >
      {/* Section label — kolom kiri sempit */}
      <div className={styles.labelCol}>
        <span className={styles.verticalLabel}>Pengrajin</span>
      </div>

      {/* Profil area */}
      <div className={styles.profileArea}>
        {craftsmen.map((craftsman, i) => (
          <div
            key={craftsman.id}
            className={`${styles.profile} ${i === activeIndex ? styles.active : ""}`}
            aria-hidden={i !== activeIndex}
          >
            {/* Panel kiri — portrait */}
            <div className={styles.portraitPanel}>
              <div
                className={styles.portrait}
                role="img"
                aria-label={`Portrait ${craftsman.name}`}
              >
                <Image
                  src={craftsman.src}
                  alt={`Portrait ${craftsman.name}`}
                  fill
                  className={styles.portraitImage}
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className={styles.portraitMeta}>
                <p className={styles.craftsmanName}>{craftsman.name}</p>
                <p className={styles.craftsmanCraft}>
                  <em>{craftsman.craft}</em>
                </p>
              </div>
            </div>

            {/* Panel kanan — narasi */}
            <div className={styles.narrativePanel}>
              <p className={styles.origin}>{craftsman.origin}</p>
              <p className={styles.bio}>{craftsman.bio}</p>

              {/* Indikator profil aktif */}
              <div className={styles.counter}>
                <span className={styles.counterCurrent}>{String(i + 1).padStart(2, "0")}</span>
                <span className={styles.counterSep}> / </span>
                <span className={styles.counterTotal}>{String(craftsmen.length).padStart(2, "0")}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
