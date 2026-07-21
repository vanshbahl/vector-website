import { motion } from "framer-motion";
import { DURATION, EASE_DEFAULT } from "@/systems/motion";

/**
 * HeroScrollIndicator
 *
 * A minimal, quiet scroll prompt:
 * - Thin vertical line (1px wide, 40px tall)
 * - A small dot (3px) that travels downward and resets on a loop
 * - Bottom-center of viewport
 * - Pure CSS animation — no JS needed for the dot travel
 *
 * Appears after a delay (the parent controls this via the `visible` prop).
 * Fades out when the user begins scrolling.
 */
interface HeroScrollIndicatorProps {
  visible: boolean;
  scrolled: boolean;
}

export function HeroScrollIndicator({
  visible,
  scrolled,
}: HeroScrollIndicatorProps) {
  const shouldShow = visible && !scrolled;

  return (
    <motion.div
      className="fixed bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      initial={{ opacity: 0 }}
      animate={{ opacity: shouldShow ? 1 : 0 }}
      transition={{
        duration: shouldShow ? DURATION.slow : DURATION.fast,
        ease: EASE_DEFAULT,
      }}
      style={{ zIndex: 10 }}
      aria-hidden="true"
    >
      {/* The line */}
      <div
        className="relative overflow-hidden"
        style={{
          width: 1,
          height: 40,
          backgroundColor: "var(--color-text-muted)",
          opacity: 0.4,
        }}
      >
        {/* The traveling dot */}
        <div
          className="absolute left-1/2 -translate-x-1/2 rounded-full"
          style={{
            width: 3,
            height: 3,
            backgroundColor: "var(--color-text-secondary)",
            animation: "scroll-dot-travel 2.5s cubic-bezier(0.16, 1, 0.3, 1) infinite",
          }}
        />
      </div>

      <style>{`
        @keyframes scroll-dot-travel {
          0% {
            top: 0;
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          80% {
            opacity: 1;
          }
          100% {
            top: calc(100% - 3px);
            opacity: 0;
          }
        }
      `}</style>
    </motion.div>
  );
}
