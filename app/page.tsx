import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import DesignShowcase from "@/components/DesignShowcase";
import SpecsSection from "@/components/SpecsSection";
import Craftsmanship from "@/components/Craftsmanship";
import Gallery from "@/components/Gallery";
import TestDriveForm from "@/components/TestDriveForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      {/* Immersive Custom Pointer Cursor (Desktop only) */}
      <CustomCursor />

      {/* Frosted Glass Sticky Header Navigation */}
      <Navbar />

      {/* Full-bleed Hero Visual & Ken Burns Intro */}
      <Hero />

      {/* Main scrolling layout container */}
      <main className="flex-1 w-full flex flex-col bg-obsidian-dark text-white">
        {/* Brand Philosophy Text Reveal */}
        <Manifesto />

        {/* Multi-angle Detail Hotspots Showroom */}
        <DesignShowcase />

        {/* Quad-Motor Counter Specs & Speedometer Gauge */}
        <SpecsSection />

        {/* Split alternating materials and build focus rows */}
        <Craftsmanship />

        {/* Location Grid Photo Gallery & Keyboard Lightbox */}
        <Gallery />

        {/* Lead Capture Client-Validated Reservation Card */}
        <TestDriveForm />
      </main>

      {/* Minimal Footer & Newsletter Brief Input */}
      <Footer />
    </>
  );
}
