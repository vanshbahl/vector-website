import { useEffect, useRef, type CSSProperties } from "react";
import { motion, useMotionValueEvent } from "framer-motion";
import { useMouseLight } from "@/hooks/useMouseLight";
import { useTimeOfDay } from "@/hooks/useTimeOfDay";
import { buildLightGradient } from "@/systems/lighting";

/**
 * HeroAtmosphere
 *
 * The background environment that makes the viewport feel like a space.
 * Responsible for:
 * - Base warm concrete surface color
 * - SVG noise texture overlay (matte material feel)
 * - Mouse-driven light gradient (Presence system)
 * - Time-of-day light temperature
 * - Ambient drift when mouse is inactive
 *
 * All effects are GPU-composited. No reflows.
 * The gradient is updated via direct style mutation on rAF.
 */
export function HeroAtmosphere() {
  const { lightX, lightY } = useMouseLight();
  const timeOfDay = useTimeOfDay();
  const lightLayerRef = useRef<HTMLDivElement>(null);

  // Update light gradient position via motion value subscription
  // This avoids React re-renders — direct DOM mutation for 60fps
  useMotionValueEvent(lightX, "change", (x) => {
    const y = lightY.get();
    if (lightLayerRef.current) {
      lightLayerRef.current.style.background = buildLightGradient(
        x,
        y,
        timeOfDay.color,
        timeOfDay.opacity,
      );
    }
  });

  useMotionValueEvent(lightY, "change", (y) => {
    const x = lightX.get();
    if (lightLayerRef.current) {
      lightLayerRef.current.style.background = buildLightGradient(
        x,
        y,
        timeOfDay.color,
        timeOfDay.opacity,
      );
    }
  });

  // Set initial light position
  useEffect(() => {
    if (lightLayerRef.current) {
      lightLayerRef.current.style.background = buildLightGradient(
        0.5,
        0.45,
        timeOfDay.color,
        timeOfDay.opacity,
      );
    }
  }, [timeOfDay]);

  return (
    <>
      {/* Base surface — warm concrete */}
      <div
        className="fixed inset-0"
        style={{
          backgroundColor: "var(--color-surface-primary)",
          zIndex: 0,
        }}
      />

      {/* A broad, static material falloff keeps the surface from reading as a
          flat fill while leaving the visitor-driven light as the only active
          focal point. */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          zIndex: 1,
          background:
            "radial-gradient(ellipse 90% 72% at 50% 38%, oklch(0.96 0.008 70 / 0.34) 0%, oklch(0.92 0.01 70 / 0) 72%), linear-gradient(115deg, oklch(0.15 0.015 260 / 0.035), transparent 34%, oklch(0.15 0.015 260 / 0.025))",
        }}
      />

      {/* Light gradient layer — driven by mouse Presence */}
      <motion.div
        ref={lightLayerRef}
        className="fixed inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        style={{ zIndex: 1 }}
      />

      {/* Noise texture — matte material feel */}
      <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 2 }}>
        <NoiseTexture />
      </div>

      {/* Subtle floor gradient — implies a horizontal surface */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          zIndex: 1,
          background:
            "linear-gradient(to bottom, transparent 48%, oklch(0.15 0.015 260 / 0.025) 78%, oklch(0.15 0.015 260 / 0.075) 100%)",
        }}
      />
    </>
  );
}

/**
 * SVG noise filter for matte material texture.
 * Uses feTurbulence for organic noise, kept at very low opacity.
 */
function NoiseTexture() {
  const style: CSSProperties = {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    opacity: 0.03,
    mixBlendMode: "multiply",
  };

  return (
    <svg style={style} aria-hidden="true">
      <filter id="vector-noise">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.65"
          numOctaves="4"
          stitchTiles="stitch"
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#vector-noise)" />
    </svg>
  );
}
