import { useMemo } from "react";
import { getLightTemperature, temperatureToColor } from "@/systems/lighting";

interface TimeOfDayResult {
  /** CSS color string for the light */
  color: string;
  /** Light intensity multiplier (0-1) */
  intensity: number;
  /** Gradient opacity */
  opacity: number;
  /** Period name for debugging */
  period: "morning" | "midday" | "evening" | "night";
}

/**
 * Returns light temperature values based on the visitor's local time.
 * Computed once on mount — the time of day doesn't change
 * during a typical page visit.
 */
export function useTimeOfDay(): TimeOfDayResult {
  return useMemo(() => {
    const hour = new Date().getHours();
    const temp = getLightTemperature(hour);
    const color = temperatureToColor(temp);

    let period: TimeOfDayResult["period"];
    if (hour >= 6 && hour < 10) period = "morning";
    else if (hour >= 10 && hour < 16) period = "midday";
    else if (hour >= 16 && hour < 20) period = "evening";
    else period = "night";

    return { color, intensity: temp.intensity, opacity: temp.opacity, period };
  }, []);
}
