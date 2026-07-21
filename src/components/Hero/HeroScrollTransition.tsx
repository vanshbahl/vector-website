import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

/**
 * HeroScrollTransition
 *
 * Manages the scroll-driven transition from hero into the first content.
 * 
 * The creative direction says: "The transition is a walk, not a cut."
 * The visitor should feel like they move THROUGH the hero, not past it.
 *
 * Implementation:
 * - The transition observes the hero's first 100vh of native scroll travel
 * - As the user scrolls, the wordmark scales up and translates upward
 *   (walking under a sign)
 * - The atmosphere subtly darkens (walking deeper into the space)
 * - A thin horizontal threshold line appears and grows
 * - The first content section emerges from "depth" (scale + opacity)
 *
 * All animations are scroll-driven via GSAP ScrollTrigger.
 * No scroll hijacking — native scroll, we just respond to it.
 */
interface HeroScrollTransitionProps {
  /** Ref to the pinned wordmark container */
  wordmarkContainerRef: React.RefObject<HTMLDivElement | null>;
}

export function HeroScrollTransition({
  wordmarkContainerRef,
}: HeroScrollTransitionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const thresholdLineRef = useRef<HTMLDivElement>(null);
  const darkOverlayRef = useRef<HTMLDivElement>(null);
  const contentRevealRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!sectionRef.current || !wordmarkContainerRef.current) return;

    const ctx = gsap.context(() => {
      // Keep a trigger for the transition's initial state. The prompt itself
      // is dismissed by Hero on the first pixel of native scroll.
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "top top-=1",
      });

      if (reducedMotion) {
        // Reduced motion: simple opacity transitions, no scale/transform
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top top",
          end: "50% top",
          scrub: 0.5,
          onUpdate: (self) => {
            const progress = self.progress;
            if (wordmarkContainerRef.current) {
              wordmarkContainerRef.current.style.opacity = String(
                1 - progress,
              );
            }
            if (contentRevealRef.current) {
              contentRevealRef.current.style.opacity = String(
                Math.max(0, (progress - 0.5) * 2),
              );
            }
          },
        });
        return;
      }

      // Main scroll timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "top top",
          scrub: 1.2,
          pin: false,
        },
      });

      // Wordmark: scale up + translate up + fade (walking under the sign)
      tl.to(
        wordmarkContainerRef.current,
        {
          scale: 1.25,
          y: "-30vh",
          opacity: 0,
          ease: "none",
          duration: 1,
        },
        0,
      );

      // Atmosphere darkens (walking deeper into the space)
      tl.to(
        darkOverlayRef.current,
        {
          opacity: 0.15,
          ease: "none",
          duration: 1,
        },
        0,
      );

      // Threshold line appears and grows
      tl.fromTo(
        thresholdLineRef.current,
        {
          scaleX: 0,
          opacity: 0,
        },
        {
          scaleX: 1,
          opacity: 1,
          ease: "none",
          duration: 0.4,
        },
        0.3,
      );

      // Threshold line fades as we pass it
      tl.to(
        thresholdLineRef.current,
        {
          opacity: 0,
          y: -40,
          ease: "none",
          duration: 0.3,
        },
        0.7,
      );

      // There is intentionally no content reveal here. The first scroll is
      // the transition: the hero remains the only authored space in this
      // phase, so it feels like moving through one room rather than entering
      // a second section.
    }, sectionRef);

    return () => ctx.revert();
  }, [wordmarkContainerRef, reducedMotion]);

  return (
    <div ref={sectionRef} className="relative" style={{ height: "100vh" }}>
      {/* Dark overlay — atmosphere deepening on scroll */}
      <div
        ref={darkOverlayRef}
        className="fixed inset-0 pointer-events-none"
        style={{
          backgroundColor: "var(--color-surface-deep)",
          opacity: 0,
          zIndex: 3,
        }}
      />

      {/* Threshold line — the spatial boundary */}
      <div
        ref={thresholdLineRef}
        className="fixed left-0 right-0 pointer-events-none"
        style={{
          top: "50%",
          height: 1,
          backgroundColor: "var(--color-text-muted)",
          opacity: 0,
          transformOrigin: "center",
          zIndex: 11,
        }}
      />

      <div ref={contentRevealRef} aria-hidden="true" />
    </div>
  );
}
