import { useRef, useState, useEffect } from "react";
import { HeroAtmosphere } from "./HeroAtmosphere";
import { HeroWordmark, type HeroWordmarkHandle } from "./HeroWordmark";
import { HeroScrollIndicator } from "./HeroScrollIndicator";
import { HeroScrollTransition } from "./HeroScrollTransition";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Hero
 *
 * The orchestrator. Composes all hero sub-components and manages
 * the load sequence via a GSAP-driven timeline.
 *
 * Load sequence:
 * 1. Background material appears (instant — the surface IS the page)
 * 2. Light activates (atmosphere fades in over 1.5s via HeroAtmosphere)
 * 3. Wordmark reveals (light-sweep, ~800ms, staggered per character)
 * 4. Descriptor appears (opacity, 400ms, overlaps with wordmark tail)
 * 5. Scroll indicator appears (after ~2.5s total)
 * 6. Presence system is active (mouse light tracking running throughout)
 *
 * On prefers-reduced-motion:
 * - Steps 1-4 happen instantly (no animation)
 * - Presence system still works (it's environmental, not motion)
 *
 * The hero section is 100vh (the viewport). The scroll transition
 * section adds additional height for the walk-through effect.
 */
export function Hero() {
  const reducedMotion = useReducedMotion();
  const wordmarkRef = useRef<HeroWordmarkHandle>(null);
  const wordmarkContainerRef = useRef<HTMLDivElement>(null);
  const [indicatorVisible, setIndicatorVisible] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Run the load sequence
  useEffect(() => {
    let cancelled = false;
    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        window.setTimeout(resolve, ms);
      });

    const runSequence = async () => {
      if (reducedMotion) {
        // Instant reveal
        wordmarkRef.current?.reveal();
        setIndicatorVisible(true);
        return;
      }

      // Wait for fonts and initial render to settle
      await wait(260);
      if (cancelled) return;

      // Reveal the wordmark
      await wordmarkRef.current?.reveal();
      if (cancelled) return;

      // Show scroll indicator after a breathing pause
      await wait(900);
      if (!cancelled) setIndicatorVisible(true);
    };

    runSequence();
    return () => {
      cancelled = true;
    };
  }, [reducedMotion]);

  // Dismiss the prompt on the first physical movement of the page. This is
  // deliberately independent from the transition timeline so the prompt
  // never waits for a section boundary to enter the viewport.
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 1) setScrolled(true);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Atmospheric background — always present, fixed */}
      <HeroAtmosphere />

      {/* Hero viewport — the arrival space */}
      <section
        className="relative flex items-center justify-center"
        style={{
          height: "100svh",
          minHeight: "500px",
          maxHeight: "1200px",
          zIndex: 10,
        }}
        id="hero"
        aria-label="Vector — Digital Experience Studio"
      >
        {/* Wordmark container — this gets transformed by ScrollTrigger */}
        <div
          ref={wordmarkContainerRef}
          className="flex items-center justify-center w-full px-4"
          style={{
            willChange: "transform, opacity",
            position: "relative",
            zIndex: 10,
          }}
        >
          <HeroWordmark ref={wordmarkRef} />
        </div>
      </section>

      {/* Scroll indicator */}
      <HeroScrollIndicator visible={indicatorVisible} scrolled={scrolled} />

      {/* Scroll transition — the walk continues inside the same environment */}
      <HeroScrollTransition
        wordmarkContainerRef={wordmarkContainerRef}
      />
    </>
  );
}
