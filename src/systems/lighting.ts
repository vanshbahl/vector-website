/**
 * Vector Lighting System
 *
 * Calculates light properties based on mouse position and time of day.
 * The light is the primary Presence signal — the site responds to
 * the visitor's position even when they do nothing active.
 *
 * Philosophy: light should register the way natural light registers —
 * you feel it, you don't analyze it.
 */

/** Time-of-day periods with their light characteristics */
interface LightTemperature {
  /** Warm shift (positive = warm, negative = cool) */
  warmth: number;
  /** Light intensity multiplier (0-1) */
  intensity: number;
  /** Gradient opacity */
  opacity: number;
}

/**
 * Returns light temperature based on the visitor's local hour.
 * Morning: warm, gentle. Afternoon: bright, direct.
 * Evening: cool, soft. Night: intimate, warm.
 */
export function getLightTemperature(hour: number): LightTemperature {
  if (hour >= 6 && hour < 10) {
    // Morning — warm golden light
    return { warmth: 0.6, intensity: 0.7, opacity: 0.07 };
  }
  if (hour >= 10 && hour < 16) {
    // Midday — bright, neutral
    return { warmth: 0.3, intensity: 0.9, opacity: 0.08 };
  }
  if (hour >= 16 && hour < 20) {
    // Evening — cooling, softer
    return { warmth: -0.2, intensity: 0.6, opacity: 0.06 };
  }
  // Night — intimate, warm lamp-like
  return { warmth: 0.4, intensity: 0.4, opacity: 0.05 };
}

/**
 * Converts light temperature to a CSS-compatible color string.
 * Returns a warm or cool off-white for use in radial gradients.
 */
export function temperatureToColor(temp: LightTemperature): string {
  if (temp.warmth > 0.3) {
    // Warm light — yellowish white
    return `oklch(0.97 ${0.01 + temp.warmth * 0.01} 85)`;
  }
  if (temp.warmth < 0) {
    // Cool light — bluish white
    return `oklch(0.96 ${Math.abs(temp.warmth) * 0.015} 250)`;
  }
  // Neutral light
  return `oklch(0.97 0.005 70)`;
}

/**
 * Calculates ambient light drift position for the baseline animation.
 * Creates a very slow, organic figure-8-like drift pattern.
 * Used when the mouse is not active (touch devices, idle state).
 *
 * @param time - elapsed time in seconds
 * @returns normalized position { x: -1..1, y: -1..1 }
 */
export function getAmbientDriftPosition(time: number): { x: number; y: number } {
  const cycleA = time * 0.015; // ~67 second cycle
  const cycleB = time * 0.011; // ~91 second cycle

  return {
    x: Math.sin(cycleA) * 0.3 + Math.sin(cycleB * 1.3) * 0.2,
    y: Math.cos(cycleA * 0.7) * 0.25 + Math.cos(cycleB) * 0.15,
  };
}

/**
 * Builds the CSS radial gradient string for the light effect.
 *
 * @param centerX - normalized X position (0-1, where 0.5 = center)
 * @param centerY - normalized Y position (0-1, where 0.5 = center)
 * @param color - CSS color string for the light
 * @param opacity - gradient opacity (0-1)
 * @returns CSS radial-gradient string
 */
export function buildLightGradient(
  centerX: number,
  centerY: number,
  color: string,
  opacity: number,
): string {
  const x = (centerX * 100).toFixed(1);
  const y = (centerY * 100).toFixed(1);
  const pct = Math.round(opacity * 100);
  return `radial-gradient(ellipse 80% 70% at ${x}% ${y}%, color-mix(in oklch, ${color} ${pct}%, transparent) 0%, oklch(0.92 0.01 70 / 0) 70%)`;
}
