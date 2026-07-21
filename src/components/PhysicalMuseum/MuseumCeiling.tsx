import { forwardRef } from "react";
import "../../styles/materials.css";

/**
 * MuseumCeiling
 * 
 * A continuous physical plane extending the entire length of the corridor.
 * Dark, heavy, absorbs light.
 */
export const MuseumCeiling = forwardRef<HTMLDivElement, {}>(
  function MuseumCeiling(_props, ref) {
    return (
      <div
        ref={ref}
        className="absolute top-1/2 left-1/2 material-museum-ceiling"
        style={{
          width: "200vw", 
          height: "8000px", 
          // Center it, push into Z, move up to the lintel (-50vh), then lay flat.
          // Spans from Z=+1000 to Z=-7000.
          transform: `translate(-50%, -50%) translateZ(-3000px) translateY(-50vh) rotateX(-90deg)`,
          backfaceVisibility: "hidden",
        }}
      />
    );
  }
);
