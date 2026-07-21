import { forwardRef } from "react";
import "../../styles/materials.css";

/**
 * MuseumFloor
 * 
 * A continuous physical plane extending the entire length of the corridor.
 * Polished concrete that reflects the single light source.
 */
export const MuseumFloor = forwardRef<HTMLDivElement, {}>(
  function MuseumFloor(_props, ref) {
    return (
      <div
        ref={ref}
        className="absolute top-1/2 left-1/2 material-polished-floor"
        style={{
          width: "200vw",
          height: "8000px", 
          // Center it, push into Z, move down to the sill (50vh), then lay flat.
          // Spans from Z=+1000 to Z=-7000.
          transform: `translate(-50%, -50%) translateZ(-3000px) translateY(50vh) rotateX(90deg)`,
          backfaceVisibility: "hidden",
        }}
      />
    );
  }
);
