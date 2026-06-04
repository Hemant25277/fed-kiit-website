"use client";
import { motion } from "framer-motion";
import TiltCard3D from "./TiltCard3D";

const SPEAKERS = [
  { name: "Rahul Sharma",  designation: "CEO, TechVentures",       initials: "RS", color: "#F26522", role: "Entrepreneur" },
  { name: "Priya Mehta",   designation: "Founder, InnovateLab",    initials: "PM", color: "#3B82F6", role: "Founder" },
  { name: "Arjun Nair",    designation: "Partner, Nexus VC",       initials: "AN", color: "#8B5CF6", role: "Investor" },
  { name: "Sneha Gupta",   designation: "CTO, ScaleStack",         initials: "SG", color: "#10B981", role: "Technologist" },
  { name: "Karan Joshi",   designation: "Director, StartupIndia",  initials: "KJ", color: "#F59E0B", role: "Policy Maker" },
  { name: "Meera Rao",     designation: "Founder, EduTech Pro",    initials: "MR", color: "#EC4899", role: "Educator" },
  { name: "Vikram Das",    designation: "Angel Investor",          initials: "VD", color: "#06B6D4", role: "Angel" },
  { name: "Ananya Singh",  designation: "VP, Y Combinator Alumni", initials: "AS", color: "#84CC16", role: "VC Alumni" },
];

function SpeakerCard({ speaker }: { speaker: typeof SPEAKERS[0] }) {
  return (
    <TiltCard3D
      glowColor={speaker.color}
      depth={25}
      className="flex-none w-72 md:w-80 mx-4"
    >
      <div
        className="rounded-[2rem] p-8 relative overflow-hidden"
        style={{
          background: "rgba(10,14,28,0.7)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        {/* Gradient corner accent */}
        <div
          className="absolute -top-12 -right-12 w-32 h-32 rounded-full opacity-30 pointer-events-none"
          style={{
            background: `radial-gradient(circle, ${speaker.color}, transparent)`,
            filter: "blur(20px)",
          }}
        />

        {/* Role badge */}
        <div
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase mb-6"
          style={{
            background: `${speaker.color}15`,
            border: `1px solid ${speaker.color}30`,
            color: speaker.color,
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full animate-pulse"
            style={{ background: speaker.color }}
          />
          {speaker.role}
        </div>

        {/* Avatar */}
        <div
          className="w-20 h-20 rounded-2xl flex items-center justify-center text-2xl font-extrabold mb-5 relative"
          style={{
            background: `linear-gradient(135deg, ${speaker.color}20, ${speaker.color}05)`,
            border: `2px solid ${speaker.color}40`,
            color: speaker.color,
            fontFamily: "'Space Grotesk', sans-serif",
            boxShadow: `0 0 30px ${speaker.color}20, inset 0 0 20px ${speaker.color}10`,
          }}
        >
          {speaker.initials}
          {/* Floating sparkle */}
          <div
            className="absolute -top-1 -right-1 w-3 h-3 rounded-full animate-ping"
            style={{ background: speaker.color, opacity: 0.7 }}
          />
        </div>

        {/* Name & designation */}
        <h3
          className="text-white font-bold text-lg leading-tight mb-1"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          {speaker.name}
        </h3>
        <p className="text-white/50 text-sm leading-relaxed">{speaker.designation}</p>

        {/* Bottom decorative bar */}
        <div
          className="mt-6 h-px w-full rounded-full"
          style={{
            background: `linear-gradient(to right, ${speaker.color}60, transparent)`,
          }}
        />
      </div>
    </TiltCard3D>
  );
}

export default function SpeakersMarquee3D() {
  const doubled = [...SPEAKERS, ...SPEAKERS];

  return (
    <section className="py-32 overflow-hidden" id="speakers">
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <span className="section-label">Past Speakers</span>
            <h2
              className="text-4xl md:text-6xl font-bold mt-4 mb-4"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Voices That{" "}
              <span className="gradient-text-orange">Shaped</span> Us
            </h2>
            <p className="text-fed-text-secondary text-lg max-w-xl mx-auto">
              Industry veterans, founders, and investors who&apos;ve walked with us on this journey.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Marquee track — perspective adds depth */}
      <div className="relative" style={{ perspective: "1200px" }}>
        {/* Edge fades */}
        <div
          className="absolute left-0 top-0 bottom-0 w-40 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to right, #050816, transparent)" }}
        />
        <div
          className="absolute right-0 top-0 bottom-0 w-40 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to left, #050816, transparent)" }}
        />

        <div className="flex animate-marquee pb-4 pt-4">
          {doubled.map((speaker, i) => (
            <SpeakerCard key={`${speaker.name}-${i}`} speaker={speaker} />
          ))}
        </div>
      </div>
    </section>
  );
}
