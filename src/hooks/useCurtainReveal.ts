import { RefObject } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

export function useCurtainReveal(
  containerRef: RefObject<HTMLElement | null>,
  imageRef: RefObject<HTMLElement | null>
) {
  useGSAP(() => {
    if (!containerRef.current || !imageRef.current) return;

    gsap.from(imageRef.current, {
      yPercent: 30,
      duration: 1.4,
      ease: "power3.out",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 80%",
      },
    });
  }, { scope: containerRef });
}
