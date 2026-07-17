"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const items = [
  {
    image: "/images/car_interior.png",
    eyebrow: "MATERIAL DUALISM",
    title: "The Cockpit Sanctuary",
    desc: "Every touchpoint inside the cockpit is hand-formed. We merge structural exposed pre-preg carbon fiber with custom Tuscan aniline leather, selected by hand for its natural breathability and grain symmetry. No synthetic dyes are used; each piece of leather is tanned with organic chestnut extracts to guarantee a bespoke scent and durable matte finish.",
    alignLeft: true,
  },
  {
    image: "/images/car_detail.png",
    eyebrow: "STRUCTURAL PURITY",
    title: "Titanium & Monocoque Mesh",
    desc: "Beneath the outer paint sits a solid weave monocoque tub. Weighing only 86 kilograms, it delivers a torsional rigidity rating matching championship racing machines. Crucial load-bearing subframes are milled from unified blocks of Grade 5 titanium, eliminating structural joints and preventing fatigue over decades of performance drive cycles.",
    alignLeft: false,
  },
];

export default function Craftsmanship() {
  return (
    <section
      id="craftsmanship"
      className="relative w-full bg-obsidian-medium py-24 md:py-32 border-t border-obsidian-border overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-24 text-center">
          <span className="text-xs tracking-[0.4em] text-gold font-medium block mb-3">
            ARTISANAL CRAFT
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-light text-white">
            Bespoke <span className="italic font-normal text-gold">Engineering</span>
          </h2>
          <div className="h-[1px] w-24 bg-gold/30 mx-auto mt-6" />
        </div>

        {/* Alternating Row Lists */}
        <div className="space-y-24 md:space-y-36">
          {items.map((item, idx) => (
            <div
              key={idx}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-16 items-center`}
            >
              {/* Image box */}
              <motion.div
                className={`lg:col-span-6 relative aspect-[4/3] rounded-xl overflow-hidden border border-white/5 ${
                  item.alignLeft ? "lg:order-1" : "lg:order-2"
                }`}
                initial={{ opacity: 0, x: item.alignLeft ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </motion.div>

              {/* Text box */}
              <motion.div
                className={`lg:col-span-6 flex flex-col gap-4 justify-center ${
                  item.alignLeft ? "lg:order-2" : "lg:order-1"
                }`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
              >
                <span className="text-xs tracking-[0.3em] text-gold font-medium">
                  {item.eyebrow}
                </span>
                <h3 className="text-2xl md:text-3xl font-serif font-light text-white tracking-wide">
                  {item.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed font-light mt-2 max-w-xl">
                  {item.desc}
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <span className="text-[10px] tracking-[0.25em] text-gold font-semibold uppercase">
                    READ SPECIFICATIONS
                  </span>
                  <div className="h-[1px] w-12 bg-gold/50" />
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
