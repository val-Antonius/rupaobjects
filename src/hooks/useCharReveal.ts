import { RefObject, useEffect } from "react";
import { gsap } from "@/lib/gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface SplittingResult {
  chars: HTMLElement[];
}

interface SplittingOptions {
  target: Element;
  by: string;
}

/**
 * useCharReveal — Splits text into individual characters using the Splitting library
 * and reveals them with a GSAP stagger animation triggered on scroll.
 * Uses dynamic import to avoid SSR issues with Splitting.
 */
export function useCharReveal(ref: RefObject<HTMLElement | null>, options?: gsap.TweenVars) {
  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;

    let ctx: gsap.Context | null = null;

    // Dynamic import keeps Splitting off the server bundle
    import("splitting").then(({ default: Splitting }) => {
      const SplittingFn = Splitting as unknown as (opts: SplittingOptions) => SplittingResult[];
      const result = SplittingFn({ target: el, by: "chars" });
      const chars = result[0].chars;

      ctx = gsap.context(() => {
        const scrollTriggerOpts = (options?.scrollTrigger as Record<string, unknown>) ?? {};

        gsap.fromTo(
          chars,
          { yPercent: 100, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            stagger: 0.03,
            duration: 0.7,
            ease: "power2.out",
            ...options,
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              ...scrollTriggerOpts,
            },
          }
        );
      });
    });

    return () => {
      ctx?.revert();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
