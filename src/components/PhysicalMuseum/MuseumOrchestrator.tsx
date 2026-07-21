import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PhysicalArchway } from "./PhysicalArchway";
import { WebsiteLightSource } from "./WebsiteLightSource";
import { MuseumFloor } from "./MuseumFloor";
import { MuseumCeiling } from "./MuseumCeiling";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

/**
 * MuseumOrchestrator
 * 
 * Directs the massive, heavy techno-crane camera move through the physical space.
 * Introduces high GSAP scrub inertia for a realistic, physical feel.
 */
export function MuseumOrchestrator({ children }: { children?: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  // The destination light source is at -5000
  const destinationZ = -5000;

  // The structural pillars placed along the corridor.
  const archways = [
    { z: -1000 },
    { z: -2000 },
    { z: -3000 },
    { z: -4000 },
  ];

  useEffect(() => {
    if (!containerRef.current || !worldRef.current) return;

    if (reducedMotion) {
      // Instant arrival for accessibility
      gsap.set(worldRef.current, { z: Math.abs(destinationZ) });
      return;
    }

    const ctx = gsap.context(() => {
      // The master scroll timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=500%",
          // scrub: 3 adds massive physical inertia. 
          // The camera feels like it weighs tons. It takes time to accelerate and stop.
          scrub: 3, 
          pin: true,
          anticipatePin: 1,
        }
      });

      // The Camera Move
      tl.to(worldRef.current, {
        z: Math.abs(destinationZ), 
        // power4.inOut hits terminal velocity faster and takes much longer to decelerate,
        // perfectly simulating the mass of a multi-ton camera rig coming to a halt.
        ease: "power4.inOut", 
        duration: 1, 
      });
      
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div 
      ref={containerRef}
      className="w-full overflow-hidden relative"
      style={{ 
        height: "100vh",
        backgroundColor: "#000", // The absolute void outside the architecture
      }}
    >
      {/* 
        The Camera Lens 
      */}
      <div 
        className="w-full h-full"
        style={{ 
          perspective: "1200px", 
          transformStyle: "preserve-3d" 
        }}
      >
        {/* 
          The World (The physical room)
        */}
        <div 
          ref={worldRef}
          className="w-full h-full absolute inset-0"
          style={{ 
            transformStyle: "preserve-3d",
            willChange: "transform",
          }}
        >
          {/* Spatial Geometry */}
          <MuseumFloor />
          <MuseumCeiling />

          {/* The Light Source */}
          <WebsiteLightSource />

          {/* The Architecture */}
          {archways.map((arch, index) => (
            <PhysicalArchway 
              key={index} 
              zDepth={arch.z} 
            />
          ))}
        </div>
      </div>
      
      {/* Hidden slot for actual scrolling content post-crossing */}
      <div className="absolute inset-0 pointer-events-none z-50 flex items-end justify-center pb-12">
        {children}
      </div>
    </div>
  );
}
