"use client";
import { motion } from "framer-motion";

const SPEAKERS = [
  { name: "Rahul Sharma", designation: "CEO, TechVentures", initials: "RS", color: "#F26522" },
  { name: "Priya Mehta", designation: "Founder, InnovateLab", initials: "PM", color: "#3B82F6" },
  { name: "Arjun Nair", designation: "Partner, Nexus VC", initials: "AN", color: "#8B5CF6" },
  { name: "Sneha Gupta", designation: "CTO, ScaleStack", initials: "SG", color: "#10B981" },
  { name: "Karan Joshi", designation: "Director, StartupIndia", initials: "KJ", color: "#F59E0B" },
  { name: "Meera Rao", designation: "Founder, EduTech Pro", initials: "MR", color: "#EC4899" },
  { name: "Vikram Das", designation: "Angel Investor", initials: "VD", color: "#06B6D4" },
  { name: "Ananya Singh", designation: "VP, Y Combinator Alumni", initials: "AS", color: "#84CC16" },
];

function SpeakerCard({ speaker }: { speaker: typeof SPEAKERS[0] }) {
  return (
    <div
      className="flex-none w-80 md:w-96 glass rounded-[2rem] p-8 md:p-10 mx-6 group hover:scale-105 transition-transform duration-300"
      style={{
        border: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      {/* Avatar */}
      <div
        className="w-24 h-24 rounded-full flex items-center justify-center text-3xl font-bold mb-6 mx-auto"
        style={{
          background: `${speaker.color}20`,
          border: `2px solid ${speaker.color}40`,
          color: speaker.color,
          boxShadow: `0 0 30px ${speaker.color}20`,
          fontFamily: "'Space Grotesk', sans-serif",
        }}
      >
        {speaker.initials}
      </div>

      <div className="text-center">
        <p
          className="text-white font-bold text-lg mb-2"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          {speaker.name}
        </p>
        <p className="text-fed-text-secondary text-sm leading-relaxed">
          {speaker.designation}
        </p>
      </div>

      {/* Glow bottom */}
      <div
        className="mt-4 h-px w-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: `linear-gradient(to right, transparent, ${speaker.color}, transparent)` }}
      />
    </div>
  );
}

export default function SpeakersMarquee() {
  const doubled = [...SPEAKERS, ...SPEAKERS]; // seamless loop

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

      {/* Marquee track */}
      <div className="relative">
        {/* Edge fades */}
        <div
          className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to right, #050816, transparent)" }}
        />
        <div
          className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to left, #050816, transparent)" }}
        />

        <div className="flex animate-marquee">
          {doubled.map((speaker, i) => (
            <SpeakerCard key={`${speaker.name}-${i}`} speaker={speaker} />
          ))}
        </div>
      </div>
    </section>
  );
}
