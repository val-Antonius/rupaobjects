"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@/lib/gsap";
import gsap from "gsap";
import ProcessStep from "@/components/ui/ProcessStep";
import styles from "./ProcessSection.module.css";

const steps = [
  {
    number: "01",
    title: "Pilih & Konsultasi",
    description:
      "Temukan karya yang tepat dari koleksi kami, atau ceritakan apa yang ada di benak Anda. Kami akan membantu menerjemahkan ide menjadi sebuah brief yang bisa dikerjakan pengrajin.",
  },
  {
    number: "02",
    title: "Dibuat oleh Tangan",
    description:
      "Pengrajin mengerjakan pesanan Anda menggunakan teknik yang sama selama puluhan tahun. Tidak ada mesin, tidak ada jalan pintas. Setiap benda membutuhkan waktunya sendiri.",
  },
  {
    number: "03",
    title: "Dikemas & Dikirim",
    description:
      "Setiap benda dikemas sebagai hadiah — siap untuk tiba dengan baik di tangan Anda. Kami menggunakan material kemasan alami yang dapat didaur ulang.",
  },
];

/** ProcessSection — dua kolom: label vertikal di kiri, langkah proses di kanan */
export default function ProcessSection() {
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!imageRef.current) return;
    gsap.from(imageRef.current, {
      opacity: 0,
      x: 40,
      duration: 1.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: imageRef.current,
        start: "top 80%",
      },
    });
  });

  return (
    <section className={styles.section} aria-label="Proses & Material">
      <div className={styles.container}>
        {/* Grid dua kolom: label sempit + konten lebar */}
        <div className={styles.grid}>
          {/* Kolom kiri — label vertikal */}
          <div className={styles.labelCol}>
            <span className={styles.verticalLabel}>Proses</span>
          </div>

          {/* Kolom kanan — konten */}
          <div ref={contentRef} className={styles.contentCol}>
            <h2 className={styles.sectionTitle}>CARA KAMI BEKERJA</h2>

            <div className={styles.steps}>
              {steps.map((step) => (
                <ProcessStep
                  key={step.number}
                  number={step.number}
                  title={step.title}
                  description={step.description}
                />
              ))}
            </div>

            {/* Gambar editorial proses kerja */}
            <div
              ref={imageRef}
              className={styles.editorialImage}
            >
              <Image
                src="/images/process-editorial.jpg"
                alt="Seorang pengrajin sedang mengerjakan karya dengan tangan"
                fill
                className={styles.editorialImg}
                sizes="100vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
