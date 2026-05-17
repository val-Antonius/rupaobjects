import { RefObject, useState, useEffect } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

export function useCursorRing(cursorRef: RefObject<HTMLElement | null>) {
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    // Detect touch device
    const checkTouch = () => {
      setIsTouch("ontouchstart" in window || navigator.maxTouchPoints > 0);
    };
    checkTouch();
  }, []);

  useGSAP(() => {
    if (!cursorRef.current || isTouch) return;

    // QuickTo for smooth but laggy following
    const xTo = gsap.quickTo(cursorRef.current, "x", { duration: 0.6, ease: "power3" });
    const yTo = gsap.quickTo(cursorRef.current, "y", { duration: 0.6, ease: "power3" });

    const onMouseMove = (e: MouseEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };

    window.addEventListener("mousemove", onMouseMove);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, { dependencies: [isTouch] });

  return { isTouch };
}
