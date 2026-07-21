import { useRef, useEffect, forwardRef, useImperativeHandle } from "react";
import gsap from "gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { DURATION, EASE_DEFAULT } from "@/systems/motion";

export interface HeroWordmarkHandle {
  /** Plays the wordmark reveal animation. Returns a promise that resolves when complete. */
  reveal: () => Promise<void>;
}

/**
 * HeroWordmark
 *
 * The "VECTOR" name as landmark + the descriptor beneath it.
 *
 * Reveal animation: Each character is revealed via clip-path, creating a
 * left-to-right light-sweep effect. As if the letters were always there
 * (carved into the wall) and a light is sweeping across to illuminate them.
 *
 * On prefers-reduced-motion: text appears instantly with no animation.
 */
export const HeroWordmark = forwardRef<HeroWordmarkHandle>(
  function HeroWordmark(_props, ref) {
    const reducedMotion = useReducedMotion();
    const containerRef = useRef<HTMLDivElement>(null);
    const wordmarkRef = useRef<HTMLDivElement>(null);
    const descriptorRef = useRef<HTMLDivElement>(null);
    const charsRef = useRef<HTMLSpanElement[]>([]);

    // Expose reveal method to parent
    useImperativeHandle(ref, () => ({
      reveal: async () => {
        if (reducedMotion) {
          // Instant reveal — no animation
          charsRef.current.forEach((char) => {
            char.style.clipPath = "inset(0 0% 0 0)";
            char.style.opacity = "1";
          });
          if (descriptorRef.current) {
            descriptorRef.current.style.opacity = "1";
          }
          return;
        }

        return new Promise<void>((resolve) => {
          const tl = gsap.timeline({
            onComplete: resolve,
            defaults: {
              ease: "power3.out",
            },
          });

          // Phase 1: Reveal characters with light-sweep clip-path
          tl.to(
            charsRef.current,
            {
              clipPath: "inset(0 0% 0 0)",
              opacity: 1,
              duration: DURATION.narrative,
              stagger: 0.06,
              ease: `cubic-bezier(${EASE_DEFAULT.join(",")})`,
            },
            0,
          );

          // Phase 2: Descriptor fades in after wordmark
          tl.to(
            descriptorRef.current,
            {
              opacity: 1,
              y: 0,
              duration: DURATION.standard,
              ease: `cubic-bezier(${EASE_DEFAULT.join(",")})`,
            },
            `-=${DURATION.standard * 0.5}`,
          );
        });
      },
    }));

    // Set initial hidden state
    useEffect(() => {
      if (reducedMotion) return;

      charsRef.current.forEach((char) => {
        gsap.set(char, {
          clipPath: "inset(0 100% 0 0)",
          opacity: 0,
        });
      });

      if (descriptorRef.current) {
        gsap.set(descriptorRef.current, {
          opacity: 0,
          y: 8,
        });
      }
    }, [reducedMotion]);

    const word = "VECTOR";

    return (
      <div
        ref={containerRef}
        className="relative flex flex-col items-center justify-center select-none"
        style={{ zIndex: 10 }}
      >
        {/* The Wordmark */}
        <div
          ref={wordmarkRef}
          className="type-display text-center"
          style={{
            fontSize: "clamp(3rem, 17vw, 22rem)",
            color: "var(--color-text-primary)",
            willChange: "transform, opacity",
          }}
          aria-label="Vector"
        >
          {word.split("").map((char, i) => (
            <span
              key={i}
              ref={(el) => {
                if (el) charsRef.current[i] = el;
              }}
              className="inline-block"
              style={{
                clipPath: reducedMotion ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)",
                opacity: reducedMotion ? 1 : 0,
              }}
              aria-hidden="true"
            >
              {char}
            </span>
          ))}
        </div>

        {/* The Descriptor */}
        <div
          ref={descriptorRef}
          className="type-descriptor text-center"
          style={{
            fontSize: "clamp(0.65rem, 1.2vw, 0.9rem)",
            color: "var(--color-text-secondary)",
            marginTop: "clamp(0.75rem, 2vw, 1.5rem)",
            opacity: reducedMotion ? 1 : 0,
          }}
        >
          Digital Experience Studio
        </div>
      </div>
    );
  },
);
