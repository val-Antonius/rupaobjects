"use client";

import Link from "next/link";
import { useRef } from "react";
import { useCharReveal } from "@/hooks/useCharReveal";
import styles from "./FooterGallery.module.css";

const navLinks = [
  { label: "Koleksi", href: "#koleksi" },
  { label: "Pengrajin", href: "#tentang" },
  { label: "Pesanan Khusus", href: "#pesanan" },
  { label: "Tentang", href: "#" },
];

const socials = ["Instagram", "Pinterest", "Behance"];

/** FooterGallery — Footer gelap multi-kolom dengan brand statement dan informasi navigasi */
export default function FooterGallery() {
  const statementRef = useRef<HTMLHeadingElement>(null);
  useCharReveal(statementRef);

  return (
    <footer id="kontak" className={styles.footer} aria-label="Footer">
      {/* Brand statement */}
      <div className={styles.statementRow}>
        <h2
          ref={statementRef}
          className={styles.statement}
          aria-label="Rupa Objects — Dibuat di Indonesia"
        >
          RUPA OBJECTS / DIBUAT DI INDONESIA
        </h2>
      </div>

      {/* Info grid — 4 columns */}
      <div className={styles.infoGrid}>
        {/* Col 1 — Brand description */}
        <div className={styles.col}>
          <p className={styles.brandDesc}>
            Kerajinan tangan Indonesia yang dibuat oleh pengrajin lokal dengan keahlian yang
            diwariskan. Setiap benda adalah karya, bukan produk.
          </p>
        </div>

        {/* Col 2 — Nav links */}
        <div className={styles.col}>
          <p className={styles.colLabel}>Navigasi</p>
          <ul className={styles.linkList} role="list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={styles.footerLink}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3 — Operational info */}
        <div className={styles.col}>
          <p className={styles.colLabel}>Informasi</p>
          <ul className={styles.infoList} role="list">
            <li>Respons WhatsApp: 09.00–17.00 WIB</li>
            <li>Pengiriman ke seluruh Indonesia</li>
            <li>Waktu proses custom: 3–6 minggu</li>
          </ul>
        </div>

        {/* Col 4 — Socials */}
        <div className={styles.col}>
          <p className={styles.colLabel}>Ikuti Kami</p>
          <ul className={styles.linkList} role="list">
            {socials.map((s) => (
              <li key={s}>
                <Link href="#" className={styles.footerLink}>
                  {s.toUpperCase()}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className={styles.bottomBar}>
        <p className={styles.copyright}>
          © {new Date().getFullYear()} Rupa Objects. Seluruh karya adalah milik pengrajin masing-masing.
        </p>
      </div>
    </footer>
  );
}
