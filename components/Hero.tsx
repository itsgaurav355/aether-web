"use client";

import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  // Title mask animation parameters
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: "100%", opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 1.2,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-black">
      {/* Immersive background image with Ken Burns slow zoom effect */}
      <motion.div
        className="absolute inset-0 z-0"
        initial={{ scale: 1.15, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.7 }}
        transition={{ duration: 3, ease: "easeOut" }}
      >
        <Image
          src="/images/hero_car.png"
          alt="AETHER Electric Hypercar"
          fill
          priority
          className="object-cover object-center"
        />
      </motion.div>

      {/* Deep dark gradient overlay for optimal text readability */}
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-obsidian-dark via-obsidian-dark/40 to-black/60" />

      {/* Main hero copy overlay */}
      <div className="relative z-20 max-w-5xl mx-auto px-6 text-center flex flex-col items-center justify-center h-full pt-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-6"
        >
          {/* Eyebrow label */}
          <motion.span
            variants={itemVariants}
            className="text-xs md:text-sm tracking-[0.4em] font-medium text-gold-light"
          >
            A E T H E R &nbsp; D Y N A M I C S
          </motion.span>

          {/* Mask revealed Title */}
          <div className="overflow-hidden py-2">
            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-8xl lg:text-9xl font-serif font-light text-white leading-none tracking-tight"
            >
              Engineered
            </motion.h1>
          </div>
          
          <div className="overflow-hidden py-2 -mt-4 md:-mt-6">
            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-8xl lg:text-9xl font-serif font-light text-white leading-none tracking-tight"
            >
              <span className="italic font-normal text-gold">Beyond Reason</span>
            </motion.h1>
          </div>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="max-w-xl md:max-w-2xl text-sm md:text-lg text-white/60 tracking-wider font-light leading-relaxed mt-4"
          >
            The pinnacle of zero-emission flight on land. Two thousand horsepower. 
            Monocoque carbon architecture. Bespoke luxury, absolute control.
          </motion.p>

          {/* Call to Actions */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 mt-8"
          >
            <a
              href="#design"
              className="px-8 py-3.5 bg-gold hover:bg-gold-hover text-black rounded-full font-medium text-xs tracking-[0.2em] transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg shadow-gold/15"
            >
              EXPLORE SHAPE
            </a>
            <a
              href="#book"
              className="px-8 py-3.5 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-full font-medium text-xs tracking-[0.2em] transition-all duration-300 hover:scale-105 active:scale-95 backdrop-blur-sm"
            >
              RESERVE EXPERIENCE
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Pulsing Scroll Indicator */}
      <motion.div
        className="absolute bottom-10 z-20 flex flex-col items-center gap-2 cursor-pointer"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8, duration: 0.8 }}
      >
        <a href="#manifesto" className="flex flex-col items-center">
          <span className="text-[10px] tracking-[0.3em] text-white/40 mb-1">SCROLL TO DISCOVER</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="text-gold"
          >
            <ChevronDown size={20} />
          </motion.div>
        </a>
      </motion.div>
    </section>
  );
}
