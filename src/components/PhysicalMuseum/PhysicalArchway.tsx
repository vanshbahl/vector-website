import { forwardRef } from "react";
import "../../styles/materials.css";

interface PhysicalArchwayProps {
  /** The depth position of this frame on the Z-axis */
  zDepth: number;
}

/**
 * PhysicalArchway
 * 
 * A monumental architectural frame built with true 3D geometry.
 * It consists of a silhouetted front face (backlit) and inner faces 
 * (the inside of the arch) that catch the light from the destination.
 */
export const PhysicalArchway = forwardRef<HTMLDivElement, PhysicalArchwayProps>(
  function PhysicalArchway({ zDepth }, ref) {
    const wallThickness = "100px";

    return (
      <div
        ref={ref}
        className="absolute top-1/2 left-1/2"
        style={{
          width: "400vw", // Massive outer bounds to prevent seeing edges
          height: "400vh", 
          transform: `translate(-50%, -50%) translateZ(${zDepth}px)`,
          transformStyle: "preserve-3d",
        }}
      >
        {/* The Front Face (Silhouette) */}
        <div
          className="absolute inset-0 material-silhouette-face"
          style={{
            borderWidth: "150vh 150vw", 
            // Pure ambient light. No specular highlights, no ambient occlusion.
            borderColor: "#050505", 
            borderStyle: "solid",
            backfaceVisibility: "hidden",
          }}
        />

        {/* Inner Faces */}
        {/* Left Inner Face: Faces Right (+X). N.L = 0. Pure ambient. */}
        <div
          className="absolute"
          style={{
            top: "150vh",
            bottom: "150vh",
            left: "150vw",
            width: wallThickness,
            transformOrigin: "left center",
            transform: "rotateY(90deg)",
            backgroundColor: "#050505",
            backfaceVisibility: "hidden",
          }}
        />
        
        {/* Right Inner Face: Faces Left (-X). N.L = 0.3. Catches directional light. */}
        <div
          className="absolute"
          style={{
            top: "150vh",
            bottom: "150vh",
            right: "150vw",
            width: wallThickness,
            transformOrigin: "right center",
            transform: "rotateY(-90deg)",
            backgroundColor: "#4c4c4c",
            backfaceVisibility: "hidden",
          }}
        />

        {/* Top Inner Face (Lintel): Faces Down (+Y). Catches directional light. */}
        <div
          className="absolute"
          style={{
            top: "150vh",
            left: "150vw",
            right: "150vw",
            height: wallThickness,
            transformOrigin: "top center",
            transform: "rotateX(-90deg)",
            backgroundColor: "#4c4c4c",
            backfaceVisibility: "hidden",
          }}
        />

        {/* Bottom Inner Face (Sill): Faces Up (-Y). N.L = 0. Pure ambient. */}
        <div
          className="absolute"
          style={{
            bottom: "150vh",
            left: "150vw",
            right: "150vw",
            height: wallThickness,
            transformOrigin: "bottom center",
            transform: "rotateX(90deg)",
            backgroundColor: "#050505",
            backfaceVisibility: "hidden",
          }}
        />
      </div>
    );
  }
);
