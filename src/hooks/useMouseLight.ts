import { useCallback, useEffect, useRef } from "react";
import { useMotionValue, useSpring } from "framer-motion";
import { LIGHT_SPRING } from "@/systems/motion";
import { getAmbientDriftPosition } from "@/systems/lighting";

interface MouseLightResult {
  /** Normalized X position (0-1) with spring damping */
  lightX: ReturnType<typeof useSpring>;
  /** Normalized Y position (0-1) with spring damping */
  lightY: ReturnType<typeof useSpring>;
  /** Whether mouse is actively being tracked */
  isActive: boolean;
}

/**
 * Tracks mouse position with heavy spring damping, outputting
 * normalized coordinates for driving the light gradient.
 *
 * On touch devices or when the mouse is inactive, falls back to
 * a gentle automated ambient drift.
 *
 * The spring physics create the "heavy, settled" feeling —
 * the light follows the mouse like something with real mass.
 */
export function useMouseLight(): MouseLightResult {
  const rawX = useMotionValue(0.5);
  const rawY = useMotionValue(0.5);
  const lightX = useSpring(rawX, LIGHT_SPRING);
  const lightY = useSpring(rawY, LIGHT_SPRING);
  const isActiveRef = useRef(false);
  const lastPointerTimeRef = useRef(0);
  const rafRef = useRef<number>(0);
  const startTimeRef = useRef(Date.now());

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      isActiveRef.current = true;
      lastPointerTimeRef.current = Date.now();

      const x = e.clientX / window.innerWidth;
      const y = e.clientY / window.innerHeight;

      // Map to a narrower range around center (0.35 - 0.65)
      // to keep light movement subtle
      rawX.set(0.35 + x * 0.3);
      rawY.set(0.3 + y * 0.4);
    },
    [rawX, rawY],
  );

  const handleMouseLeave = useCallback(() => {
    isActiveRef.current = false;
    lastPointerTimeRef.current = 0;
    // Slowly return to center
    rawX.set(0.5);
    rawY.set(0.45);
  }, [rawX, rawY]);

  // Ambient drift for touch devices / idle state
  useEffect(() => {
    let running = true;

    const drift = () => {
      if (!running) return;

      // Let the room slowly settle back into its ambient drift after a quiet
      // period. Presence should remain present without making the pointer the
      // permanent protagonist.
      const pointerIsQuiet =
        !lastPointerTimeRef.current || Date.now() - lastPointerTimeRef.current > 4500;

      if (pointerIsQuiet) {
        const elapsed = (Date.now() - startTimeRef.current) / 1000;
        const pos = getAmbientDriftPosition(elapsed);

        // Map -1..1 to 0.4..0.6 range (very subtle)
        rawX.set(0.5 + pos.x * 0.1);
        rawY.set(0.45 + pos.y * 0.1);
      }

      rafRef.current = requestAnimationFrame(drift);
    };

    rafRef.current = requestAnimationFrame(drift);

    return () => {
      running = false;
      cancelAnimationFrame(rafRef.current);
    };
  }, [rawX, rawY]);

  // Mouse event listeners
  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [handleMouseMove, handleMouseLeave]);

  return {
    lightX,
    lightY,
    isActive: isActiveRef.current,
  };
}
