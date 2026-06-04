"use client";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

import dynamic from "next/dynamic";
import RotatingText from "./RotatingText";
import ElectricBorder from "./ElectricBorder";

const Hyperspeed = dynamic(() => import("./Hyperspeed"), { ssr: false });

export default function FinalCTA() {
  return (
    <section className="relative py-40 overflow-hidden flex flex-col items-center justify-center w-full" id="cta" style={{ perspective: "2000px" }}>
      {/* Hyperspeed Background */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-80" style={{ mixBlendMode: "screen" }}>
        <Hyperspeed 
          effectOptions={{
            onSpeedUp: () => {},
            onSlowDown: () => {},
            distortion: 'turbulentDistortion',
            length: 400,
            roadWidth: 10,
            islandWidth: 2,
            lanesPerRoad: 4,
            fov: 90,
            fovSpeedUp: 150,
            speedUp: 2,
            carLightsFade: 0.4,
            totalSideLightSticks: 20,
            lightPairsPerRoadWay: 40,
            shoulderLinesWidthPercentage: 0.05,
            brokenLinesWidthPercentage: 0.1,
            brokenLinesLengthPercentage: 0.5,
            lightStickWidth: [0.12, 0.5],
            lightStickHeight: [1.3, 1.7],
            movingAwaySpeed: [60, 80],
            movingCloserSpeed: [-120, -160],
            carLightsLength: [400 * 0.03, 400 * 0.2],
            carLightsRadius: [0.05, 0.14],
            carWidthPercentage: [0.3, 0.5],
            carShiftX: [-0.8, 0.8],
            carFloorSeparation: [0, 5],
            colors: {
              roadColor: 0x050816,
              islandColor: 0x0a0a0a,
              background: 0x050816,
              shoulderLines: 0x111111,
              brokenLines: 0x222222,
              leftCars: [0xF26522, 0xFF8A4C, 0xD44D11], // Orange
              rightCars: [0x3B82F6, 0x60A5FA, 0x2563EB], // Blue
              sticks: 0xF26522, // Orange sticks
            }
          }}
        />
      </div>

      {/* Dark overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at center, transparent 30%, rgba(5,8,22,0.8) 100%)" }}
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-4xl px-6 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 40, rotateX: 20 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          whileHover={{ scale: 1.02, rotateX: 5, rotateY: 5 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          viewport={{ once: true }}
          className="relative group shadow-2xl w-full"
          style={{ transformStyle: "preserve-3d" }}
        >
          <ElectricBorder
            color="#F26522"
            speed={1.5}
            chaos={0.2}
            borderRadius={48}
            className="w-full"
          >
            <div className="glass p-12 md:p-20 rounded-[3rem] border-white/5 relative w-full overflow-hidden flex flex-col items-center">
          {/* Subtle inner glow */}
          <div className="absolute inset-0 rounded-[3rem] opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-tr from-fed-orange/10 via-transparent to-fed-blue/10 pointer-events-none" />

          <span className="section-label" style={{ transform: "translateZ(30px)", display: "inline-block" }}>Start Now</span>

          <h2
            className="text-5xl md:text-7xl font-bold mt-6 mb-6 leading-tight drop-shadow-2xl flex flex-col items-center justify-center gap-2"
            style={{ fontFamily: "'Space Grotesk', sans-serif", transform: "translateZ(50px)" }}
          >
            Ready To Build The Next{" "}
            <span className="gradient-text-orange inline-flex">
              <RotatingText 
                texts={['Unicorn?', 'Disruption?', 'Global Brand?', 'Big Thing?']} 
                mainClassName="overflow-hidden justify-center rounded-lg"
                staggerFrom="last"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "-120%" }}
                staggerDuration={0.025}
                splitLevelClassName="overflow-hidden"
                transition={{ type: "spring", damping: 30, stiffness: 400 }}
                rotationInterval={3000}
              />
            </span>
          </h2>

          <p className="text-fed-text-secondary text-xl mb-12 max-w-2xl mx-auto leading-relaxed" style={{ transform: "translateZ(40px)" }}>
            Join FED KIIT and become part of a movement that's turning ambitious students into world-changing founders.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6" style={{ transform: "translateZ(60px)" }}>
            <motion.a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="relative group px-10 py-4 rounded-full overflow-hidden text-lg font-bold text-white shadow-[0_0_20px_rgba(242,101,34,0.3)] transition-all"
            >
              {/* Button Background & Hover Glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#F26522] to-[#FF8A4C] group-hover:opacity-90 transition-opacity" />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-r from-[#FF8A4C] via-white/40 to-[#F26522] animate-[shimmer_2s_infinite] transition-opacity mix-blend-overlay" />
              
              <span className="relative z-10 flex items-center gap-2 drop-shadow-md">
                <span className="group-hover:animate-bounce">🚀</span> Launch Your Journey
              </span>
            </motion.a>

            <motion.a
              href="#domains"
              onClick={(e) => {
                e.preventDefault();
                // We recently changed the ecosystem section to domains, so scroll to domains
                document.querySelector('#domains')?.scrollIntoView({ behavior: 'smooth' });
              }}
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-full text-white/90 border border-white/20 hover:border-fed-blue/50 bg-white/5 backdrop-blur-md transition-all duration-300 text-base font-semibold group flex items-center gap-2 shadow-[0_0_15px_rgba(59,130,246,0)] hover:shadow-[0_0_25px_rgba(59,130,246,0.3)]"
            >
              Explore FED 
              <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </motion.a>
          </div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="mt-16 flex items-center justify-center gap-8 flex-wrap"
          >
            {["1000+ Students", "50+ Mentors", "20+ Startups", "KIIT University"].map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm text-fed-text-secondary">
                <div className="w-1.5 h-1.5 rounded-full bg-fed-orange" />
                {item}
              </div>
            ))}
          </motion.div>
          </div>
          </ElectricBorder>
        </motion.div>
      </div>
    </section>
  );
}
