/**
 * Vector Motion System
 *
 * Unified motion constants — single source of truth for all animation behavior.
 * Three registers: ambient (breathing), responsive (user-driven), narrative (storytelling).
 *
 * Philosophy: motion reveals intention, not capability.
 * Physics: suggestion of mass and deceleration, not simulation.
 */

/** Confident deceleration — fast attack, gentle settle. The default for everything. */
export const EASE_DEFAULT = [0.16, 1, 0.3, 1] as const;

/** Physical spring — slight overshoot. ONLY for press/release interactions. */
export const EASE_SPRING = [0.34, 1.56, 0.64, 1] as const;

/** Smooth deceleration for exit animations — things receding, not vanishing. */
export const EASE_OUT = [0.33, 1, 0.68, 1] as const;

/** Duration tiers in seconds (for GSAP and Framer Motion) */
export const DURATION = {
  /** Hover states, button presses, focus rings: 80-200ms */
  micro: 0.12,
  /** Quick UI feedback: 200ms */
  fast: 0.2,
  /** Panel reveals, content transitions: 400ms */
  standard: 0.4,
  /** Deliberate transitions: 600ms */
  slow: 0.6,
  /** Hero narrative moments: 800ms */
  narrative: 0.8,
  /** Hero load sequence only — never in regular UI: 1200ms */
  cinematic: 1.2,
} as const;

/**
 * Stagger timing for sequential reveals.
 * Max 5 items with stagger — beyond that, batch the rest.
 */
export const STAGGER = {
  /** Per-character in wordmark: 50ms */
  character: 0.05,
  /** Per-item in a list: 60ms */
  item: 0.06,
} as const;

/**
 * Damping factor for mouse-driven light position.
 * Lower = heavier, more settled. Higher = more responsive.
 * 0.04 feels like moving light through molasses — heavy, intentional.
 */
export const MOUSE_DAMPING = 0.04;

/**
 * Maximum pixel displacement of the light source from center.
 * Keeps the effect subtle — "microscopic rotation" territory.
 */
export const MOUSE_MAX_DISPLACEMENT = 20;

/**
 * Ambient light drift cycle duration in seconds.
 * How long it takes for the baseline light to complete one slow drift cycle.
 */
export const AMBIENT_CYCLE_DURATION = 40;

/** Framer Motion spring config for the presence light system. */
export const LIGHT_SPRING = {
  stiffness: 30,
  damping: 40,
  mass: 1.5,
} as const;

/** Framer Motion transition presets */
export const TRANSITIONS = {
  /** Default: confident deceleration */
  default: {
    duration: DURATION.standard,
    ease: EASE_DEFAULT,
  },
  /** Narrative: for hero-level moments */
  narrative: {
    duration: DURATION.narrative,
    ease: EASE_DEFAULT,
  },
  /** Spring: for interactive press/release */
  spring: {
    type: "spring" as const,
    stiffness: 300,
    damping: 25,
  },
} as const;
