"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

interface RevealWordProps {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  isGold: boolean;
}

function RevealWord({ word, progress, range, isGold }: RevealWordProps) {
  // Smoothly interpolate opacity and color based on container scroll progress
  const opacity = useTransform(progress, range, [0.12, 1]);
  const color = useTransform(
    progress,
    range,
    [
      "rgba(255, 255, 255, 0.12)",
      isGold ? "rgba(212, 175, 55, 1)" : "rgba(255, 255, 255, 1)"
    ]
  );

  return (
    <motion.span
      style={{ opacity, color }}
      className={`inline-block mr-3 select-none transition-shadow duration-300 ${
        isGold ? "italic font-normal text-gold" : "font-light"
      }`}
    >
      {word}
    </motion.span>
  );
}

export default function Manifesto() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll of the entire text container block
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end 0.55"],
  });

  const manifestoLines = [
    "WE DO NOT BUILD FOR THE MASSES.",
    "WE BUILD FOR THE IMAGINATION.",
    "AETHER IS NOT A MEANS OF TRANSPORTATION,",
    "IT IS A TRANSCENDENT STATEMENT OF ARCHITECTURE.",
    "EVERY CURVE COMPUTES MOTION; EVERY DETAIL HONORS ARTISTRY.",
    "THIS IS THE SILENT STORM."
  ];

  // Calculate total word count across all lines to set ranges
  const totalWords = manifestoLines.reduce(
    (acc, line) => acc + line.split(" ").length,
    0
  );

  // Helper tracker to assign global index to each word
  let globalWordIndex = 0;

  return (
    <section
      id="manifesto"
      className="relative min-h-[75vh] w-full flex flex-col items-center justify-center bg-obsidian-dark py-24 md:py-36 border-t border-obsidian-border"
    >
      <div className="max-w-4xl mx-auto px-6 text-center">
        {/* Eyebrow */}
        <motion.span
          className="text-xs tracking-[0.4em] text-gold/60 font-medium block mb-12"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          THE MANIFESTO
        </motion.span>

        {/* Big philosophy scroll-reveal text container */}
        <div ref={containerRef} className="space-y-4 md:space-y-6 flex flex-col items-center">
          {manifestoLines.map((line, lineIdx) => {
            const lineWords = line.split(" ");
            const isLineGold = line.includes("SILENT STORM") || line.includes("TRANSCENDENT STATEMENT");

            return (
              <p
                key={lineIdx}
                className="text-xl md:text-3xl lg:text-4xl font-serif tracking-wide leading-relaxed text-center flex flex-wrap justify-center"
              >
                {lineWords.map((word, wordIdx) => {
                  const currentIdx = globalWordIndex;
                  globalWordIndex += 1;

                  // Overlap the word transitions slightly (e.g. index to index + 2) for smooth flow
                  const start = currentIdx / totalWords;
                  const end = Math.min((currentIdx + 2.5) / totalWords, 1);

                  return (
                    <RevealWord
                      key={wordIdx}
                      word={word}
                      progress={scrollYProgress}
                      range={[start, end]}
                      isGold={isLineGold}
                    />
                  );
                })}
              </p>
            );
          })}
        </div>

        {/* Small detail label below */}
        <motion.div
          className="mt-20 flex items-center justify-center gap-4"
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 0.3, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          <div className="h-[1px] w-12 bg-white" />
          <span className="text-[10px] tracking-[0.3em] font-serif uppercase">ESTABLISHED 2026</span>
          <div className="h-[1px] w-12 bg-white" />
        </motion.div>
      </div>
    </section>
  );
}
