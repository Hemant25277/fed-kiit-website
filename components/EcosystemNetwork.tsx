"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import dynamic from "next/dynamic";

const GlobeNetwork = dynamic(() => import("./GlobeNetwork"), { ssr: false });

const NODES = [
  { label: "Students", color: "#3B82F6", angle: 0 },
  { label: "Mentors", color: "#F26522", angle: 60 },
  { label: "Investors", color: "#10B981", angle: 120 },
  { label: "Founders", color: "#8B5CF6", angle: 180 },
  { label: "Industry", color: "#F59E0B", angle: 240 },
  { label: "Innovation", color: "#EC4899", angle: 300 },
];

export default function EcosystemNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const animRef = useRef(0);
  const timeRef = useRef(0);
  const isInView = useInView(containerRef, { margin: "0px 0px 200px 0px" });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  useEffect(() => {
    if (!isInView) {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = (timestamp: number) => {
      const w = canvas.width;
      const h = canvas.height;
      const cx = w / 2;
      const cy = h / 2;
      const radius = Math.min(w, h) * 0.22;

      ctx.clearRect(0, 0, w, h);
      timeRef.current = timestamp * 0.001;
      const t = timeRef.current;

      // Draw connection lines
      NODES.forEach((node, i) => {
        const angle = (node.angle * Math.PI) / 180 + t * 0.1;
        const nx = cx + Math.cos(angle) * radius;
        const ny = cy + Math.sin(angle) * radius;

        // Animated dashes along line
        const dashOffset = ((t * 60) % 40);
        ctx.save();
        ctx.setLineDash([8, 32]);
        ctx.lineDashOffset = -dashOffset;

        const grad = ctx.createLinearGradient(cx, cy, nx, ny);
        grad.addColorStop(0, `${node.color}60`);
        grad.addColorStop(1, node.color);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(nx, ny);
        ctx.stroke();
        ctx.restore();

        // Node glow
        const pulse = 0.5 + 0.5 * Math.sin(t * 2 + i * (Math.PI / 3));
        const glowR = 24 + pulse * 8;
        const glowGrad = ctx.createRadialGradient(nx, ny, 0, nx, ny, glowR);
        glowGrad.addColorStop(0, `${node.color}80`);
        glowGrad.addColorStop(1, "transparent");
        ctx.fillStyle = glowGrad;
        ctx.beginPath();
        ctx.arc(nx, ny, glowR, 0, Math.PI * 2);
        ctx.fill();

        // Node circle
        ctx.fillStyle = node.color;
        ctx.beginPath();
        ctx.arc(nx, ny, 8 + pulse * 2, 0, Math.PI * 2);
        ctx.fill();

        // Node inner white dot
        ctx.fillStyle = "white";
        ctx.beginPath();
        ctx.arc(nx, ny, 3, 0, Math.PI * 2);
        ctx.fill();

        // Label
        ctx.save();
        ctx.fillStyle = "rgba(255,255,255,0.9)";
        ctx.font = `600 13px 'Space Grotesk', sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        const labelDist = radius + 32;
        const lx = cx + Math.cos(angle) * labelDist;
        const ly = cy + Math.sin(angle) * labelDist;
        ctx.fillText(node.label, lx, ly);
        ctx.restore();
      });

      // Center FED circle
      const centerPulse = 0.5 + 0.5 * Math.sin(t * 1.5);
      const centerGlowGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 60 + centerPulse * 20);
      centerGlowGrad.addColorStop(0, "rgba(242,101,34,0.4)");
      centerGlowGrad.addColorStop(0.5, "rgba(242,101,34,0.1)");
      centerGlowGrad.addColorStop(1, "transparent");
      ctx.fillStyle = centerGlowGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, 80 + centerPulse * 20, 0, Math.PI * 2);
      ctx.fill();

      // Center ring
      ctx.strokeStyle = "rgba(242,101,34,0.3)";
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 8]);
      ctx.lineDashOffset = -(t * 20) % 12;
      ctx.beginPath();
      ctx.arc(cx, cy, 52, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Center circle
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 44);
      grad.addColorStop(0, "#1a0d06");
      grad.addColorStop(1, "#0d0604");
      ctx.fillStyle = grad;
      ctx.strokeStyle = "rgba(242,101,34,0.6)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, 44, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // FED text in center
      ctx.fillStyle = "#F26522";
      ctx.font = `bold 22px 'Space Grotesk', sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("FED", cx, cy - 8);
      ctx.fillStyle = "rgba(255,255,255,0.6)";
      ctx.font = `500 9px 'Inter', sans-serif`;
      ctx.fillText("KIIT", cx, cy + 10);

      animRef.current = requestAnimationFrame(draw);
    };

    animRef.current = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animRef.current);
    };
  }, [isInView]);

  return (
    <motion.section
      ref={containerRef}
      id="ecosystem"
      className="relative py-32 overflow-hidden"
      style={{ opacity, willChange: "opacity" }}
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 30% 50%, rgba(242,101,34,0.08) 0%, transparent 60%), radial-gradient(ellipse at 70% 50%, rgba(59,130,246,0.06) 0%, transparent 60%)",
        }}
      />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <span className="section-label">Our Ecosystem</span>
            <h2
              className="text-4xl md:text-6xl font-bold mt-4 mb-4"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              A Living{" "}
              <span className="gradient-text-orange">Network</span>
            </h2>
            <p className="text-fed-text-secondary text-lg max-w-xl mx-auto">
              FED connects the entire startup ecosystem — from first-time
              founders to seasoned investors, across the globe.
            </p>
          </motion.div>
        </div>

        {/* Split layout: Globe + Network Canvas */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* LEFT: 3D Globe */}
          <motion.div
            initial={{ opacity: 0, x: -60, rotateY: -20 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
            viewport={{ once: true }}
            style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
            className="relative"
          >
            <GlobeNetwork />

            {/* Floating stat chips */}
            {[
              { label: "7 Countries", color: "#F26522", x: "5%",  y: "15%",  delay: 0.2 },
              { label: "1000+ Alumni", color: "#3B82F6", x: "60%", y: "10%",  delay: 0.4 },
              { label: "Global Network", color: "#8B5CF6", x: "10%", y: "78%",  delay: 0.6 },
              { label: "50+ Mentors",  color: "#10B981", x: "58%", y: "80%",  delay: 0.8 },
            ].map((chip) => (
              <motion.div
                key={chip.label}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: chip.delay, type: "spring", stiffness: 300 }}
                viewport={{ once: true }}
                style={{
                  position: "absolute",
                  left: chip.x,
                  top: chip.y,
                  animationDelay: chip.delay + "s",
                }}
                className="px-3 py-1.5 rounded-full text-xs font-bold tracking-wide whitespace-nowrap backdrop-blur-md"
                // Framer motion animate prop for float
              >
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 3 + parseFloat(chip.delay.toString()), repeat: Infinity, ease: "easeInOut" }}
                  className="px-3 py-1.5 rounded-full text-xs font-bold"
                  style={{
                    background: `${chip.color}15`,
                    border: `1px solid ${chip.color}40`,
                    color: chip.color,
                    backdropFilter: "blur(8px)",
                  }}
                >
                  {chip.label}
                </motion.div>
              </motion.div>
            ))}
          </motion.div>

          {/* RIGHT: Original Network Canvas */}
          <motion.div
            initial={{ opacity: 0, x: 60, rotateY: 20 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
            viewport={{ once: true }}
            style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
            className="relative"
          >
            {/* Node labels */}
            <div className="mb-6 grid grid-cols-3 gap-3">
              {NODES.map((node) => (
                <div
                  key={node.label}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold"
                  style={{
                    background: `${node.color}10`,
                    border: `1px solid ${node.color}25`,
                    color: node.color,
                  }}
                >
                  <span
                    className="w-2 h-2 rounded-full animate-pulse shrink-0"
                    style={{ background: node.color }}
                  />
                  {node.label}
                </div>
              ))}
            </div>

            <motion.div
              whileHover={{ scale: 1.02, rotateY: -3 }}
              transition={{ type: "spring", stiffness: 200 }}
              style={{ height: "420px" }}
            >
              <canvas ref={canvasRef} className="w-full h-full" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
