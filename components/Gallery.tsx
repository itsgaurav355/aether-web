"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface GalleryImage {
  src: string;
  alt: string;
  location: string;
  category: string;
  cols: string; // Tailwind grid span classes
}

const images: GalleryImage[] = [
  {
    src: "/images/gallery_monaco.png",
    alt: "AETHER at Monaco Harbor twilight",
    location: "MONACO BAY / TWILIGHT",
    category: "EXTERIOR",
    cols: "md:col-span-8",
  },
  {
    src: "/images/car_side.png",
    alt: "AETHER aerodynamic profile silhouette",
    location: "DESIGN CENTER / BASEL",
    category: "SILHOUETTE",
    cols: "md:col-span-4",
  },
  {
    src: "/images/car_front.png",
    alt: "AETHER laser headlights signature close-up",
    location: "PHOTOMETRIC LABORATORY",
    category: "LIGHTING",
    cols: "md:col-span-4",
  },
  {
    src: "/images/gallery_mountain.png",
    alt: "AETHER high speed mountain curving sunset",
    location: "STELVIO PASS / IN MOTION",
    category: "PERFORMANCE",
    cols: "md:col-span-8",
  },
  {
    src: "/images/car_interior.png",
    alt: "AETHER cockpit premium Tuscan leather",
    location: "SADDLERY COMPARTMENT",
    category: "CRAFT",
    cols: "md:col-span-6",
  },
  {
    src: "/images/car_rear.png",
    alt: "AETHER active wing spoiler and diffuser",
    location: "CLIMATIC WIND TUNNEL",
    category: "AERODYNAMICS",
    cols: "md:col-span-6",
  },
];

export default function Gallery() {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  // Handle keyboard events inside Lightbox
  useEffect(() => {
    if (selectedIdx === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIdx(null);
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIdx]);

  const handleNext = () => {
    if (selectedIdx === null) return;
    setSelectedIdx((prevIdx) => (prevIdx !== null && prevIdx < images.length - 1 ? prevIdx + 1 : 0));
  };

  const handlePrev = () => {
    if (selectedIdx === null) return;
    setSelectedIdx((prevIdx) => (prevIdx !== null && prevIdx > 0 ? prevIdx - 1 : images.length - 1));
  };

  return (
    <section
      id="gallery"
      className="relative w-full bg-obsidian-dark py-24 md:py-32 border-t border-obsidian-border"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-xs tracking-[0.4em] text-gold font-medium block mb-3">
              VISUAL CHRONICLES
            </span>
            <h2 className="text-3xl md:text-5xl font-serif font-light text-white">
              The Gallery <span className="italic font-normal text-gold">of Art</span>
            </h2>
          </div>
          <p className="max-w-sm text-white/50 text-xs leading-relaxed font-light">
            Capture logs of AETHER in design showrooms, aerodynamic wind-tunnels, 
            and cruising environments around the world.
          </p>
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {images.map((image, idx) => (
            <motion.div
              key={idx}
              className={`relative group overflow-hidden rounded-xl border border-white/5 bg-obsidian-light aspect-[16/10] cursor-pointer ${image.cols}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: 0.1 * idx, duration: 0.8, ease: "easeOut" }}
              onClick={() => setSelectedIdx(idx)}
            >
              {/* Image */}
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Grid Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 z-10">
                <span className="text-[10px] tracking-[0.3em] text-gold font-semibold uppercase mb-1">
                  {image.category}
                </span>
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-serif font-light text-white tracking-wide">
                    {image.location}
                  </h3>
                  <div className="p-2 rounded-full bg-gold/15 text-gold border border-gold/20">
                    <Maximize2 size={14} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal Overlay */}
      <AnimatePresence>
        {selectedIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4 md:p-8"
          >
            {/* Close trigger boundary */}
            <div className="absolute inset-0 cursor-zoom-out" onClick={() => setSelectedIdx(null)} />

            {/* Lightbox Content Wrap */}
            <div className="relative w-full max-w-5xl h-[70vh] md:h-[80vh] flex flex-col items-center justify-center z-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedIdx}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                  className="relative w-full h-full rounded-xl overflow-hidden border border-white/10"
                >
                  <Image
                    src={images[selectedIdx].src}
                    alt={images[selectedIdx].alt}
                    fill
                    priority
                    className="object-contain"
                  />
                  {/* Floating description block at the bottom */}
                  <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/90 to-transparent p-6 pt-12 text-center">
                    <span className="text-[9px] tracking-[0.3em] text-gold font-bold uppercase block mb-1">
                      {images[selectedIdx].category}
                    </span>
                    <h3 className="text-base md:text-lg font-serif font-light text-white tracking-wide">
                      {images[selectedIdx].location}
                    </h3>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Navigation controls */}
              <button
                onClick={handlePrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/5 border border-white/10 text-white/70 hover:text-gold hover:bg-white/10 transition-all duration-200 focus:outline-none"
                aria-label="Previous image"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={handleNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/5 border border-white/10 text-white/70 hover:text-gold hover:bg-white/10 transition-all duration-200 focus:outline-none"
                aria-label="Next image"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            {/* Top Close Button & Counter */}
            <div className="absolute top-6 left-6 md:left-12 text-[10px] tracking-[0.3em] text-white/40 z-20">
              {selectedIdx + 1} / {images.length}
            </div>
            <button
              onClick={() => setSelectedIdx(null)}
              className="absolute top-6 right-6 md:right-12 p-2.5 rounded-full bg-white/5 border border-white/10 text-white/70 hover:text-gold hover:bg-white/10 transition-all duration-200 z-20"
              aria-label="Close Lightbox"
            >
              <X size={20} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
