"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

interface Hotspot {
  top: string;
  left: string;
  title: string;
  desc: string;
}

interface AngleData {
  id: string;
  label: string;
  image: string;
  hotspots: Hotspot[];
}

const angles: AngleData[] = [
  {
    id: "front",
    label: "01 / FRONT SHAPE",
    image: "/images/car_front.png",
    hotspots: [
      {
        top: "45%",
        left: "50%",
        title: "Monocoque Carbon Cowl",
        desc: "Constructed from racing-grade carbon fiber composite, integrating aerodynamic channels that guide air over the windshield for maximum downforce.",
      },
      {
        top: "55%",
        left: "22%",
        title: "Laser Matrix LED Signature",
        desc: "Razor-thin lighting design with dynamic sequential beam patterns, incorporating dedicated cooling ducts for the front brake package.",
      },
    ],
  },
  {
    id: "side",
    label: "02 / SILHOUETTE",
    image: "/images/car_side.png",
    hotspots: [
      {
        top: "70%",
        left: "24%",
        title: "Active Front Air Dam",
        desc: "Underbody flaps that adjust electronically in milliseconds to balance downforce and drag based on speed and drive modes.",
      },
      {
        top: "48%",
        left: "58%",
        title: "Vented Carbon Air Vent",
        desc: "Deep side-sculpted vents that capture high-velocity airflow to feed the electrical propulsion cooling systems.",
      },
    ],
  },
  {
    id: "rear",
    label: "03 / REAR WING",
    image: "/images/car_rear.png",
    hotspots: [
      {
        top: "32%",
        left: "50%",
        title: "Active Kinetic Spoiler",
        desc: "A hydraulic-actuated rear wing that alters angle and height dynamically, doubling as an air-brake under high-G deceleration.",
      },
      {
        top: "78%",
        left: "48%",
        title: "F1-Derived Venturi Diffuser",
        desc: "Deep carbon underbody channels that draw low-pressure air, sucking the vehicle to the tarmac without massive drag penalty.",
      },
    ],
  },
  {
    id: "detail",
    label: "04 / DETAILS",
    image: "/images/car_detail.png",
    hotspots: [
      {
        top: "48%",
        left: "55%",
        title: "10-Piston Carbon Ceramics",
        desc: "Bespoke high-performance calipers biting down on massive 420mm carbon-silicon carbide discs for immediate stopping power.",
      },
      {
        top: "22%",
        left: "38%",
        title: "Aerocarbon Alloy Hubs",
        desc: "Forged monoblock alloy structures layered with carbon aero plates, designed to evacuate hot air out from the brake calipers.",
      },
    ],
  },
];

export default function DesignShowcase() {
  const [selectedAngle, setSelectedAngle] = useState(angles[0]);
  const [activeHotspot, setActiveHotspot] = useState<Hotspot | null>(null);

  return (
    <section
      id="design"
      className="relative min-h-screen w-full bg-obsidian-medium py-24 md:py-32 border-t border-obsidian-border overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col justify-between h-full">
        {/* Header content */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-xs tracking-[0.4em] text-gold font-medium block mb-3">
              AESTHETICS & SHAPE
            </span>
            <h2 className="text-3xl md:text-5xl font-serif font-light text-white">
              Sculpted by <span className="italic font-normal text-gold">Wind</span>
            </h2>
          </div>
          <p className="max-w-md text-white/50 text-sm leading-relaxed font-light">
            Every crease and contour on AETHER serves an aerodynamic mandate. 
            Form does not follow function; they exist in seamless luxury synthesis.
          </p>
        </div>

        {/* Dynamic Angle Switcher Tabs */}
        <div className="flex flex-wrap gap-2 md:gap-4 mb-8 border-b border-white/5 pb-4">
          {angles.map((angle) => {
            const isActive = selectedAngle.id === angle.id;
            return (
              <button
                key={angle.id}
                onClick={() => {
                  setSelectedAngle(angle);
                  setActiveHotspot(null); // Reset hotspots on change
                }}
                className={`px-4 py-2.5 text-xs font-semibold tracking-[0.25em] transition-all duration-300 relative ${
                  isActive ? "text-gold" : "text-white/40 hover:text-white"
                }`}
              >
                {angle.label}
                {isActive && (
                  <motion.div
                    layoutId="activeAngleTab"
                    className="absolute bottom-0 left-0 w-full h-[1px] bg-gold"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Immersive Image Display with Hotspots */}
        <div className="relative aspect-[16/9] w-full bg-black/40 rounded-xl overflow-hidden border border-white/5 max-w-6xl mx-auto flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedAngle.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full h-full"
            >
              <Image
                src={selectedAngle.image}
                alt={`Aether Hypercar - ${selectedAngle.label}`}
                fill
                priority
                className="object-cover pointer-events-none"
              />

              {/* Dynamic Hotspot Markers */}
              {selectedAngle.hotspots.map((hotspot, idx) => (
                <div
                  key={idx}
                  className="absolute"
                  style={{ top: hotspot.top, left: hotspot.left }}
                >
                  <button
                    onMouseEnter={() => setActiveHotspot(hotspot)}
                    onMouseLeave={() => setActiveHotspot(null)}
                    onClick={() => setActiveHotspot(activeHotspot === hotspot ? null : hotspot)}
                    className="relative flex items-center justify-center w-8 h-8 group focus:outline-none z-10"
                    aria-label={`Hotspot details: ${hotspot.title}`}
                  >
                    {/* Ring aura */}
                    <span className="absolute inline-flex h-full w-full rounded-full bg-gold/30 opacity-75 animate-ping" />
                    {/* Inner glowing dot */}
                    <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-gold border border-white/40 shadow-glow" />
                  </button>

                  {/* Hotspot Floating Tooltip Popup */}
                  <AnimatePresence>
                    {activeHotspot === hotspot && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                        className="absolute bottom-10 left-1/2 -translate-x-1/2 w-64 md:w-80 p-5 rounded-lg glassmorphism-gold z-20 pointer-events-none"
                      >
                        <h4 className="text-sm font-serif font-bold text-gold tracking-wide mb-1.5 uppercase">
                          {hotspot.title}
                        </h4>
                        <p className="text-[11px] md:text-xs text-white/70 leading-relaxed font-light">
                          {hotspot.desc}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Helper instructions */}
        <div className="text-center mt-6 text-[10px] tracking-[0.3em] text-white/30">
          HOVER OR TAP ON PULSING GOLD DOTS TO REVEAL SPECIFICATIONS
        </div>
      </div>
    </section>
  );
}
