"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const STATS = [
  { value: 1000, suffix: "+", label: "Students Impacted", color: "#F26522", icon: "🎓" },
  { value: 100,  suffix: "+", label: "Events Conducted",  color: "#3B82F6", icon: "🚀" },
  { value: 50,   suffix: "+", label: "Industry Mentors",  color: "#8B5CF6", icon: "🤝" },
  { value: 20,   suffix: "+", label: "Startups Launched", color: "#10B981", icon: "🌟" },
];

function CountUp({ target, started }: { target: number; started: boolean }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!started) return;
    let frame = 0;
    const total = 100;
    const step = () => {
      frame++;
      const p = Math.min(frame / total, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * target));
      if (frame < total) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [started, target]);
  return <>{count}</>;
}

function AnimatedHexStat({ stat, index, started }: { stat: typeof STATS[0]; index: number; started: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.width = 160;
    canvas.height = 160;
    const cx = 80, cy = 80;

    let t = index * 1.5;
    let progress = 0;
    const TARGET = 0.75;

    const draw = () => {
      ctx.clearRect(0, 0, 160, 160);

      // Animated progress fill
      if (started && progress < TARGET) {
        progress = Math.min(progress + 0.006, TARGET);
      }

      // ── Outer rotating dashed orbit ────────────────────────────
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * 0.4);
      ctx.setLineDash([4, 10]);
      ctx.lineDashOffset = -t * 10;
      ctx.strokeStyle = `${stat.color}30`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(0, 0, 72, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // ── Ring track ────────────────────────────────────────────
      ctx.beginPath();
      ctx.arc(cx, cy, 60, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(255,255,255,0.05)";
      ctx.lineWidth = 8;
      ctx.setLineDash([]);
      ctx.stroke();

      // ── Animated ring fill ────────────────────────────────────
      const startAngle = -Math.PI / 2;
      const endAngle = startAngle + progress * Math.PI * 2;

      // Glow effect
      ctx.save();
      ctx.shadowColor = stat.color;
      ctx.shadowBlur = 14;
      ctx.beginPath();
      ctx.arc(cx, cy, 60, startAngle, endAngle);
      ctx.strokeStyle = stat.color;
      ctx.lineWidth = 8;
      ctx.lineCap = "round";
      ctx.stroke();
      ctx.restore();

      // ── Tip dot at end of arc ─────────────────────────────────
      if (progress > 0.01) {
        const tipX = cx + 60 * Math.cos(endAngle);
        const tipY = cy + 60 * Math.sin(endAngle);
        const glowG = ctx.createRadialGradient(tipX, tipY, 0, tipX, tipY, 12);
        glowG.addColorStop(0, stat.color);
        glowG.addColorStop(1, "transparent");
        ctx.fillStyle = glowG;
        ctx.beginPath();
        ctx.arc(tipX, tipY, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "white";
        ctx.beginPath();
        ctx.arc(tipX, tipY, 4, 0, Math.PI * 2);
        ctx.fill();
      }

      // ── Inner glass circle ────────────────────────────────────
      const innerGrad = ctx.createRadialGradient(cx - 12, cy - 12, 0, cx, cy, 46);
      innerGrad.addColorStop(0, `${stat.color}18`);
      innerGrad.addColorStop(1, `${stat.color}06`);
      ctx.fillStyle = innerGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, 46, 0, Math.PI * 2);
      ctx.fill();

      // ── Floating particles ────────────────────────────────────
      for (let i = 0; i < 4; i++) {
        const a = t * 0.5 + (i / 4) * Math.PI * 2;
        const r = 48 + 6 * Math.sin(t * 2 + i * 1.3);
        const px = cx + Math.cos(a) * r;
        const py = cy + Math.sin(a) * r;
        const ps = 1.5 + Math.sin(t * 3 + i) * 0.8;
        ctx.fillStyle = `${stat.color}90`;
        ctx.beginPath();
        ctx.arc(px, py, ps, 0, Math.PI * 2);
        ctx.fill();
      }

      t += 0.025;
      animRef.current = requestAnimationFrame(draw);
    };

    animRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animRef.current);
  }, [stat.color, index, started]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 25 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      whileHover={{ y: -8, scale: 1.04 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.12, type: "spring" }}
      style={{ transformStyle: "preserve-3d", perspective: "800px" }}
      className="flex flex-col items-center text-center group"
    >
      {/* 3D Canvas ring */}
      <div className="relative mb-3" style={{ width: 160, height: 160 }}>
        <canvas ref={canvasRef} style={{ width: 160, height: 160 }} />

        {/* Center label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl mb-1">{stat.icon}</span>
          <span
            className="text-3xl font-extrabold leading-none"
            style={{ fontFamily: "'Space Grotesk', sans-serif", color: stat.color }}
          >
            <CountUp target={stat.value} started={started} />
            {stat.suffix}
          </span>
        </div>

        {/* Hover glow underneath */}
        <div
          className="absolute -inset-4 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: `radial-gradient(circle, ${stat.color}20 0%, transparent 70%)`,
            filter: "blur(20px)",
          }}
        />
      </div>

      <p
        className="text-white/70 text-sm font-semibold tracking-wide mt-1 group-hover:text-white transition-colors"
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        {stat.label}
      </p>

      {/* Underline on hover */}
      <motion.div
        className="mt-2 h-px rounded-full"
        initial={{ width: 0 }}
        whileHover={{ width: 80 }}
        style={{ background: stat.color }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
}

export default function ImpactStats3D() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section className="py-32 relative overflow-hidden" id="impact">
      {/* 3D perspective background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, rgba(242,101,34,0.08) 0%, transparent 70%)",
        }}
      />

      {/* Floating grid lines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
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
            <p className="text-white/40 text-lg max-w-xl mx-auto">
              Real results from real students building the next big thing.
            </p>
          </motion.div>
        </div>

        <div
          ref={ref}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12"
        >
          {STATS.map((stat, i) => (
            <AnimatedHexStat
              key={stat.label}
              stat={stat}
              index={i}
              started={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
