"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const STATS = [
  { value: 1000, suffix: "+", label: "Students Impacted", color: "#F26522", progress: 0.85 },
  { value: 100, suffix: "+", label: "Events Conducted", color: "#3B82F6", progress: 0.75 },
  { value: 50, suffix: "+", label: "Industry Mentors", color: "#8B5CF6", progress: 0.65 },
  { value: 20, suffix: "+", label: "Startup Initiatives", color: "#10B981", progress: 0.55 },
];

function CountUp({ target, started }: { target: number; started: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!started) return;
    let frame = 0;
    const duration = 120; // frames
    const step = () => {
      frame++;
      const progress = Math.min(frame / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (frame < duration) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [started, target]);

  return <>{count}</>;
}

function ProgressRing({
  color,
  progress,
  started,
}: {
  color: string;
  progress: number;
  started: boolean;
}) {
  const r = 54;
  const circ = 2 * Math.PI * r;
  const [dash, setDash] = useState(circ);

  useEffect(() => {
    if (!started) return;
    let frame = 0;
    const duration = 100;
    const step = () => {
      frame++;
      const p = Math.min(frame / duration, 1);
      const eased = 1 - Math.pow(1 - p, 2);
      setDash(circ - eased * progress * circ);
      if (frame < duration) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [started, progress, circ]);

  return (
    <svg className="-rotate-90 w-36 h-36" viewBox="0 0 120 120">
      <defs>
        <filter id={`glow-${color.replace("#", "")}`}>
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {/* Track */}
      <circle cx="60" cy="60" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="6" />
      {/* Progress */}
      <circle
        cx="60"
        cy="60"
        r={r}
        fill="none"
        stroke={color}
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray={circ}
        strokeDashoffset={dash}
        style={{ transition: "stroke-dashoffset 0.05s linear", filter: `drop-shadow(0 0 8px ${color})` }}
      />
    </svg>
  );
}

export default function ImpactStats() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });

  return (
    <section className="py-32 relative overflow-hidden" id="impact">
      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(242,101,34,0.12) 0%, transparent 80%)",
          filter: "blur(40px)"
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <span className="section-label">Our Impact</span>
            <h2
              className="text-4xl md:text-6xl font-bold mt-4 mb-4"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Numbers That{" "}
              <span className="gradient-text-orange">Inspire</span>
            </h2>
          </motion.div>
        </div>

        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center group"
            >
              {/* Ring + number */}
              <div className="relative mb-5">
                <ProgressRing color={stat.color} progress={stat.progress} started={isInView} />
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span
                    className="text-3xl font-bold"
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      color: stat.color,
                    }}
                  >
                    <CountUp target={stat.value} started={isInView} />
                    {stat.suffix}
                  </span>
                </div>
              </div>

              <p className="text-fed-text-secondary text-sm font-medium tracking-wide">
                {stat.label}
              </p>

              {/* Bottom line */}
              <motion.div
                className="mt-3 h-px w-0 group-hover:w-full transition-all duration-500 rounded-full"
                style={{ background: stat.color }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
