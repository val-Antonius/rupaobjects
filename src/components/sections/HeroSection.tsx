"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCharReveal } from "@/hooks/useCharReveal";
import { useCurtainReveal } from "@/hooks/useCurtainReveal";
import StatBar from "@/components/ui/StatBar";
import styles from "./HeroSection.module.css";

const stats = [
  { label: "Karya Tersedia", value: "120+" },
  { label: "Pengrajin Aktif", value: "18" },
  { label: "Custom Order", value: "Terbuka" },
];

/**
 * HeroSection — Grid dua kolom asimetris.
 * Kiri: tipografi + CTA. Kanan: gambar utama + statistik.
 */
export default function HeroSection() {
  const headlineRef1 = useRef<HTMLHeadingElement>(null);
  const headlineRef2 = useRef<HTMLHeadingElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const imageInnerRef = useRef<HTMLDivElement>(null);

  useCharReveal(headlineRef1, { scrollTrigger: { start: "top 95%" } });
  useCharReveal(headlineRef2, { delay: 0.2, scrollTrigger: { start: "top 95%" } });
  useCurtainReveal(imageContainerRef, imageInnerRef);

  return (
    <section className={styles.hero} aria-label="Hero">
      <div className={styles.grid}>
        {/* ===== Kolom Kiri ===== */}
        <div className={styles.left}>
          <p className={styles.label}>
            <em>Koleksi Musim Ini — Tanah &amp; Tangan</em>
          </p>

          <div className={styles.headlineWrap} aria-label="Benda Hidup">
            <h1
              ref={headlineRef1}
              className={styles.headline}
              aria-hidden="true"
            >
              BENDA
            </h1>
            <h1
              ref={headlineRef2}
              className={`${styles.headline} ${styles.headlineAccent}`}
              aria-hidden="true"
            >
              HIDUP.
            </h1>
          </div>

          <p className={styles.subtext}>
            Karya pengrajin lokal yang dibuat dengan tangan, diwariskan lintas generasi.
          </p>

          <div className={styles.ctas}>
            <Link href="#koleksi" id="hero-cta-explore" className={styles.ctaSolid}>
              Jelajahi Koleksi
            </Link>
            <Link href="#pesanan" id="hero-cta-custom" className={styles.ctaText}>
              Pesan Custom
            </Link>
          </div>
        </div>

        {/* ===== Kolom Kanan ===== */}
        <div className={styles.right}>
          {/* Gambar utama */}
          <div
            ref={imageContainerRef}
            className={styles.imageContainer}
            data-cursor="view"
          >
            <div ref={imageInnerRef} className={styles.imageInner}>
              <Image
                src="/images/hero-main.jpg"
                alt="Karya keramik pilihan koleksi musim ini"
                fill
                className={styles.imagePlaceholder}
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>

          {/* StatBars */}
          <div className={styles.stats}>
            {stats.map((stat) => (
              <StatBar key={stat.label} label={stat.label} value={stat.value} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
