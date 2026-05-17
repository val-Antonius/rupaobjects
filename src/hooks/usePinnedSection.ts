import { RefObject, useState } from "react";
import { useGSAP, ScrollTrigger } from "@/lib/gsap";

export function usePinnedSection(
  sectionRef: RefObject<HTMLElement | null>,
  totalItems: number
) {
  const [activeIndex, setActiveIndex] = useState(0);

  useGSAP(() => {
    if (!sectionRef.current) return;

    // Create a ScrollTrigger that pins the section and updates active index based on progress
    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top top",
      end: `+=${totalItems * 100}%`, // Scroll length depends on number of items
      pin: true,
      onUpdate: (self) => {
        // Calculate which item should be active
        // Subtract a tiny amount from 1 so progress exactly 1 doesn't go out of bounds
        const index = Math.floor(self.progress * 0.999 * totalItems);
        setActiveIndex(index);
      },
    });
  }, { scope: sectionRef, dependencies: [totalItems] });

  return { activeIndex };
}
