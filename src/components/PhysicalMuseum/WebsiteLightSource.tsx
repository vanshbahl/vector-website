import { forwardRef } from "react";
import "../../styles/materials.css";

/**
 * WebsiteLightSource
 * 
 * The destination environment (The Bright White Void).
 * Strict physical hierarchy: Geometry -> Emissive Material. No volumetric fog.
 */
export const WebsiteLightSource = forwardRef<HTMLDivElement, {}>(
  function WebsiteLightSource(_props, ref) {
    return (
      <div
        ref={ref}
        className="absolute top-1/2 left-1/2 material-bright-source flex items-center justify-center overflow-hidden"
        style={{
          // Pushed far back into Z-space.
          transform: "translate(-50%, -50%) translateZ(-5000px)",
          // Massively scaled so we don't see the edges of the "room"
          width: "200vw",
          height: "200vh",
        }}
      >
        <div className="flex flex-col items-center">
          <h1 
            className="type-display"
            style={{
              fontSize: "clamp(4rem, 12vw, 15rem)",
              color: "var(--color-void-text)",
              letterSpacing: "-0.04em",
              lineHeight: 0.9,
            }}
          >
            VECTOR
          </h1>
          <p 
            className="type-descriptor mt-4 md:mt-8"
            style={{ color: "var(--color-void-text)", opacity: 0.6 }}
          >
            Digital Experience Studio
          </p>
        </div>
      </div>
    );
  }
);
