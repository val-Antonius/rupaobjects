"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { NavItem } from "@/types";
import styles from "./NavBar.module.css";

const navLinks: NavItem[] = [
  { label: "Koleksi", href: "#koleksi" },
  { label: "Pesanan Khusus", href: "#pesanan" },
  { label: "Tentang", href: "#tentang" },
];

const ctaLink: NavItem = { label: "Kontak →", href: "#kontak" };

/** Navigasi global — tipis, hampir tak terasa, sticky saat scroll */
export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      ref={navRef}
      className={`${styles.nav} ${scrolled ? styles.scrolled : ""}`}
      aria-label="Navigasi utama"
    >
      <div className={styles.inner}>
        <Link href="/" className={styles.brand} aria-label="Rupa Objects — Beranda">
          Rupa Objects
        </Link>
        <ul className={styles.links} role="list">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={styles.link}>
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href={ctaLink.href} className={`${styles.link} ${styles.cta}`}>
              {ctaLink.label}
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
