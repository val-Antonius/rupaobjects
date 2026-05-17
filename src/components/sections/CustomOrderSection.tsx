"use client";

import { useRef } from "react";
import Link from "next/link";
import { useCharReveal } from "@/hooks/useCharReveal";
import { useGSAP } from "@/lib/gsap";
import gsap from "gsap";
import styles from "./CustomOrderSection.module.css";

/**
 * CustomOrderSection — "Void" terbesar di halaman.
 * Satu headline besar, satu kalimat pendek, satu CTA underline.
 */
export default function CustomOrderSection() {
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useCharReveal(headlineRef);

  useGSAP(() => {
    if (!bodyRef.current) return;
    gsap.from(bodyRef.current.children, {
      opacity: 0,
      y: 16,
      duration: 0.9,
      stagger: 0.18,
      ease: "power2.out",
      scrollTrigger: {
        trigger: bodyRef.current,
        start: "top 80%",
      },
    });
  });

  return (
    <section id="pesanan" className={styles.section} aria-label="Pesanan Khusus">
      <div className={styles.container}>
        <h2
          ref={headlineRef}
          className={styles.headline}
          aria-label="Buat yang hanya ada satu"
        >
          BUAT YANG<br />HANYA ADA SATU.
        </h2>

        <div ref={bodyRef} className={styles.body}>
          <p className={styles.description}>
            Setiap karya khusus dimulai dari percakapan. Ceritakan apa yang ada di benak Anda —
            ukuran, material, fungsi, atau perasaan yang ingin Anda rasakan saat memegangnya.
            Pengrajin kami akan menerjemahkan itu ke dalam sebuah benda yang tidak ada duanya.
          </p>
          <Link href="#kontak" className={styles.cta}>
            Mulai Percakapan →
          </Link>
        </div>
      </div>
    </section>
  );
}
