"use client";

import { useRef, useEffect, useState } from "react";
import { useCursorRing } from "@/hooks/useCursorRing";
import styles from "./CursorRing.module.css";

/**
 * CursorRing — Custom cursor ring that follows the mouse with lerp lag.
 * Hidden on touch devices. Hidden until first mouse movement.
 */
export default function CursorRing() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const { isTouch } = useCursorRing(cursorRef);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isTouch || !cursorRef.current) return;
    const ring = cursorRef.current;

    // Only show cursor after first mouse move
    const onFirstMove = () => {
      setVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("a") || target.closest("button")) {
        ring.classList.add(styles.hoverAction);
        ring.classList.remove(styles.hoverView);
      } else if (target.closest('[data-cursor="view"]')) {
        ring.classList.add(styles.hoverView);
        ring.classList.remove(styles.hoverAction);
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("a") || target.closest("button")) {
        ring.classList.remove(styles.hoverAction);
      } else if (target.closest('[data-cursor="view"]')) {
        ring.classList.remove(styles.hoverView);
      }
    };

    window.addEventListener("mousemove", onFirstMove, { once: true });
    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseout", handleMouseOut);
    return () => {
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
    };
  }, [isTouch]);

  if (isTouch) return null;

  return (
    <div
      ref={cursorRef}
      className={styles.cursorRing}
      style={{ opacity: visible ? 1 : 0 }}
      aria-hidden="true"
    >
      <span className={styles.cursorText}>LIHAT</span>
    </div>
  );
}

