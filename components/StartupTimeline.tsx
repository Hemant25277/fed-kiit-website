"use client";
import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

const MILESTONES = [
  {
    step: "01",
    title: "Idea",
    description: "Every great startup begins with a spark. We help you shape raw thoughts into validated concepts.",
    icon: "💡",
    color: "#F26522",
  },
  {
    step: "02",
    title: "Validation",
    description: "Test your assumptions before you build. FED mentors guide you through rapid validation frameworks.",
    icon: "🎯",
    color: "#3B82F6",
  },
  {
    step: "03",
    title: "Mentorship",
    description: "Connect with seasoned entrepreneurs and industry experts who've navigated the same journey.",
    icon: "🤝",
    color: "#8B5CF6",
  },
  {
    step: "04",
    title: "Incubation",
    description: "Enter our structured program with resources, workspace, and a powerful network behind you.",
    icon: "🚀",
    color: "#10B981",
  },
  {
    step: "05",
    title: "Launch",
    description: "Go to market with confidence. Investor pitches, press, and community support at launch day.",
    icon: "🌟",
    color: "#F59E0B",
  },
  {
    step: "06",
    title: "Growth",
    description: "Scale your startup globally with continued FED support, alumni network, and funding access.",
    icon: "📈",
    color: "#EC4899",
  },
];

export default function StartupTimeline() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  
  // Create a progress bar based on horizontal scroll within the container
  const { scrollXProgress } = useScroll({
    container: scrollContainerRef,
  });
  
  const scaleX = useSpring(scrollXProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section className="relative py-24" id="journey">
      <div className="flex flex-col justify-center">
        {/* Background */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse at 50% 50%, rgba(242,101,34,0.04) 0%, transparent 70%)",
          }}
        />

        {/* Heading */}
        <div className="text-center mb-12 px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <span className="section-label">Startup Journey</span>
            <h2
              className="text-4xl md:text-6xl font-bold mt-4"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              From <span className="gradient-text-orange">Idea</span> to{" "}
              <span className="gradient-text-blue">Impact</span>
            </h2>
          </motion.div>
        </div>

        {/* Horizontal track */}
        <div className="relative">
          <div
            ref={scrollContainerRef}
            className="flex gap-12 overflow-x-auto snap-x snap-mandatory px-6 md:px-[10vw] pb-20 pt-8 no-scrollbar"
            style={{ scrollBehavior: "smooth" }}
          >
            {MILESTONES.map((m, i) => (
              <motion.div
                key={m.step}
                className="flex-none w-[90vw] md:w-[450px] snap-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                viewport={{ once: true }}
              >
                <div
                  className="glass rounded-[2.5rem] p-10 md:p-14 h-full relative overflow-hidden group"
                  style={{
                    borderColor: `${m.color}20`,
                  }}
                >
                  {/* Bg glow */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                    style={{
                      background: `radial-gradient(circle at top left, ${m.color}10, transparent 70%)`,
                    }}
                  />

                  {/* Step number */}
                  <div
                    className="text-xs font-bold tracking-widest mb-4"
                    style={{ color: m.color }}
                  >
                    STEP {m.step}
                  </div>

                  {/* Icon */}
                  <div
                    className="text-4xl mb-4 w-16 h-16 flex items-center justify-center rounded-xl"
                    style={{ background: `${m.color}15` }}
                  >
                    {m.icon}
                  </div>

                  {/* Connector line */}
                  <div
                    className="absolute top-16 -right-6 w-12 h-px"
                    style={{
                      background: `linear-gradient(to right, ${m.color}60, transparent)`,
                      display: i === MILESTONES.length - 1 ? "none" : "block",
                    }}
                  />

                  <h3
                    className="text-3xl font-bold text-white mb-4 mt-6"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {m.title}
                  </h3>
                  <p className="text-fed-text-secondary text-base leading-loose">
                    {m.description}
                  </p>

                  <div
                    className="absolute bottom-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: `linear-gradient(to right, transparent, ${m.color}, transparent)` }}
                  />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Progress line indicator (desktop only) */}
          <div className="hidden md:block absolute bottom-4 left-[10vw] right-[10vw] h-px bg-white/5">
            <motion.div
              className="h-full origin-left"
              style={{
                scaleX,
                background: "linear-gradient(to right, #F26522, #3B82F6, #8B5CF6)",
              }}
            />
          </div>
        </div>

        {/* Scroll hint */}
        <div className="text-center mt-4">
          <span className="text-fed-text-secondary text-xs tracking-widest flex items-center justify-center gap-2">
            <span>←</span> SWIPE TO EXPLORE <span>→</span>
          </span>
        </div>
      </div>
    </section>
  );
}
