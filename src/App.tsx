import { MuseumOrchestrator } from "@/components/PhysicalMuseum/MuseumOrchestrator";

/**
 * Vector Website — App Shell
 *
 * The entrance to Vector is The Physical Museum.
 * A 3D architectural corridor engineered with physical lighting,
 * material reflections, and heavy camera inertia.
 */
export default function App() {
  return (
    <main>
      <MuseumOrchestrator>
        {/* Placeholder instruction for the user */}
        <p 
          className="type-descriptor" 
          style={{ 
            color: "rgba(255,255,255,0.3)",
            opacity: 0,
            animation: "fade-in 1s ease forwards 2s" // Fades in late
          }}
        >
          [ Scroll to explore the space ]
        </p>
      </MuseumOrchestrator>
      
      {/* 
        A massive placeholder section to provide enough scroll height 
        so the GSAP pinned animation has room to run its 500vh crossing.
        In a real build, this would be the actual bright white website content 
        flowing seamlessly down.
      */}
      <div 
        className="w-full flex items-center justify-center relative" 
        style={{ 
          height: "200vh", 
          zIndex: 10,
          background: "var(--color-void-bright)", 
        }}
      >
        <p className="type-descriptor" style={{ color: "var(--color-void-text)" }}>
          001 — The Interior Layout
        </p>
      </div>

      <style>{`
        @keyframes fade-in {
          to { opacity: 1; }
        }
      `}</style>
    </main>
  );
}
