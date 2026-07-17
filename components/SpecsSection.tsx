"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";

interface CounterProps {
  value: number;
  decimals?: number;
  suffix?: string;
}

function AnimatedCounter({ value, decimals = 0, suffix = "" }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 1800; // 1.8 seconds duration
    const startTime = performance.now();

    const updateCounter = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing: easeOutCubic
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const currentVal = start + easeProgress * (value - start);

      setCount(currentVal);

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        setCount(value);
      }
    };

    requestAnimationFrame(updateCounter);
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {count.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export default function SpecsSection() {
  const sectionRef = useRef(null);
  const isSectionInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const specItems = [
    {
      value: 1.85,
      decimals: 2,
      suffix: "s",
      label: "0 - 100 KM/H",
      desc: "Accelerating past the limits of gravity with instant quad-motor torque vectoring.",
    },
    {
      value: 2000,
      decimals: 0,
      suffix: " HP",
      label: "TOTAL POWER",
      desc: "Pure, zero-emission electronic propulsion channeled through an active liquid-cooled cell.",
    },
    {
      value: 412,
      decimals: 0,
      suffix: " KM/H",
      label: "MAX SPEED",
      desc: "Aerodynamically stabilized peak speed matching executive jet velocity.",
    },
    {
      value: 650,
      decimals: 0,
      suffix: " KM",
      label: "WLTP RANGE",
      desc: "Ultra-fast charging architecture replenishing 80% range in just 12 minutes.",
    },
  ];

  return (
    <section
      id="performance"
      ref={sectionRef}
      className="relative min-h-screen w-full bg-obsidian-dark py-24 md:py-32 flex flex-col justify-center overflow-hidden border-t border-obsidian-border"
    >
      {/* Background Image action shot with deep black overlay */}
      <div className="absolute inset-0 z-0 opacity-15">
        <Image
          src="/images/gallery_mountain.png"
          alt="Aether Hypercar Specs Background"
          fill
          className="object-cover object-center grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian-dark via-transparent to-obsidian-dark" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full">
        {/* Title */}
        <div className="mb-20 text-center md:text-left">
          <span className="text-xs tracking-[0.4em] text-gold font-medium block mb-3">
            TECHNICAL ATTRIBUTES
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-light text-white leading-tight">
            Performance <span className="italic font-normal text-gold">Without Boundary</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Stats blocks */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-12">
            {specItems.map((spec, idx) => (
              <motion.div
                key={idx}
                className="p-8 rounded-xl border border-white/5 bg-obsidian-light/40 backdrop-blur-md flex flex-col gap-3 group hover:border-gold/30 transition-all duration-500"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 * idx, duration: 0.8, ease: "easeOut" }}
              >
                <span className="text-[10px] tracking-[0.3em] text-white/40 font-medium group-hover:text-gold transition-colors duration-300">
                  {spec.label}
                </span>
                <span className="text-4xl md:text-5xl font-serif text-white font-light">
                  <AnimatedCounter
                    value={spec.value}
                    decimals={spec.decimals}
                    suffix={spec.suffix}
                  />
                </span>
                <p className="text-xs text-white/50 leading-relaxed font-light mt-1">
                  {spec.desc}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Speedometer Graphics Visualizer */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
            <motion.div
              className="relative w-72 h-72 md:w-96 md:h-96"
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              {/* Semi-circular gauge SVG */}
              <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 100 100">
                {/* Background track */}
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  stroke="rgba(255, 255, 255, 0.03)"
                  strokeWidth="4"
                  fill="none"
                  strokeDasharray="264"
                  strokeDashoffset="66" // Half circle
                  strokeLinecap="round"
                />
                {/* Gold glowing bar animated on scroll view */}
                <motion.circle
                  cx="50"
                  cy="50"
                  r="42"
                  stroke="#D4AF37"
                  strokeWidth="4.5"
                  fill="none"
                  strokeDasharray="264"
                  initial={{ strokeDashoffset: 264 }}
                  animate={isSectionInView ? { strokeDashoffset: 90 } : {}}
                  transition={{ duration: 2.2, ease: "easeInOut" }}
                  strokeLinecap="round"
                />
              </svg>

              {/* Digital Speed Counter Center */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-[10px] tracking-[0.4em] text-white/30 uppercase mb-2">SYSTEM READY</span>
                <h3 className="text-6xl font-serif font-light text-white tracking-tight flex items-baseline">
                  <AnimatedCounter value={412} />
                  <span className="text-xs font-sans text-gold tracking-widest ml-1 font-semibold">KM/H</span>
                </h3>
                <span className="text-[10px] tracking-[0.2em] text-white/50 mt-2 font-medium">TOP SPEED STABILITY</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
