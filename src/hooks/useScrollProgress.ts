import { useEffect, useState, useRef, type RefObject } from "react";

/**
 * Returns normalized scroll progress (0–1) for a given element.
 * Uses IntersectionObserver for visibility + scroll listener for progress.
 * No scroll hijacking — purely observational.
 *
 * @param ref - ref to the element to track
 * @param offset - additional scroll travel beyond the element height (in vh)
 */
export function useScrollProgress(
  ref: RefObject<HTMLElement | null>,
  offset: number = 0,
): number {
  const [progress, setProgress] = useState(0);
  const isVisibleRef = useRef(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    // Track visibility to avoid unnecessary scroll calculations
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry) {
          isVisibleRef.current = entry.isIntersecting;
        }
      },
      { threshold: 0 },
    );

    observer.observe(element);

    const handleScroll = () => {
      if (!isVisibleRef.current) return;

      const rect = element.getBoundingClientRect();
      const elementHeight = rect.height;
      const totalTravel = elementHeight + (window.innerHeight * offset) / 100;

      // Progress: 0 when element top is at viewport top,
      // 1 when we've scrolled past the total travel distance
      const scrolled = -rect.top;
      const normalized = Math.max(0, Math.min(1, scrolled / totalTravel));

      setProgress(normalized);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial position

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, [ref, offset]);

  return progress;
}
